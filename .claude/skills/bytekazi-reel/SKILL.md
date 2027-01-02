---
name: bytekazi-reel
description: Produce a ByteKazi Bangla explainer reel end to end (research, script, ElevenLabs audio or STT, animated scenes, render, FB post kit) using this repo's engine.
---

# ByteKazi reel skill

Follow docs/WORKFLOW.md. Summary:

1. **Pick entry path.** Audio in `episodes/<slug>/audio/full.mp3` -> Path B (STT). Otherwise Path A (topic -> research -> TTS).
2. **Research (Path A).** Web search 6+ queries, primary sources, current facts. Write `brief.md` (facts + URLs + uncertainties).
3. **Script.** `episodes/<slug>/script.json` (see `episodes/_template/script.json`). 9 to 12 scenes, ~110 to 125 s spoken, one idea per scene, hook first, one comment question at the end, then share/subscribe line. Chunks = caption pieces, 3 to 7 words each. Use `{"say","show"}` chunks for Latin names. Rules in docs/DESIGN_RULES.md. Set `approved:false` and stop for the owner (Path A). Path B: no gate needed, the audio is the owner's.
4. **Audio + timing.** `python3 tools/tts_elevenlabs.py episodes/<slug>` (Path A) or `python3 tools/scribe.py episodes/<slug>` (Path B), then `python3 tools/make_data.py episodes/<slug> --mode tts|words|scenes`.
5. **Scenes.** Write `episodes/<slug>/scenes.js` with docs/ENGINE_API.md. Reveal visuals on the caption that says them (`cN`). New episodes use `"design":"v2"` and the `DS` helpers; copy patterns from `episodes/ai-hallucination/scenes.js`. No placeholder boxes before a reveal.
6. **Preview loop.** `PREVIEW_ONLY=1 ./run.sh episodes/<slug>`; open each `prev/sheet_*.jpg`; fix overlaps, clipped text, anything outside the yellow safe box, empty halves. Repeat until clean.
7. **Render.** `./run.sh episodes/<slug>`. Check 3 final frames.
8. **Post kit.** `out/fb-post-kit.txt`: Facebook section and YouTube section (title, description, tags), titles in Bangla and English. Format in docs/DESIGN_RULES.md.
9. **Deliver.** `tools/publish_release.sh episodes/<slug>` or Drive connector. Tell the owner in 3 to 5 short Banglish lines what is ready, what is estimated, and any caveat.

Never: draw real logos/characters, reproduce lyrics, add em-dashes, post anything, paste secrets.

## Topic suggestion
When the owner has no topic (or asks for ideas): search the web (6+ queries: AI news, big apps/features, telco and fintech in Bangladesh, how-does-it-work questions people ask). Output 5 ideas, each with title, why people care, hook question, explain difficulty, freshness, one risk. Prefer topics with a story and a simple analogy, neutral and not promotional. Skip what ByteKazi already covered. Recommend one. Write them to `topics.md`.
