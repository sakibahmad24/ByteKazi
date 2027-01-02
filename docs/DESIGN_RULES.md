# ByteKazi rules learned from the channel owner (Sakib). Follow them on every episode.

## Script
- Bangla, ~2 minutes max, 9 to 12 scenes, ONE idea per scene, simple story-led flow, each scene connects to the next.
- Explain it so a non-technical viewer gets it easily. If a scene feels complex, split it or simplify the example.
- Deep research first. Facts must be current and neutral. The narration is CONFIDENT: no "source says / X did not publish / as far as known" lines. Put uncertain items out of the script or state them plainly as limits.
- No myths/"sona kotha" unless asked. No fake characters unless the story needs them. If you use two characters give them simple Bengali names.
- Neutral, not promotional. If the topic is an Anthropic product, say so once in the notes to the user.
- No em-dashes anywhere (scripts, captions, on-screen text, messages). Simple friendly words.
- TTS text: pure Bangla script; spell out acronyms and brand names phonetically (ডি এন এস, ক্লড ডুয়েট). Captions may show the Latin form through `{"say":...,"show":...}` chunks.
- Hook first, open loop ("কিন্তু কীভাবে?"), end with ONE comment question, then "ভিডিওটা শেয়ার করুন, আর বাইটকাজিকে সাবস্ক্রাইব করুন".
- Titles: "Topic-er nam, eta ashole ki?" style is fine; the owner picks the final title.

## Visuals
- Top-notch, clean, easy to understand. One main visual per scene; reveal pieces on the caption that says them.
- Cover scene (ui layout): small line, BIG topic name, yellow hook question, "পুরো ভিডিও দেখুন", ByteKazi badge + wordmark near the bottom of the safe area.
- Every episode has the ByteKazi badge watermark top-left inside the safe area (auto), fades at the outro.
- Outro: comment question, then ByteKazi badge + three buttons: Like, Share, সাবস্ক্রাইব.
- Safe area: x 65..1015, y 269..1248 (Facebook Reels UI covers the rest). Captions sit low (see Design system v2).
- Brand colors: Byte #FF4B4B, Kazi #22D3EE, dark navy backgrounds, warm yellow accents for hooks. Story theme "night" for narrative skits.
- Never reproduce song lyrics or book passages on screen. Never draw real brand logos/characters yourself; use files the user supplied (assets/).
- Depicting religious figures: silhouettes only, no faces; stay respectful.
- If someone else's audio/clip is used the user is told about copyright once; do not lecture.

## Design system v2 (owner approved, default for every new episode)
- Turn it on with `"design": "v2"` in script.json. Build with the `DS` helpers (docs/ENGINE_API.md), not hand-made flat boxes.
- Scene area: 1080 x 730 real px from screen y=340. Keep content in x 80..1000, y 0..730, centered, cards with the same margins (usually x 115..965).
- Type: `ds-display` 112 (big word), `ds-title` 72, `ds-body` 48, `ds-label` 44. Do not go below 36.
- Colors: cyan #22D3EE, coral #FF5A5F, gold #FFC857 (hooks, key words), mint #34D399, violet #A78BFA. Dark layered background, one accent glow per scene.
- Surfaces: glass card (dark, `tint` for meaning) or paper card (light, for documents and questions).
- Icons: Phosphor duotone only (MIT). Status = solid tick/cross disc (`DS.status`). No emoji faces, no hand-drawn characters.
- Motion: spring/rise reveals on the caption that says them, small float/glow loops, count-up for key numbers, underline for key words. Transitions and camera push-in are automatic.
- NO placeholders: never show empty or dashed boxes where a component will appear later. A component is not visible until its reveal. A partly filled screen before the reveal is fine.
- Subtitles: 46px, box top y=1135, current word highlighted. A two-line subtitle ends a little below the safe area (about y 1290); the owner chose this. Keep chunks short so most stay on one line.
- In the preview sheets the subtitle can look cut off at the bottom of each cell (the sheet is cropped). Judge subtitles on a full-size frame.
- Outro: `DS.buttons`. Cover: `DS.cover` (complete from the first frame, no progress bar or corner badge, hook 76px; keep the hook to two short lines).

## Quality gate (do not skip)
1. `PREVIEW_ONLY=1 ./run.sh episodes/<slug>` then OPEN every `prev/sheet_*.jpg` image and look. Fix overlaps, clipped text, content outside the yellow safe box, empty halves.
2. Only then run the full render. `tools/encode.sh` refuses stale or missing frames.
3. Look at 3 full-size frames from the final render (start, middle, outro) before delivering.
4. Caption sync: in `tts` mode it is exact. In `scenes`/`words` mode it is estimated; say so.

## Post kit (fb-post-kit.txt)
Two sections, `===== FACEBOOK =====` and `===== YOUTUBE =====`. Full example: `episodes/ai-hallucination/out/fb-post-kit.txt`.
- Facebook: line 1 = Bangla title | English title + one emoji. Short body (2 lines max, plain, not hypey). One comment-bait question. "First comment: YouTube link". 5 relevant hashtags.
- YouTube title: Bangla topic | English question + " #Shorts", under 100 characters.
- YouTube description: short Bangla paragraph, short English paragraph, 3 to 4 bullet points of what is in the video, comment question, share/subscribe line, 5 hashtags.
- YouTube tags: comma-separated, English and Bangla.
