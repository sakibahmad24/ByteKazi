# Episode workflow (autonomous, with two human gates)

Two entry points, same engine:

- **Step 0: topic ideas.** Claude researches trends and suggests 5 topics (routine 0); owner picks a number or says auto.
- **Path A: topic first (default).** Any topic -> research -> script.json -> ElevenLabs TTS (`tts` mode, exact captions). Fully automatic after script approval.
- **Path B: audio first.** Owner drops audio in `episodes/<slug>/audio/` (`full.mp3`, or `scene1.mp3...`). Pipeline runs STT (`tools/scribe.py` -> words.json), Claude reads the transcript and writes script.json (scene split + caption chunks, text copied from the transcript, Bangla spelling cleaned), then `words` mode gives word-level caption timing. Need `ELEVENLABS_API_KEY` for Scribe too.
  Fallback if Scribe is unavailable: owner pastes a transcript/SRT into `audio/transcript.txt` and uses `scenes` mode (estimated sync).
- How the routine picks: if `episodes/<slug>/audio/full.mp3` exists -> Path B, else Path A.


    topic -> research -> script.json  --[GATE 1: owner approves script]-->  audio (ElevenLabs tts) -> timings
          -> scenes.js (Claude writes) -> preview sheets -> self-review/fix -> render -> encode -> post kit
          --[GATE 2: owner watches final video, posts it]

Folders: `episodes/<slug>/{brief.md, script.json, scenes.js, assets/, audio/, out/}`.

## Stage 1: topic + research (routine "script")
- Pick the topic from `topics.md` (queue) or research what is trending in tech for Bangladeshi viewers (search the web; prefer primary sources).
- Write `episodes/<slug>/brief.md`: the 5 to 8 verified facts with source URLs, and what is uncertain. (Not shown in the video.)
- Write `episodes/<slug>/script.json` (see `episodes/_template/script.json`). Set `"approved": false`.
- Commit to a branch `draft/<slug>` and notify the owner (see docs/SETUP.md for how). STOP. Do not generate audio before approval: it costs money.

## Stage 2: produce (routine "produce", runs when script.json has `"approved": true`)
1. `./run.sh episodes/<slug>` with audio mode `tts` does audio, timings, build, preview, render, encode.
   But first write `scenes.js` (Claude's creative step) using docs/ENGINE_API.md and the examples. Order:
   a. `python3 tools/tts_elevenlabs.py episodes/<slug>` then `python3 tools/make_data.py episodes/<slug>` (timings exist now; scenes reference captions with cN).
   b. write scenes.js. c. `PREVIEW_ONLY=1 ./run.sh episodes/<slug>` and review the sheets. d. fix, repeat. e. `./run.sh episodes/<slug>`.
2. Write `out/fb-post-kit.txt` (rules in DESIGN_RULES.md).
3. Deliver: upload `out/*.mp4`, `thumbnail.png`, `animation-source.html`, `fb-post-kit.txt` (Drive connector if available, else `tools/publish_release.sh`).

## Audio modes
- `tts` (default, fully automatic): ElevenLabs with-timestamps gives per-character timings = exact captions.
- `scenes`: owner uploads `audio/scene1.mp3..` made in ElevenLabs UI; captions are snapped to pauses (approximate).
- `words`: one `audio/full.mp3` (e.g. someone else's reel audio, owner's own recording); Scribe gives word timings (`tools/scribe.py`).

## Re-running / fixing
- Change text or timing: edit script.json, delete the affected `audio/sceneN.*` files (tts only regenerates missing ones), rerun.
- Change visuals only: edit scenes.js, `./run.sh` again (audio is reused).
- Fast fix of the last scene only: `node engine/render.js episodes/<slug> 0 2 <startFrame> & node engine/render.js episodes/<slug> 1 2 <startFrame>` then encode.
