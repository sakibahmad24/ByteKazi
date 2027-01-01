# ByteKazi autonomous pipeline

Topic ba audio theke Bangla reel: research, script, voice, animation, render, post kit.

## Quick start (laptop)
    npm install
    export ELEVENLABS_API_KEY=...   # never commit
    export ELEVENLABS_VOICE_ID=...
    ./run.sh episodes/<slug>        # audio mode from script.json (tts / words / scenes)
    PREVIEW_ONLY=1 ./run.sh episodes/<slug>   # only preview sheets
Needs: node 18+, python3, ffmpeg, Chrome/Chromium.

## Two entry points
- A: topic -> research -> script -> TTS (exact caption sync)
- B: audio -> Scribe STT -> script -> word timing
See docs/WORKFLOW.md.

## Autonomous setup (Claude Duet / Claude Code cloud)
1. Push this folder to a private GitHub repo.
2. Cloud environment: setup script `bash tools/setup_env.sh`; allow network to registry.npmjs.org, cdn.playwright.dev, playwright.azureedge.net, api.elevenlabs.io, github.com (for playwright/apt, allow what the setup log asks).
3. Environment variables (secret): ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID. Optional GH_TOKEN for releases.
4. Create 3 scheduled tasks/routines from prompts/duet-routine.md.
5. Approve a script by setting "approved": true.
Cost: ElevenLabs credits per episode (~2000 characters for TTS, Scribe by audio minute). Rendering costs nothing extra.
Posting stays manual.
