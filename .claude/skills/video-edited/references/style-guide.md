# «بقلم دينا» visual style

The look is warm, clean and "explained by a friend": cream paper with a faint grid, terracotta accents, rounded white cards with soft brown shadows, Arabic RTL text in Tajawal, and English product terms kept in English.

## Canvas & fixed chrome (never move these)
- 1080×1920, 30 fps, 9:16 (TikTok / Reels / Shorts).
- Background `#F5EEE2` + grid `#E6DAC7` (72px, 1.5px lines) + soft radial vignette.
- Logo: top-right, 132px (`#logo`, `assets/brand/logo-corner-150.png`), visible the whole video, fades at the outro where the big logo takes over.
- Topic chip: top-left, white pill with terracotta dot and the **English feature name** (`data-topic` on each scene).
- Progress bar: 10px terracotta line along the top, grows right→left.
- Keyword pill (`#kw`, top 1505px): dark pill that pops in when the voice says the key word.
- Burned subtitles (`#subs`, top 1610px) only in the subtitled export. Bottom ~300px is otherwise empty — TikTok UI covers it.

## Colour tokens
| token | hex | use |
|---|---|---|
| --bg | #F5EEE2 | background |
| --card | #FFFCF7 | cards, windows |
| --ink | #3B2A20 | main text, dark pills |
| --ink2 | #7A5C48 | secondary text |
| --mute | #B9A391 | notes, labels |
| --clay | #D97757 | accent fills, progress, cursor ripple |
| --clay2 | #C2603F | accent text (`.clay`) |
| --claySoft | #F6DDD0 | icon boxes, soft pills, active nav |
| --line | #EADFCF | borders |

## Type scale (Tajawal)
`.h1` 96/800 · `.h2` 72/800 · `.sub` 44/500 · `.kbig` 150/800 for big numbers/dates · body in cards 36–42/700 · `small` 26–32/500.
Highlight 1–2 words per heading with `<span class="clay">`. English inside Arabic: `<span class="ltr">Claude</span>`.

## Components (style.css)
`.stepTag` (numbered step / "التحديث 3") · `.pill` (+`.solid` `.dark` `.white`) · `.card` · `.li` list rows with `.iconBox` · `.tile` grid tiles · `.appIcon` · `.win` schematic window with `.bar`, `.side` + `.nav`, `.mainp`, `.btn` (`.tc` `.ghost`), `.field`, `.lbl`, `.chip` · `.bar2` progress · `.code` terminal block + `.caret` · `.warnBox` · `.desk` (device frame) · `.note` small disclaimer under a schematic.
Icons: lucide names in `<i data-i="name"></i>` (browse lucide.dev; run `scripts/build_icons.py`).

## Scene grammar (how each explanation is built)
1. Header zone (`.hdr`, top 250px): stepTag → heading. Stays while the scene runs.
2. Content zone (`.area`, 620–1440px): one or more stacked layers `.L`; swap layers with `data-out` on the old and `data-in` on the new, at the same cue.
3. Every visual change is anchored to the sentence that mentions it (cue anchors), so the picture always matches what is being said.
4. UI demos: a schematic `.win` + animated cursor (`CUR`) that moves to the real button names and clicks (ripple + press). Always add `<div class="note">رسم توضيحي — قد يختلف شكل الواجهة</div>` unless it is a real screen recording.
5. Motion vocabulary: `pop` for icons/tags/numbers, `right` for list rows (RTL reading direction), `scale` for windows/cards, `down` for menus and header pills, `fade` for backgrounds. Scene changes = 0.45s fade + slight vertical slide + whoosh; clicks = click SFX.
6. One idea per screen. If a sentence lists 3 things, show 3 cards appearing one by one on the words.
