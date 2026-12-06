#!/usr/bin/env python3
"""Sync timeline.js cues to a real voice-over (Arabic) and write CUE_TIMES + AUDIO_DURATION.

usage: python3 sync_voiceover.py <project_dir> <voiceover.mp3|wav> [--model-dir DIR]

Pipeline: ffmpeg -> 16k mono wav -> silencedetect (speech chunks) -> sherpa-onnx whisper-small (ar)
transcribes each chunk -> word-level fuzzy alignment of the transcript to the script cues
(diacritics/alef/ya/ta-marbuta normalised) -> each cue gets [start,end]; starts snap to nearby silence ends.
Needs: pip install sherpa-onnx soundfile ; model auto-downloads from GitHub releases (HuggingFace is often blocked).
Also writes <project>/build/asr.json and <project>/build/sync-report.txt to eyeball the result.
"""
import json, os, re, subprocess, sys, pathlib, difflib, tarfile, urllib.request
args = [a for a in sys.argv[1:] if not a.startswith('--')]
proj, audio = pathlib.Path(args[0]).resolve(), pathlib.Path(args[1]).resolve()
mdir = pathlib.Path(next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--model-dir=')),
                         pathlib.Path.home() / '.cache' / 'bqalam-video' / 'models'))
build = proj / 'build'; build.mkdir(exist_ok=True)
M = mdir / 'sherpa-onnx-whisper-small'
if not (M / 'small-encoder.int8.onnx').exists():
    mdir.mkdir(parents=True, exist_ok=True)
    url = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2'
    tb = mdir / 'whisper-small.tar.bz2'
    print('downloading', url); urllib.request.urlretrieve(url, tb)
    with tarfile.open(tb) as t: t.extractall(mdir, filter='data')
    tb.unlink()

