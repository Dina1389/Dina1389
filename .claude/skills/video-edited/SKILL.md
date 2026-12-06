---
name: video-edited
description: "Make Arabic (Gulf dialect) vertical motion-graphics explainer and tutorial videos in the «بقلم دينا» style — cream grid background, terracotta rounded cards, the بقلم دينا logo, animated cursor clicking schematic UI, keyword pills synced to the voice-over, 1080×1920 for TikTok/Reels/Shorts. Covers the whole pipeline: research official sources, write the voice-over script, wait for approval and audio, sync animations to the real voice with speech recognition, render MP4 (with and without voice), SRT subtitles, cover image and post caption. Use this whenever the user asks for a شرح / فيديو / موشن جرافيك / تيك توك / ريلز video, a video about a new feature or update (Claude or any app/product), 'نفس طريقة الفيديو', 'بقلم دينا', or wants to turn a script or an article into an explainer video — even if they don't name the style."
---

# «بقلم دينا» explainer videos

This skill reproduces a proven method: a friendly Gulf-Arabic voice explains one feature (or a roundup of updates) step by step, while the screen shows the same thing being said — headings, cards, a schematic of the real UI and a cursor clicking the real button names. Everything is HTML/CSS animated by a deterministic `setTime(t)` engine and rendered frame-by-frame with Playwright + ffmpeg, so timing is exact and re-syncable.

Reply to the user in Arabic (Gulf-friendly), keep technical detail light unless they ask.

## Workflow

### 1. Research (never invent)
- Read the official sources the user gives (and official docs/changelog/help-center pages). Extract: what it is, what changed, where it is in the UI (exact button/menu names), steps, plans/platforms, dates, limits.
- If a source can't be opened (blocked host, login, video on x.com…), **say so plainly** and continue with what is accessible. Known: x.com and some asset CDNs are usually blocked from the container; GitHub, npm, PyPI, Google Fonts work.
- Only show UI elements that a source names. Unknown layout → a simplified schematic labelled «رسم توضيحي — قد يختلف شكل الواجهة». Write a short sources file (`sources.md`) listing every claim → URL; list excluded/unverified items with the reason.

### 2. Script first, then wait
- Write the voice-over following `references/script-writing.md` (hook → problem → feature → steps → example → benefits → availability → CTA). Gulf dialect, English button names.
- Send it as `01-voiceover-script.md` + `.txt`, with the estimated duration, and **wait for approval**. Then wait for the audio (usually an ElevenLabs mp3). Don't render the final before audio arrives; you may render a no-voice preview at estimated timing if useful.

### 3. Scaffold
```bash
bash <skill>/scripts/new_project.sh <project_dir>     # copies the template, builds icons.js
```
Template = `engine.js` (generic), `style.css` (brand), `timeline.js`, `index.html` (example scenes: hook, step with schematic + cursor, list, outro), `render.js`, `make-srt.js`, `cover.html`, `assets/` (Tajawal fonts, logos, whoosh/click SFX).
If the user gives a new logo, put a square PNG in `assets/brand/` (`logo-original.png` large, `logo-corner-150.png` for the corner).

### 4. Build scenes
- Put the approved sentences into `timeline.js` SEGMENTS (one segment per scene, one cue per sentence) — exactly the words spoken.
- Write one `<section class="scene">` per segment in `index.html`, anchoring every appearance to the cue that mentions it. Read `references/scene-authoring.md` (attributes, KW, CUR, bidi gotchas) and `references/style-guide.md` (tokens, components, scene grammar) before writing scenes.
- After adding icons: `python3 <skill>/scripts/build_icons.py <project_dir>`.

### 5. Sync to the real voice-over
```bash
pip install sherpa-onnx soundfile      # once
python3 <skill>/scripts/sync_voiceover.py <project_dir> <voiceover.mp3>
```
It transcribes the audio (whisper-small via sherpa-onnx, downloaded from GitHub releases — HuggingFace is often blocked), aligns it to the cues and writes `CUE_TIMES` + `AUDIO_DURATION` into timeline.js. Read `build/sync-report.txt`: match ≥ ~70% is good. Look for cues squeezed into < 0.5 s or one cue spanning a long stretch — that means a chunk was mis-transcribed: check `build/asr.json` around it, re-transcribe that range in 3 s windows, and set those CUE_TIMES by hand from the pauses. If the overall match is low, the recording deviates from the script — update the cue text to what was actually said and re-run. All animations move automatically because they use cue anchors.

### 6. Preview, then render
Preview key frames before every full render (a full render takes minutes):
```js
// preview.js  — node preview.js 3 9.5 14 ...   → f<t>.png
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('console',m=>m.type()==='error'&&errs.push(m.text()));p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/index.html?subs=1');await p.evaluate(()=>document.fonts.ready);
for(const t of process.argv.slice(2)){await p.evaluate(t=>setTime(t),+t);await p.screenshot({path:__dirname+'/f'+t+'.png'})}
console.log('errors',errs);await b.close()})();
```
Look at the frames (stitch a contact sheet with PIL). Fix overlaps/bidi/cursor targets, then:
```bash
node render.js output/<name>.mp4 --subs=0 --audio=audio/voiceover.mp3   # main: clean video + voice (TikTok adds captions)
node render.js output/<name>-subs.mp4 --subs=1 --audio=audio/voiceover.mp3   # optional burned Arabic subtitles
node render.js output/<name>-no-vo.mp4 --subs=0                          # no voice-over (SFX only)
node make-srt.js output/<name>-ar.srt
```
Cover: edit `cover.html`, screenshot at 1080×1920 → `output/cover-1080x1920.png`. Verify outputs with `ffprobe` (duration ≈ audio, 1080×1920, has audio).

### 7. Deliver
Send files with SendUserFile (MP4 first). Deliverables checklist: MP4 with voice · no-VO MP4 · SRT · cover · caption (`references/script-writing.md` → Captions; long + short) · sources · shot list of real recordings to replace schematics (if any) · storyboard for long videos. Commit and push the project (add `build/` and logs to .gitignore; don't commit models).

## Rules that keep quality high
- The screen always shows what the voice says at that moment; one idea per screen.
- Don't invent UI, buttons, numbers or dates. Unverified → leave out or label clearly.
- Logo top-right and topic chip top-left on every scene; bottom 300 px clear.
- Don't redesign a reference video the user sends as an *example* — copy its method and style for the new topic.
- If something is impossible here (real screen recording of a logged-in app, blocked source), say it and provide a shot list for the user to record instead.
- Safe shell: never `rm -rf $VAR/*` unguarded; use `"${VAR:?}"/*`.
