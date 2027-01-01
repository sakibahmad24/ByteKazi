# Prompts for Claude Duet / Claude Code scheduled tasks

Repo: your GitHub repo with this folder. Environment: see README (network allowlist + secrets).

## Routine 0: "ByteKazi topic ideas" (weekly, e.g. Wednesday, or before Routine 1)
```
Repo: bytekazi-pipeline. Read CLAUDE.md and the skill, section "Topic suggestion".
Search the web for what is trending in tech, AI, telco, fintech and apps this week, for Bangladeshi viewers.
Suggest 5 topics. For each: working title, 1 line why people care, the hook question, difficulty to explain simply (easy/medium/hard), freshness, and 1 risk (sensitive, too technical, too promotional).
Avoid topics already in episodes/ and anything near what ByteKazi already covered (FB ads listening, Uber/Pathao matching, WhatsApp E2EE, Claude Duet).
Append them to topics.md as unchecked lines, rank them, say which 1 you recommend, and send me the list in short Banglish.
I reply with a number (or "auto") and Routine 1 uses that one.
```

## Routine 1: "ByteKazi weekly script" (weekly, e.g. Thursday 10:00 Dhaka)
```
Repo: bytekazi-pipeline. Read CLAUDE.md and .claude/skills/bytekazi-reel/SKILL.md.
Use the topic I picked in topics.md (marked [x] or 'PICK'). If none is picked, take the top recommended one. If topics.md is empty, run the topic suggestion step first.
Do Path A steps 1 to 3 only: research, brief.md, script.json with "approved": false.
Do NOT generate audio. Commit to branch draft/<slug>, push, and send me the script text, the 5 key facts, and the title options in short Banglish.
```

## Routine 2: "ByteKazi produce" (manual trigger, or daily check)
```
Repo: bytekazi-pipeline. Read CLAUDE.md and the skill.
Find episodes whose script.json has "approved": true and no out/*.mp4 (on main or draft branches).
For each: run Path A steps 4 to 9 (tts, scenes.js, preview loop, render, post kit, deliver). Commit scenes.js and script.json. Never post anything.
Report: delivered files, any caveat, in short Banglish.
```

## Routine 3: "ByteKazi from audio" (manual, when you drop audio)
```
Repo: bytekazi-pipeline. Audio is in episodes/<slug>/audio/full.mp3 (from Drive folder <name> if not in repo; copy it there).
Do Path B: scribe.py, write script.json from the transcript (clean Bangla spelling, keep meaning), make_data --mode words, scenes.js, preview loop, render, post kit, deliver.
```

Approval: edit `"approved": false` to `true` in script.json on GitHub (mobile app works), merge the draft branch, then run Routine 2.
