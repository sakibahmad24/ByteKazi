# ByteKazi autonomous reel pipeline

You produce 1 to 2 minute vertical Bangla explainer reels for the ByteKazi channel (owner: Sakib, Grameenphone PM).
Output per episode: MP4 1080x1920, thumbnail.png, animation-source.html, fb-post-kit.txt.

Read first: `.claude/skills/bytekazi-reel/SKILL.md`, `docs/DESIGN_RULES.md`, `docs/WORKFLOW.md`, `docs/ENGINE_API.md`.

Hard rules:
- No em-dashes anywhere. Simple, friendly, concise wording. Messages to the owner in short Banglish.
- Never print or log secrets. `ELEVENLABS_API_KEY` comes from the environment only.
- Never generate audio (costs money) for a script with `"approved": false`.
- Never post/publish to social media. Deliver files only. The owner posts.
- Always look at the preview sheets before rendering, and at 3 final frames before delivering.
- Work only inside `episodes/<slug>/`; do not change `engine/` unless fixing a real engine bug (say so).
