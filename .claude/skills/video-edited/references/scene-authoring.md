# Authoring scenes (index.html + timeline.js + engine.js)

## Files
| file | role |
|---|---|
| timeline.js | SEGMENTS (id, cues = the spoken sentences). Estimated or synced timing. Exports DURATION, SUBCUES. |
| index.html | one `<section class="scene" data-seg="ID" data-topic="English name">` per segment + `KW` + `CUR` arrays |
| engine.js | generic, don't edit per project. `setTime(t)` renders frame t |
| style.css | brand tokens and components (extend at the end of the file or in a `<style>` in index.html) |
| render.js / make-srt.js / cover.html | outputs |

## Time anchors
Everywhere a time is needed write `"seg.cue+offset"`: `"step1.2"` = start of the 3rd sentence of segment step1; `"step1.2+0.8"` = 0.8 s later; `"step1.2-0.3"` = just before. Never hard-code seconds — anchors survive re-sync to the real audio.

## Element attributes
```
data-in="seg.i+o" data-out="seg.i+o" data-fx="up|down|left|right|fade|scale|pop"
data-type="seg.i+o" data-td="2"         typewriter
data-grow="seg.i+o" data-gd="3"         .bar2>div fills
data-gt="seg.i+o" data-h="200" data-base="250"   SVG rect bar
data-spin="seg.i+o"  data-strike="seg.i+o"  data-blink
data-on="seg.i+o" data-until="seg.i+o"  toggles class "on" (.nav.on, .chip.on)
```
An element with only `data-out` is visible from the scene start and leaves at that cue (use for the first layer).

## Keyword pills and cursor
```js
const KW=[['step1.1','step1.1+2','Share'], ...];        // Arabic text → rtl automatically; Latin-only → use →
const CUR=[['step1.1-0.6',[760,1350]],                  // enter from a point (fades in)
           ['step1.1+0.2','#shareBtn',true],            // move to element centre and click
           ['step1.2+1.2',[900,1400]]];                 // leave to a point (fades out)
```
Keyframes more than 6 s apart break the track (cursor hides). Give clickable elements ids. A click adds `.pressed` for 0.18 s and a click SFX in the render.

## Custom per-frame logic
Define `window.onFrame=t=>{...}` before engine.js for anything special (counters, waveforms, label swaps). Use `T('seg.i+o')` inside it.

## Preview & check (always before a full render)
- Use a small Playwright script (see SKILL.md "Preview") to screenshot 4–6 key times and stitch a contact sheet; look at it.
- Check: nothing overlaps the logo/topic chip, nothing in the bottom 300 px except kw/subs, text not clipped, Arabic/English bidi correct, the cursor lands on the right button, the console has no errors (missing icon / unknown cue).

## Bidi gotchas (learned the hard way)
- `.ltr` must stay `direction:ltr;unicode-bidi:isolate` (NOT inline-block — that broke strike-through and wrapping). `div.ltr{display:block}`.
- Arrows: in Arabic text use ←; in Latin-only keywords/UI use →.
- Inside LTR schematic windows push items right with `margin-left:auto` (not `margin-inline-start`).
- Write "الـ Artifact" with a space; keep English words in a `.ltr` span when they sit next to punctuation.

## Replacing a schematic with a real screen recording
Put the clip in `recordings/` and replace the `.win` with `<video src="recordings/x.mp4" muted>` in the same position; drive it from `onFrame` with `v.currentTime = t - T('seg.i')`. Video seeking is asynchronous, so check the rendered frames: if they lag, export the recording to a PNG sequence and swap an <img> per frame instead.