# 1) audio -> wav, silences
wav = build / 'vo16k.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(audio), '-ac', '1', '-ar', '16000', str(wav)], check=True)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(wav)]))
log = subprocess.run(['ffmpeg', '-i', str(wav), '-af', 'silencedetect=noise=-35dB:d=0.35', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
sil = list(zip(ss, se + [dur] * (len(ss) - len(se))))
chunks, prev = [], 0.0
for s, e in sil:
    if s > prev + 0.2: chunks.append((prev, s))
    prev = e
if prev < dur - 0.2: chunks.append((prev, dur))
# split long chunks at short pauses: whisper silently drops text in chunks > ~12 s
def fine_split(s, e):
    lg = subprocess.run(['ffmpeg', '-ss', f'{s}', '-to', f'{e}', '-i', str(wav), '-af', 'silencedetect=noise=-30dB:d=0.18',
                         '-f', 'null', '-'], capture_output=True, text=True).stderr
    cuts = [s + (float(x) + float(y)) / 2 for x, y in zip(re.findall(r'silence_start: ([\d.]+)', lg), re.findall(r'silence_end: ([\d.]+)', lg))]
    out, a0 = [], s
    for c in cuts:
        if c - a0 >= 3 and e - c >= 1.5: out.append((a0, c)); a0 = c
    out.append((a0, e))
    return out
fixed = []
for s, e in chunks:
    parts = fine_split(s, e) if e - s > 12 else [(s, e)]
    for s2, e2 in parts:
        while e2 - s2 > 14: fixed.append((s2, s2 + 12)); s2 += 12
        fixed.append((s2, e2))
chunks = fixed

# 2) ASR
import sherpa_onnx, soundfile as sf
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(M / 'small-encoder.int8.onnx'), decoder=str(M / 'small-decoder.int8.onnx'),
                                                 tokens=str(M / 'small-tokens.txt'), language='ar', task='transcribe', num_threads=4)
a, sr = sf.read(str(wav), dtype='float32')
asr = []
for s, e in chunks:
    st = rec.create_stream()
    try: st.set_option('max_tokens_per_second', '20')  # Arabic is token-dense; default 6 truncates
    except Exception: pass
    st.accept_waveform(sr, a[int(s * sr):int(e * sr)]); rec.decode_stream(st)
    asr.append({'s': round(s, 2), 'e': round(e, 2), 't': st.result.text.strip()}); print(asr[-1], flush=True)
json.dump(asr, open(build / 'asr.json', 'w'), ensure_ascii=False, indent=1)

# 3) script cues from timeline.js
cues = json.loads(subprocess.check_output(['node', '-e',
    "const {SEGMENTS}=require(process.argv[1]);console.log(JSON.stringify(SEGMENTS.map(s=>s.cues)))", str(proj / 'timeline.js')]))
flat = [c for seg in cues for c in seg]

def norm(w):
    w = re.sub(r'[ً-ْـ]', '', w.lower())
    w = re.sub('[إأآا]', 'ا', w).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    w = re.sub(r'^(ال|وال|و|ف|ب|ل)(?=..)', '', w)
    return re.sub(r'[^\w]', '', w)

# ASR words with interpolated times
aw, at = [], []
for c in asr:
    ws = [w for w in c['t'].split() if norm(w)]
    for i, w in enumerate(ws):
        aw.append(norm(w)); at.append((c['s'] + (c['e'] - c['s']) * i / len(ws), c['s'] + (c['e'] - c['s']) * (i + 1) / len(ws)))
sw, owner = [], []
for k, c in enumerate(flat):
    for w in c.split():
        if norm(w): sw.append(norm(w)); owner.append(k)
sm = difflib.SequenceMatcher(None, sw, aw, autojunk=False)
st_, en_ = [None] * len(sw), [None] * len(sw)
for blk in sm.get_matching_blocks():
    for j in range(blk.size): st_[blk.a + j], en_[blk.a + j] = at[blk.b + j]
# fuzzy pass for unmatched words: nearest-similar within local window
anch = [i for i in range(len(sw)) if st_[i] is not None]
if not anch: sys.exit('alignment failed: transcript does not resemble the script — check language/audio')
# interpolate gaps linearly between anchors
known = [(i, st_[i], en_[i]) for i in anch]
for i in range(len(sw)):
    if st_[i] is not None: continue
    L = max((k for k in known if k[0] < i), default=(-1, 0.0, 0.0), key=lambda k: k[0])
    R = min((k for k in known if k[0] > i), default=(len(sw), dur, dur), key=lambda k: k[0])
    f0 = (i - L[0]) / (R[0] - L[0]); f1 = (i + 1 - L[0]) / (R[0] - L[0])
    st_[i] = L[2] + (R[1] - L[2]) * f0; en_[i] = L[2] + (R[1] - L[2]) * f1
times = []
for k in range(len(flat)):
    idx = [i for i in range(len(sw)) if owner[i] == k]
    s, e = st_[idx[0]], en_[idx[-1]]
    # snap start to a silence end within 0.45 s before, end to a silence start within 0.45 s after
    s = min([x for _, x in sil if 0 <= s - x < 0.45] or [s], key=lambda x: abs(x - s))
    e = min([x for x, _ in sil if 0 <= x - e < 0.45] or [e], key=lambda x: abs(x - e))
    times.append([round(s, 2), round(max(e, s + 0.4), 2)])
for k in range(1, len(times)):   # monotonic
    if times[k][0] < times[k - 1][0] + 0.1: times[k][0] = round(times[k - 1][0] + 0.1, 2)
    times[k][1] = max(times[k][1], times[k][0] + 0.3)
matched = sum(1 for b in sm.get_matching_blocks() for _ in range(b.size)) / max(1, len(sw))

# 4) write back into timeline.js
tl = (proj / 'timeline.js').read_text(encoding='utf-8')
tl = re.sub(r'const CUE_TIMES\s*=.*?;[^\n]*', 'const CUE_TIMES = ' + json.dumps(times) + '; // synced by sync_voiceover.py', tl, count=1, flags=re.S)
tl = re.sub(r'const AUDIO_DURATION\s*=.*?;[^\n]*', f'const AUDIO_DURATION = {dur:.2f};', tl, count=1)
(proj / 'timeline.js').write_text(tl, encoding='utf-8')
rep = [f'audio {dur:.2f}s | script words matched: {matched:.0%} (below ~55% → check the audio follows the script)']
rep += [f'{t[0]:7.2f}-{t[1]:7.2f}  {c}' for t, c in zip(times, flat)]
(build / 'sync-report.txt').write_text('\n'.join(rep), encoding='utf-8'); print('\n'.join(rep))
