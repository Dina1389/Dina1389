# Claude Update — Nov 24 – Dec 5, 2026 (motion-graphics project)

| File | What it is |
|---|---|
| `00-confirmed-updates-and-sources.md` | Confirmed updates with dates, plans, status and official sources; also what was excluded and why |
| `01-voiceover-script.md` / `.txt` | Arabic voice-over (Gulf dialect), ready to record |
| `02-storyboard.md` | Scene-by-scene storyboard |
| `03-shot-list.md` | Real screen recordings to capture |
| `04-caption.md` | Post captions |
| `timeline.js` | Single source of truth: VO cues and timing |
| `index.html` | The animation (all scenes). Open `index.html?t=60` to view any second |
| `render.js` | Frame-by-frame render to MP4 (Playwright + ffmpeg) |
| `make-srt.js` | Builds the Arabic SRT from `timeline.js` |
| `cover.html` | Thumbnail source |
| `output/` | MP4s, SRT, cover |

## Render
```
node render.js output/claude-update-no-vo.mp4 --subs=0
node render.js output/claude-update-final.mp4 --subs=1 --audio=audio/voiceover.mp3
node make-srt.js
```

## Syncing a real voice-over
Transcribe the recording, get each cue's start and end time, then fill `CUE_TIMES` in `timeline.js` (one `[start,end]` per cue, in order). Every animation, subtitle and the SRT re-time automatically.
