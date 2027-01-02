# Engine API (what scenes.js can use)

One episode = `episodes/<slug>/scenes.js`. It defines `SCN[0]` (cover, only if cover>0) and `SCN[1..N]` (one per script scene).
`SCN[n] = { html: `...`, custom(lt, sec, t, info){...} }`

- `html`: markup for the scene. Children with class `a` are animated by the engine (use the `A()` helper).
- `custom` (optional): runs every frame. `lt` = seconds since scene start, `sec` = scene element, `t` = global time,
  `info` = `{start,dur,caps,sents}`. Use it for anything continuous: moving a bike, rotating wheels, counters, progress bars.
  Everything must be a pure function of time (frames are rendered one by one, never played). No CSS animations, no setTimeout, no Math.random().

## Coordinates
- Canvas 1080x1920. Facebook Reels safe area: x 65..1015, y 269..1248. Keep everything important inside it.
- Captions live at y 1085..1245 (v2: from y 1135). Do not put content there.
- Scene box (design coordinates, origin = top-left of the scene box):
  - layout `ui`: 1080 x 983, rendered at scale .72 from y=372. Screen y = 372 + .72*y; screen x = 540 + .72*(x-540).
    Cards, phones, UI mockups, diagrams. Safe content: x 90..990, y 0..~900.
  - layout `story`: 1080 x 800, scale 1, top y=275. Screen y = 275 + y. Good for illustrations/characters. Content x 65..1015, y 0..800.
- `SCN[0]` (cover) is full frame 1080x1920 in real pixels.

## Design system v2 (default for new episodes)
`"design": "v2"` in script.json. Scene box is 1080 x 730, scale 1, top y=340. Rules in DESIGN_RULES.md. Worked example: `episodes/ai-hallucination/scenes.js`.
- `const {C,icon,status,at,text,glass,paper,orb,chip,mark,count}=DS;`
- `at(fx,t,left,top,w,h,inner,extra)` absolute animated box (w,h may be 0). `text(fx,t,top,html,cls,style,extra)` centered full-width text.
- `glass(inner,tint,row)`, `paper(inner,row)` cards that fill their box. `orb(icon,size,color,ratio)`, `status(ok,size)`, `chip(html,color)`.
- `icon(name,size,color,tone)`: any Phosphor duotone name. Write the name as a quoted string in scenes.js, build.py embeds only those.
- `mark(html,t,color)` underline on cue. `count(to,{pre,suf,dur,bnd})` count-up.
- `DS.cover({title,hook,icon,badgeIcon})` (pass literal strings; `DATA.cover` is only the cover length in seconds), `DS.buttons(caption,top,delay)`.
- Per scene: `SCN[n]={accent:C.mint, tr:'up'|'slide'|'zoom'|'wipe', html}`. Extra fx `spring`, `rise`; loop `glow`.

## A(fx, t, style, inner, extra)  -> animated element
`A('pop','c2','left:100px;top:200px',`<div>...</div>`,'data-loop="float" data-amp="4"')`
- `t` (when it appears): seconds from scene start, or a caption reference: `cN` = start of caption N of this scene (0-based),
  `fN` = end of caption N, `sN`/`eN` = start/end of sentence N. Add offsets: `'c2+0.4'`, `'c3-0.2'`.
  Tie every reveal to the caption that says it (`cN`), so visuals follow the voice.
- `fx`: fade | up | down | left | right | pop | zoom | wipe | draw (SVG path stroke) | on (instant)
- extra attributes: `data-d` duration (default .5), `data-dist` slide distance, `data-out="cN"` + `data-od` fade-out,
  `data-loop` float|pulse|wiggle|spin|blink with `data-amp`, `data-ph` phase, `data-tf` static transform.
- NEVER put `transform` in the inline style of an `.a` element (engine overwrites it). Scale/rotate an inner wrapper div instead.
- Position with `left/top/width` in the style string. Class `abs` = absolute positioned plain element (not animated).

## Helpers (engine/helpers.js, helpers2.js). Do not redeclare these names.
`I(name,size,color,stroke)` icon (names: eye mic search users calendar check x pause tap globe cart phone chat send heart userplus clock shield sliders pin trash help mountain arrowdown arrowright play lock star cloud spark store laptop mega shot eyeoff logout).
Add icons with `Object.assign(ICON,{name:'<svg inner paths, 24x24 feather style>'})`.
`badge(size)` ByteKazi badge, `phone(w,h,inner)`, `BUB(txt,side,bg,fs)` chat bubble, `PILL(t,txt,bg,col,top,extra,fs)` centered pill,
`QM(t,style)` big "?", `CHK(size,ok)` green check, `LOCK`, `KEY`, `BOX`, `SERVER`, `LAPTOP`, `POSTMAN`, `CHAT`, `SCR`, `face*` avatars,
`bn(n)` Bengali digits, `RF(info,'c3')` resolve a reference to seconds (inside custom), `PR(lt,t0,t1)` progress 0..1, `LP(lt,t0,t1,a,b)` eased lerp,
`ez(x)` ease, `mvId(sec,id,transform)` set transform of `#id`. Color consts: MCOL ACOL GOLD RED VIO.
CSS classes: `.pill .btn .phone .bub .card .nb .chip .ring` (see engine/base.css), brand colors `.r` (red) `.c` (cyan).

## Captions (automatic)
Each caption chunk from data.json is shown alone, bottom-center. Latin runs (English words) are auto-styled (INTER 800, cyan or white by theme); `ByteKazi` is auto-branded.
Bengali font `HS` has NO Latin glyphs: any Latin text you write in scenes must have `font-family:INTER,HS,sans-serif`.

## Assets
Put logos/images in `episodes/<slug>/assets/name.png`; use in scenes as `<img src="${ASSETS.name}">`.
Only use official logos the user supplied. Never draw a real brand's logo, mascot or character yourself.

## Gotchas
- Inside JS template literals a style string in single quotes does not interpolate `${}`; use backticks for style strings that contain `${}`.
- SVG gradients inside scenes that are display:none may not resolve. Use CSS gradients (divs) or unique ids per scene.
- `SCN[0]` needs to exist even for story layout: `SCN[0]={html:''};`.
- Syntax check before building: `cat engine/helpers.js engine/helpers2.js episodes/<slug>/scenes.js | node --check /dev/stdin` (or write to /tmp/x.js).
- Examples to copy patterns from: `examples/duet-ui-scenes.js` (ui cards, phones, pills), `examples/story-night-scenes.js` (story layout: bike, road, silhouettes, gauge), `examples/whatsapp-e2ee-scenes.js`.
