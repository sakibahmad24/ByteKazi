/* ===== Claude Duet helpers ===== */
Object.assign(ICON,{
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
drive:'<path d="M8 3h8l6 11-4 7H6l-4-7z"/><path d="M8 3l6 11H2"/><path d="M16 3l-6 11 4 7"/>',
bank:'<path d="M3 10l9-6 9 6"/><line x1="5" y1="10" x2="5" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="19" y1="10" x2="19" y2="18"/><line x1="3" y1="21" x2="21" y2="21"/>',
power:'<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
grad:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
slides:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/><polyline points="6 12 10 8 13 11 18 6"/>'
});
const CY='#22D3EE',VI='#A78BFA',GR='#4ADE80',AM='#FACC15',RD='#F87171',OR='#FB923C';
const MK=(s,r=0.26)=>DUET_MARK?`<div style="width:${s}px;height:${s}px;border-radius:${s*r}px;background:#FEFEFE;overflow:hidden;flex:none;box-shadow:0 4px 14px rgba(0,0,0,.3)"><img src="${DUET_MARK}" style="width:100%;height:100%;display:block"/></div>`:'';
const DUETWORD=(fs=96,sub='')=>DUET_LOGO?`<div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div style="padding:${fs*0.16}px ${fs*0.3}px;border-radius:${fs*0.3}px;background:#FEFEFE;box-shadow:0 20px 60px rgba(0,0,0,.45)"><img src="${DUET_LOGO}" style="height:${fs*1.2}px;display:block"/></div>${sub}</div>`:`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:${fs}px;letter-spacing:-2px;line-height:1;white-space:nowrap">Claude <span style="color:${CY}">Duet</span></div>${sub}</div>`;
const TILE=(ic,col,label,s=150)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:12px"><div style="width:${s}px;height:${s}px;border-radius:${s*0.26}px;background:${col}22;border:4px solid ${col};display:flex;align-items:center;justify-content:center;box-shadow:0 0 34px ${col}44">${I(ic,s*0.52,col,2)}</div><div style="font-size:34px;font-weight:800;white-space:nowrap">${label}</div></div>`;
const CARD=(st,inner,bc='rgba(255,255,255,.14)')=>`<div style="position:relative;${st};border-radius:34px;background:rgba(255,255,255,.06);border:3px solid ${bc};box-sizing:border-box">${inner}</div>`;
const ROW=(ic,col,txt,extra='',fs=34)=>`<div style="display:flex;align-items:center;gap:16px;padding:14px 18px;border-radius:20px;background:rgba(255,255,255,.06);font-size:${fs}px;font-weight:700">${I(ic,fs+12,col,2.2)}<span style="flex:1">${txt}</span>${extra}</div>`;
const TICK=(t)=>`<div class="a" data-fx="pop" data-in="${t}" style="position:relative;flex:none">${CHK(46)}</div>`;
const FLAGBD=(w)=>`<svg width="${w}" height="${w*0.6}" viewBox="0 0 100 60" style="display:block;border-radius:6px"><rect width="100" height="60" fill="#006A4E"/><circle cx="45" cy="30" r="20" fill="#F42A41"/></svg>`;

/* ---------- COVER ---------- */
SCN[0]={html:`
<div class="abs" style="inset:0;background:linear-gradient(180deg,#0E1630 0%,#0A1124 50%,#070B16 100%)"></div>
<div class="abs" style="left:-460px;top:330px;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,rgba(167,139,250,.22),transparent 62%)"></div>
<div class="abs" style="right:-500px;top:900px;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.24),transparent 62%)"></div>
${A('down',0.05,'left:0;top:380px;width:1080px;text-align:center;font-size:62px;font-weight:700;color:#CBD5E1','Claude-এর নতুন অ্যাপ','data-d=".4"')}
${A('pop',0.15,'left:0;top:478px;width:1080px;display:flex;justify-content:center',DUETWORD(140),'data-d=".5"')}
${A('pop',0.35,'left:0;top:745px;width:1080px;text-align:center;font-size:92px;font-weight:800;color:#FACC15','এটা আসলে কী?','data-d=".5"')}
${A('up',0.8,'left:0;top:930px;width:1080px;display:flex;justify-content:center;align-items:center;gap:18px;font-size:44px;font-weight:700;color:#CBD5E1',`পুরো ভিডিও দেখুন ${I('arrowdown',50,'#CBD5E1',3)}`,'data-loop="float" data-amp="6"')}
${A('up',0.0,'left:0;top:1045px;width:1080px;display:flex;justify-content:center;align-items:center;gap:22px',`${badge(100)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:78px;letter-spacing:-2px"><span class="r">Byte</span><span class="c">Kazi</span></div>`,'data-d=".4" data-dist="30"')}
`};

/* ---------- 1: morning hook ---------- */
SCN[1]={html:`
${A('up',0,'left:290px;top:20px',phone(500,860,`<div class="abs" style="inset:0;background:linear-gradient(180deg,#1E293B,#0F172A)"></div>
 <div class="abs" style="left:0;top:90px;width:100%;text-align:center;font-family:INTER,sans-serif;font-size:110px;font-weight:800;color:#fff;letter-spacing:-3px">8:00</div>
 <div class="abs" style="left:0;top:220px;width:100%;text-align:center;font-size:30px;font-weight:700;color:#94A3B8">শনিবার সকাল</div>
 ${A('up','c3','left:24px;top:300px;width:404px;padding:22px 22px 18px;border-radius:28px;background:rgba(255,255,255,.95);color:#111827;box-shadow:0 14px 36px rgba(0,0,0,.4)',`
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><div style="width:48px;height:48px;border-radius:14px;background:#0F172A;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#FACC15">?</div><div style="font-size:28px;font-weight:800">সকালের ব্রিফ</div><div style="margin-left:auto;font-size:22px;color:#64748B;font-weight:700">এখন</div></div>
  <div style="display:flex;align-items:center;gap:12px;font-size:30px;font-weight:800;padding:8px 0">${I('check',36,'#16A34A',3)} আজ ৩টা কাজ জরুরি</div>
  <div class="a" data-fx="wipe" data-in="c4" style="position:relative;display:flex;align-items:center;gap:12px;font-size:28px;font-weight:800;padding:12px 14px;border-radius:16px;background:#FEE2E2;color:#B91C1C">${I('alert',36,'#DC2626',2.6)} দুপুর ১টায় দুটো মিটিং!</div>`,'data-dist="40"')}`),'data-dist="60"')}
${A('left','c1','left:30px;top:170px',TILE('mail',CY,'ইমেইল',170),'data-dist="80"')}
${A('right','c1+0.2','left:850px;top:170px',TILE('calendar',OR,'ক্যালেন্ডার',170),'data-dist="80"')}
${A('pop','c2-0.2','left:150px;top:120px',CHK(54),'')}
${A('pop','c2','left:970px;top:120px',CHK(54),'')}
${A('pop','c2-0.3','left:20px;top:420px;width:250px;text-align:center;font-size:30px;font-weight:700;color:#94A3B8','আগেই দেখা হয়েছে')}
${QM('c5','left:840px;top:520px')}
${QM('c5+0.15','left:110px;top:540px','data-ph="2"')}
`};

/* ---------- 2: reveal ---------- */
SCN[2]={html:`
<div class="abs a" data-fx="fade" data-in="0" style="left:190px;top:-40px;width:700px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.25),transparent 65%)"></div>
${A('pop',0.1,'left:110px;top:60px;width:860px;height:330px;border-radius:44px;background:linear-gradient(135deg,rgba(34,211,238,.14),rgba(167,139,250,.14));border:3px solid rgba(34,211,238,.5);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 80px rgba(0,0,0,.45)',DUETWORD(150),'data-d=".55"')}
${PILL('c1',`<span><span style="font-family:INTER,sans-serif;font-weight:800">Anthropic</span>-এর নতুন অ্যাপ</span>`,'rgba(15,23,42,.9)','#fff',440,'',44)}
${A('up','c2','left:40px;top:620px;width:1000px;display:flex;align-items:center;justify-content:center;gap:22px',`
 <div style="padding:22px 34px;border-radius:28px;background:rgba(255,255,255,.08);border:3px solid rgba(255,255,255,.3);font-family:INTER,HS,sans-serif;font-size:50px;font-weight:800">Claude</div>
 <div style="font-size:70px;font-weight:800;color:#94A3B8">+</div>
 <div class="a" data-fx="pop" data-in="c3" style="position:relative;padding:22px 30px;border-radius:28px;background:rgba(250,204,21,.14);border:3px solid ${AM};font-size:40px;font-weight:800;color:${AM};line-height:1.25;text-align:center">বলার আগেই<br>নিজে কাজ খোঁজে</div>
 <div class="a" data-fx="pop" data-in="c4" style="position:relative;font-size:70px;font-weight:800;color:#94A3B8">=</div>
 <div class="a" data-fx="pop" data-in="c4+0.2" style="position:relative;padding:22px 30px;border-radius:28px;background:${CY};color:#06202B;font-family:INTER,HS,sans-serif;font-size:50px;font-weight:800;display:flex;align-items:center;gap:14px">${MK(64)}Duet</div>`)}
`};

/* ---------- 3: expert vs assistant ---------- */
SCN[3]={html:`
${A('left','c0','left:30px;top:20px',CARD('width:500px;height:860px',`
 <div style="position:absolute;left:0;top:30px;width:100%;text-align:center"><div style="display:inline-flex;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.08);border:4px solid #CBD5E1;align-items:center;justify-content:center">${I('grad',90,'#E2E8F0',2)}</div></div>
 <div style="position:absolute;left:0;top:200px;width:100%;text-align:center;font-family:INTER,HS,sans-serif;font-size:46px;font-weight:800">সাধারণ Claude</div>
 <div style="position:absolute;left:0;top:262px;width:100%;text-align:center;font-size:38px;font-weight:700;color:#CBD5E1">বিশেষজ্ঞ</div>
 <div class="a" data-fx="up" data-in="c1" style="left:30px;top:360px;width:440px">${BUB('এটা কীভাবে করব?','r','#BAE6FD',32)}</div>
 <div class="a" data-fx="up" data-in="c1+0.8" style="left:30px;top:470px;width:440px">${BUB('এভাবে করুন: ১, ২, ৩...','l','#fff',32)}</div>
 <div class="a" data-fx="pop" data-in="c1+1.2" style="left:30px;top:640px;width:440px;text-align:center;font-size:32px;font-weight:800;color:#CBD5E1;line-height:1.3">প্রশ্ন করলে<br>উত্তর দেয়</div>`),'data-dist="80"')}
${A('right','c2','left:550px;top:20px',CARD('width:500px;height:860px',`
 <div style="position:absolute;left:0;top:30px;width:100%;text-align:center"><div class="a" data-fx="on" data-in="c2" data-loop="float" data-amp="5" style="position:relative;display:inline-flex">${MK(150,0.5)}</div></div>
 <div style="position:absolute;left:0;top:200px;width:100%;text-align:center;font-family:INTER,HS,sans-serif;font-size:46px;font-weight:800;color:${CY}">Duet</div>
 <div style="position:absolute;left:0;top:262px;width:100%;text-align:center;font-size:38px;font-weight:700;color:#CBD5E1">ব্যক্তিগত সহকারী</div>
 <div style="position:absolute;left:26px;right:26px;top:350px;display:flex;flex-direction:column;gap:14px">
  ${ROW('mail',CY,'ইমেইল দেখা',TICK('c4'),32)}${ROW('calendar',OR,'মিটিং মেলানো',TICK('c4+0.4'),32)}${ROW('doc',VI,'রিপোর্ট রেডি',TICK('c4+0.8'),32)}</div>
 <div class="a" data-fx="pop" data-in="c5" style="left:30px;top:680px;width:440px;text-align:center;font-size:32px;font-weight:800;color:${CY};line-height:1.3">না বললেও<br>খেয়াল রাখে</div>`,'rgba(34,211,238,.5)'),'data-dist="80"')}
${A('pop','c2-0.2','left:480px;top:400px;width:120px;height:120px;border-radius:50%;background:#0B1222;border:3px solid #475569;display:flex;align-items:center;justify-content:center;font-family:INTER,sans-serif;font-size:40px;font-weight:800;color:#94A3B8','VS')}
`};

/* ---------- 4: connect apps, checks every few hours ---------- */
const APPS4=[['mail',CY,'ইমেইল',190,170],['calendar',OR,'ক্যালেন্ডার',890,170],['drive',GR,'ড্রাইভ',540,770]];
SCN[4]={html:`
<svg class="abs" style="left:0;top:0" width="1080" height="960">${APPS4.map((a,i)=>`<line class="a" data-fx="draw" data-in="c2+${(0.2+i*0.4).toFixed(2)}" data-d=".5" x1="540" y1="440" x2="${a[3]}" y2="${a[4]}" stroke="${a[1]}" stroke-width="7" stroke-dasharray="14 10" opacity=".8"/>`).join('')}</svg>
<div id="pk4" class="abs" style="left:0;top:0;width:1080px;height:960px"></div>
${A('pop',0.1,'left:420px;top:320px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#164E63,#0B1222);border:6px solid ${CY};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 70px rgba(34,211,238,.45)'.replace('${CY}',CY),`${MK(200,0.5)}<div style="position:absolute;left:50%;bottom:-66px;transform:translateX(-50%);padding:4px 22px;border-radius:30px;background:#0B1222;border:3px solid ${CY};font-family:INTER,HS,sans-serif;font-size:36px;font-weight:800;color:${CY}">Duet</div>`,'data-loop="pulse" data-amp="2"')}
${APPS4.map((a,i)=>`<div class="a" data-fx="pop" data-in="c2+${(i*0.4).toFixed(2)}" style="left:${a[3]-80}px;top:${a[4]-90}px">${TILE(a[0],a[1],a[2],160)}</div>`).join('')}
${A('pop','c1-0.2','left:250px;top:300px;width:580px;padding:30px;border-radius:30px;background:#fff;color:#111827;box-shadow:0 24px 60px rgba(0,0,0,.6);text-align:center',`<div style="font-size:38px;font-weight:800;margin-bottom:10px">Duet অ্যাপগুলো দেখতে চায়</div><div style="font-size:28px;color:#475569;font-weight:700;margin-bottom:22px">ইমেইল, ক্যালেন্ডার, ড্রাইভ</div><div style="position:relative;display:inline-block"><div class="btn" style="padding:16px 40px;background:#2563EB;color:#fff;font-size:34px">অনুমতি দিন</div><div class="a" data-fx="pop" data-in="c1+0.5" style="right:-50px;top:20px">${I('tap',70,'#111827',2.2)}</div></div>`,'data-out="f1-0.1" data-od=".25"')}
${A('pop','c4','left:40px;top:500px;width:230px;height:230px;border-radius:50%;background:#0B1222;border:5px solid ${AM};display:flex;align-items:center;justify-content:center'.replace('${AM}',AM),`<svg width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#334155" stroke-width="4"/>${Array.from({length:12},(_,k)=>`<line x1="50" y1="12" x2="50" y2="18" stroke="#64748B" stroke-width="3" transform="rotate(${k*30} 50 50)"/>`).join('')}<line id="hh4" x1="50" y1="50" x2="50" y2="26" stroke="${AM}" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="${AM}"/></svg>`)}
${A('up','c4+0.2','left:20px;top:750px;width:270px;text-align:center;font-size:32px;font-weight:800;color:${AM}'.replace('${AM}',AM),'কয়েক ঘণ্টা পর পর')}
${A('pop','c5','left:900px;top:30px',`<span class="pill" style="font-size:30px;padding:8px 20px;background:${CY};color:#06202B">+৩ নতুন</span>`)}
`,custom(lt,sec,t,info){const h=sec.querySelector('#hh4');if(h){const a=RF(info,'c4');h.setAttribute('transform',`rotate(${Math.max(0,lt-a)*160} 50 50)`);}
 const b=sec.querySelector('#pk4');if(!b)return;if(!b._d){b._d=APPS4.map(a=>{const d=document.createElement('i');d.style.cssText=`position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:${a[1]};box-shadow:0 0 18px ${a[1]};display:block`;b.appendChild(d);return d;});}
 const st=RF(info,'c4')+0.3;b._d.forEach((d,i)=>{const a=APPS4[i];if(lt<st){d.style.opacity=0;return;}const u=((lt-st)*0.7+i*0.3)%1;const x=a[3]+(540-a[3])*u,y=a[4]+(440-a[4])*u;d.style.opacity=Math.min(1,u*5,(1-u)*5);d.style.transform=`translate(${x-12}px,${y-12}px)`;});}};

/* ---------- 5: runs in the cloud ---------- */
SCN[5]={html:`
${A('down',0.05,'left:150px;top:0',`<svg width="780" height="420" viewBox="0 0 780 420"><path d="M170 380 Q40 380 46 270 Q52 170 170 176 Q196 40 360 40 Q520 40 556 170 Q700 150 730 270 Q750 380 610 380Z" fill="rgba(34,211,238,.10)" stroke="${CY}" stroke-width="6"/></svg>`,'data-d=".5"')}
${A('pop',0.3,'left:330px;top:150px;width:420px;height:210px;border-radius:24px;background:#0B1222;border:4px solid #334155;padding:20px 24px;box-sizing:border-box',`
 <div style="display:flex;align-items:center;gap:12px;font-family:INTER,HS,sans-serif;font-size:28px;font-weight:800;color:${CY}">${MK(48)}Duet-এর কম্পিউটার</div>
 <div style="margin-top:22px;height:22px;border-radius:11px;background:#1E293B;overflow:hidden"><div id="pb5" style="height:100%;width:10%;background:linear-gradient(90deg,${CY},${VI});border-radius:11px"></div></div>
 <div style="display:flex;justify-content:space-between;margin-top:14px;font-size:28px;font-weight:700;color:#CBD5E1"><span>কাজ চলছে...</span><span id="pc5" style="font-family:INTER,sans-serif">10%</span></div>`)}
${A('up','c1','left:140px;top:500px',`<div style="position:relative">${phone(230,400,`<div class="abs" style="inset:0;background:#E2E8F0"></div><div id="ph5" class="abs" style="inset:0;background:#000;opacity:0"></div>`)}</div>`,'data-dist="60"')}
${A('up','c1+0.2','left:560px;top:560px',`<div style="position:relative">${LAPTOP(360,`<div class="abs" style="inset:0;background:#E2E8F0"></div><div id="lp5" class="abs" style="inset:0;background:#000;opacity:0"></div>`)}</div>`,'data-dist="60"')}
${A('pop','c3','left:190px;top:640px',`<div style="width:130px;height:130px;border-radius:50%;background:rgba(239,68,68,.9);display:flex;align-items:center;justify-content:center">${I('power',80,'#fff',3)}</div>`)}
${A('pop','c2','left:675px;top:620px',`<div style="width:130px;height:130px;border-radius:50%;background:rgba(239,68,68,.9);display:flex;align-items:center;justify-content:center">${I('power',80,'#fff',3)}</div>`)}
${A('pop','c4','left:0;top:420px;width:1080px;text-align:center',`<span class="pill" style="font-size:40px;background:linear-gradient(135deg,#22D3EE,#0EA5E9);color:#06202B">${I('check',44,'#06202B',3)} তবু কাজ চলছে</span>`)}
`,custom(lt,sec,t,info){const p=Math.min(97,10+lt*9.5);const b=sec.querySelector('#pb5'),c=sec.querySelector('#pc5');if(b)b.style.width=p+'%';if(c)c.textContent=Math.round(p)+'%';
 [['ph5','c3'],['lp5','c2']].forEach(([id,r])=>{const e=sec.querySelector('#'+id);const o=RF(info,r);if(e)e.style.opacity=PR(lt,o,o+0.4)*0.92;});}};

/* ---------- 6: brief, messages only when needed, tasks ---------- */
const HRS6=['৯টা','১০টা','১১টা','১২টা','১টা','২টা','৩টা','৪টা'];
SCN[6]={html:`
${A('up',0,'left:40px;top:20px',phone(440,860,`<div class="abs" style="inset:0;background:#F1F5F9"></div>
 <div class="abs" style="left:0;top:0;width:100%;height:118px;background:#0F172A;display:flex;align-items:flex-end;gap:14px;padding:0 24px 16px;color:#fff;font-size:34px;font-weight:800">${MK(50)}সকালের ব্রিফ</div>
 <div class="abs" style="left:20px;right:20px;top:150px;display:flex;flex-direction:column;gap:14px">
  ${[['mail','#0891B2','বসের ইমেইলে উত্তর লাগবে'],['calendar','#EA580C','১টার মিটিং দুটো একসাথে'],['doc','#7C3AED','রিপোর্ট জমা আজ ৫টায়']].map((r,i)=>`<div class="a" data-fx="up" data-in="c0+${(0.3+i*0.35).toFixed(2)}" style="position:relative;left:0;top:0;display:flex;align-items:center;gap:14px;padding:18px;border-radius:22px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.08);color:#111827;font-size:28px;font-weight:800"><div style="width:44px;height:44px;border-radius:50%;background:${r[1]};color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;flex:none">${bn(i+1)}</div><span style="flex:1;line-height:1.25">${r[2]}</span>${I(r[0],36,r[1],2.4)}</div>`).join('')}
 </div>`),'data-dist="60"')}
${A('right','c2','left:520px;top:20px',CARD('width:520px;height:330px',`
 <div style="position:absolute;left:28px;top:22px;font-size:34px;font-weight:800">সারাদিনের মেসেজ</div>
 <div style="position:absolute;left:28px;right:28px;top:120px;display:flex;justify-content:space-between;align-items:flex-end">${HRS6.map((h,i)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;${i==4?`background:${CY};box-shadow:0 0 24px ${CY}`:'background:#334155'}">${i==4?I('bell',26,'#06202B',2.6):''}</div><div style="font-size:20px;font-weight:700;color:#94A3B8">${h}</div></div>`).join('')}</div>
 <div class="a" data-fx="pop" data-in="c3" style="left:28px;top:240px;right:28px;text-align:center;font-size:30px;font-weight:800;color:${CY}">শুধু যখন আপনাকে লাগবে</div>`),'data-dist="80"')}
${A('right','c4','left:520px;top:380px',CARD('width:520px;height:500px',`
 <div style="position:absolute;left:28px;top:22px;font-size:34px;font-weight:800">টাস্ক লিস্ট</div>
 <div style="position:absolute;left:22px;right:22px;top:90px;display:flex;flex-direction:column;gap:12px">
  ${[['check','#22C55E','ইমেইলের খসড়া','হয়ে গেছে'],['gear',AM,'মিটিং মেলানো','চলছে'],['bell',OR,'রিপোর্ট দেখুন','আপনার অপেক্ষায়']].map((r,i)=>`<div class="a" data-fx="up" data-in="c4+${(0.2+i*0.3).toFixed(2)}" style="position:relative;left:0;top:0;display:flex;align-items:center;gap:14px;padding:16px;border-radius:20px;background:rgba(255,255,255,.07)">${I(r[0],40,r[1],2.4)}<div style="flex:1"><div style="font-size:30px;font-weight:800">${r[2]}</div><div style="font-size:24px;font-weight:700;color:${r[1]}">${r[3]}</div></div></div>`).join('')}
 </div>`),'data-dist="80"')}
`};

/* ---------- 7: what it can do ---------- */
SCN[7]={html:`
${PILL('c0',I('star',44,'#111827',2.4)+' কী কাজে লাগবে?','linear-gradient(135deg,#FACC15,#F59E0B)','#111827',0,'',44)}
${A('left','c1','left:40px;top:110px',CARD('width:1000px;height:220px',`<div style="position:absolute;left:30px;top:35px;width:150px;height:150px;border-radius:50%;background:rgba(34,211,238,.14);border:3px solid ${CY};display:flex;align-items:center;justify-content:center">${I('mail',80,CY,2)}</div><div style="position:absolute;left:210px;top:30px;font-size:42px;font-weight:800">ইমেইলের উত্তরের খসড়া</div><div class="a" data-fx="wipe" data-d="1.2" data-in="c1+0.4" style="left:210px;top:110px;width:740px;padding:14px 20px;border-radius:16px;background:#fff;color:#334155;font-size:28px;font-weight:700">জি, রিপোর্টটা আজ বিকেল ৫টার মধ্যে পাঠাচ্ছি...</div>`,'rgba(34,211,238,.45)'),'data-dist="120"')}
${A('left','c2','left:40px;top:360px',CARD('width:1000px;height:220px',`<div style="position:absolute;left:30px;top:35px;width:150px;height:150px;border-radius:50%;background:rgba(251,146,60,.14);border:3px solid ${OR};display:flex;align-items:center;justify-content:center">${I('calendar',80,OR,2)}</div><div style="position:absolute;left:210px;top:30px;font-size:42px;font-weight:800">মিটিংয়ের সময় মেলানো</div>
 <div style="position:absolute;left:210px;top:112px;width:740px;height:76px">
  <div style="position:absolute;left:0;top:0;width:330px;height:70px;border-radius:14px;background:#FB923C;color:#111827;font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center">মিটিং ক: ১টা</div>
  <div id="mt7" style="position:absolute;left:150px;top:0;width:330px;height:70px;border-radius:14px;background:#F87171;color:#111827;font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px #0B1222">মিটিং খ: ১টা</div>
  <div class="a" data-fx="pop" data-in="c2+1.6" style="left:690px;top:6px">${CHK(58)}</div></div>`,'rgba(251,146,60,.45)'),'data-dist="120"')}
${A('left','c3','left:40px;top:610px',CARD('width:1000px;height:220px',`<div style="position:absolute;left:30px;top:35px;width:150px;height:150px;border-radius:50%;background:rgba(167,139,250,.14);border:3px solid ${VI};display:flex;align-items:center;justify-content:center">${I('slides',80,VI,2)}</div><div style="position:absolute;left:210px;top:30px;font-size:42px;font-weight:800">মিটিং নোট থেকে রিপোর্ট বা স্লাইড</div>
 <div style="position:absolute;left:210px;top:112px;display:flex;align-items:center;gap:20px">
  <div style="width:150px;height:76px;border-radius:12px;background:#FEF9C3;color:#713F12;font-size:22px;font-weight:700;padding:8px;box-sizing:border-box;line-height:1.2">নোট: বাজেট, টার্গেট...</div>${I('arrowright',50,VI,3)}
  <div class="a" data-fx="pop" data-in="c3+0.8" style="position:relative;width:150px;height:76px;border-radius:12px;background:#fff;padding:8px;box-sizing:border-box"><div style="height:10px;width:70%;background:#7C3AED;border-radius:5px"></div><div style="display:flex;align-items:flex-end;gap:6px;height:40px;margin-top:8px">${[18,30,24,38].map(h=>`<i style="display:block;width:22px;height:${h}px;background:#A78BFA;border-radius:3px"></i>`).join('')}</div></div>
  <div class="a" data-fx="pop" data-in="c3+1.0" style="position:relative;width:150px;height:76px;border-radius:12px;background:#fff;padding:8px;box-sizing:border-box">${[80,95,60].map(w=>`<div style="height:9px;width:${w}%;background:#CBD5E1;border-radius:5px;margin:5px 0"></div>`).join('')}</div></div>`,'rgba(167,139,250,.45)'),'data-dist="120"')}
${PILL('c4',I('eye',44,'#06202B',2.4)+' আপনি শুধু দেখে নেবেন','linear-gradient(135deg,#22D3EE,#0EA5E9)','#06202B',860,'',40)}
`,custom(lt,sec,t,info){const a=RF(info,'c2')+0.6;mvId(sec,'mt7',`translateX(${LP(lt,a,a+0.9,0,210)}px)`);}};

/* ---------- 8: control ---------- */
SCN[8]={html:`
${PILL('c0',I('shield',46,'#fff',2.4)+' নিয়ন্ত্রণ আপনার হাতে','linear-gradient(135deg,#22C55E,#16A34A)','#fff',0,'',44)}
${A('up','c1','left:40px;top:110px',phone(420,760,`<div class="abs" style="inset:0;background:#0F172A"></div>
 <div class="abs" style="left:24px;top:70px;display:flex;align-items:center;gap:12px;font-family:INTER,sans-serif;font-size:28px;font-weight:800;color:#fff">${MK(54)}Duet</div><div class="abs" style="left:24px;right:24px;top:150px">${BUB('বসকে রিপোর্টের ইমেইলটা রেডি করেছি।','l','#fff',28)}</div>
 <div class="abs" style="left:24px;top:330px;width:324px;padding:26px;border-radius:26px;background:#fff;color:#111827;text-align:center;box-shadow:0 14px 36px rgba(0,0,0,.4)">
  <div style="font-size:34px;font-weight:800;margin-bottom:20px">ইমেইলটা পাঠাব?</div>
  <div style="display:flex;gap:14px;justify-content:center"><div class="btn" style="position:relative;padding:14px 22px;background:#16A34A;color:#fff;font-size:28px">হ্যাঁ, পাঠাও</div><div class="btn" style="padding:14px 22px;background:#E2E8F0;color:#334155;font-size:28px">না</div></div></div>
 ${A('pop','c2+0.4','left:120px;top:470px',I('tap',90,'#fff',2.2))}`),'data-dist="60"')}
${A('right','c3','left:500px;top:130px',CARD('width:540px;height:300px',`<div style="position:absolute;left:30px;top:26px;font-size:36px;font-weight:800">পাসওয়ার্ড</div>
 <div style="position:absolute;left:30px;right:30px;top:96px;height:80px;border-radius:18px;background:#0B1222;border:3px solid #334155;display:flex;align-items:center;padding:0 22px;font-family:INTER,sans-serif;font-size:44px;letter-spacing:8px;color:#94A3B8">••••••••</div>
 <div class="a" data-fx="pop" data-in="c3+0.3" style="left:30px;top:200px;display:flex;align-items:center;gap:14px;font-size:32px;font-weight:800;color:${GR}">${I('eyeoff',44,GR,2.4)} Duet দেখে না</div>`,'rgba(74,222,128,.5)'),'data-dist="80"')}
${A('right','c4','left:500px;top:470px',CARD('width:540px;height:380px',`<div style="position:absolute;left:30px;top:30px;display:flex;align-items:center;gap:16px;font-size:36px;font-weight:800">${I('bank',56,AM,2.2)} টাকা সরানো</div>
 <div style="position:absolute;left:30px;top:120px;display:flex;align-items:center;gap:16px"><div style="padding:14px 20px;border-radius:16px;background:rgba(255,255,255,.08);font-size:28px;font-weight:700">অ্যাকাউন্ট ১</div>${I('arrowright',44,'#94A3B8',3)}<div style="padding:14px 20px;border-radius:16px;background:rgba(255,255,255,.08);font-size:28px;font-weight:700">অ্যাকাউন্ট ২</div></div>
 <div class="a" data-fx="pop" data-in="c5" style="left:30px;top:230px;right:30px;height:110px;border-radius:22px;background:rgba(239,68,68,.16);border:3px solid rgba(239,68,68,.7);display:flex;align-items:center;justify-content:center;gap:16px;font-size:34px;font-weight:800;color:#FCA5A5">${LOCK(46,false,'#EF4444')} বললেও করে না</div>`,'rgba(250,204,21,.45)'),'data-dist="80"')}
`};

/* ---------- 9: limitations ---------- */
SCN[9]={html:`
${PILL('c0',I('alert',46,'#111827',2.4)+' কিছু সীমাবদ্ধতা','linear-gradient(135deg,#FACC15,#F59E0B)','#111827',0,'',44)}
${A('up','c1','left:40px;top:110px',CARD('width:1000px;height:330px',`<div style="position:absolute;left:30px;top:26px;display:flex;align-items:center;gap:16px;font-size:38px;font-weight:800">${I('clock',50,AM,2.2)} কয়েক ঘণ্টা পর পর দেখে</div>
 <div style="position:absolute;left:40px;right:40px;top:150px;height:8px;border-radius:4px;background:#334155"></div>
 ${[0,1,2].map(i=>`<div style="position:absolute;left:${40+i*440}px;top:126px;display:flex;flex-direction:column;align-items:center;gap:8px;transform:translateX(-50%)"><div style="width:56px;height:56px;border-radius:50%;background:${CY};display:flex;align-items:center;justify-content:center">${I('eye',32,'#06202B',2.6)}</div><div style="font-size:24px;font-weight:700;color:#94A3B8;white-space:nowrap">চেক</div></div>`).join('')}
 <div class="a" data-fx="pop" data-in="c2" style="left:300px;top:118px"><div style="width:72px;height:72px;border-radius:50%;background:#EF4444;display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(239,68,68,.8)">${I('mail',40,'#fff',2.4)}</div></div>
 <div class="a" data-fx="pop" data-in="c2+0.3" style="left:220px;top:230px;width:420px;text-align:center;font-size:30px;font-weight:800;color:#FCA5A5">জরুরি ইমেইল এল মাঝখানে</div>
 <svg class="abs" style="left:0;top:0" width="1000" height="330"><path class="a" data-fx="draw" data-in="c3" data-d=".7" d="M372 150 Q 430 90 480 150" fill="none" stroke="${AM}" stroke-width="5" stroke-dasharray="10 8"/></svg>
 <div class="a" data-fx="pop" data-in="c3+0.4" style="left:600px;top:230px;width:380px;text-align:center;font-size:30px;font-weight:800;color:${AM}">চোখে পড়বে পরের চেকে</div>`,'rgba(250,204,21,.45)'),'data-dist="60"')}
${A('left','c4','left:40px;top:470px',CARD('width:480px;height:400px',`<div style="position:absolute;left:0;top:40px;width:100%;text-align:center"><div style="display:inline-flex;width:150px;height:150px;border-radius:50%;background:rgba(248,113,113,.14);border:3px solid ${RD};align-items:center;justify-content:center;font-size:100px;font-weight:800;color:${RD}">?</div></div><div style="position:absolute;left:20px;right:20px;top:230px;text-align:center;font-size:38px;font-weight:800;line-height:1.3">কখনো ভুলও<br>বুঝতে পারে</div>`,'rgba(248,113,113,.45)'),'data-dist="80"')}
${A('right','c5','left:560px;top:470px',CARD('width:480px;height:400px',`<div style="position:absolute;left:28px;top:30px;font-size:36px;font-weight:800">একই লিমিট</div>
 <div style="position:absolute;left:28px;right:28px;top:110px;height:70px;border-radius:20px;background:#1E293B;overflow:hidden;display:flex">
  <div style="width:42%;background:#64748B;display:flex;align-items:center;justify-content:center;font-family:INTER,sans-serif;font-size:24px;font-weight:800">Claude</div>
  <div style="width:24%;background:#475569;display:flex;align-items:center;justify-content:center;font-family:INTER,sans-serif;font-size:22px;font-weight:800">Code</div>
  <div class="a" data-fx="wipe" data-in="c6" data-d=".8" style="position:relative;width:24%;background:${CY};color:#06202B;display:flex;align-items:center;justify-content:center;font-family:INTER,sans-serif;font-size:22px;font-weight:800">Duet</div></div>
 <div style="position:absolute;left:28px;right:28px;top:210px;text-align:center;font-size:30px;font-weight:700;color:#CBD5E1;line-height:1.35">Duet-এর কাজও আপনার<br>একই লিমিট থেকে কাটে</div>`,'rgba(34,211,238,.45)'),'data-dist="80"')}
`};

/* ---------- 10: who can get it ---------- */
SCN[10]={html:`
${PILL('c0',I('users',46,'#fff',2.4)+' কারা পাবেন?','linear-gradient(135deg,#A78BFA,#7C3AED)','#fff',0,'',44)}
${[['ফ্রি',false,'#64748B',0],['প্রো',true,GR,1],['ম্যাক্স / টিম',true,GR,2]].map(p=>A('pop','c1+'+(p[3]*0.35).toFixed(2),`left:${40+p[3]*340}px;top:110px;width:320px;height:230px;border-radius:30px;background:${p[1]?'rgba(74,222,128,.10)':'rgba(255,255,255,.04)'};border:3px solid ${p[1]?'rgba(74,222,128,.6)':'#334155'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:${p[1]?1:.6}`,`<div style="font-size:46px;font-weight:800;${p[1]?'':'color:#94A3B8'}">${p[0]}</div>${CHK(62,p[1])}`)).join('')}
${A('pop','c2','left:0;top:370px;width:1080px;text-align:center',`<span class="pill" style="font-size:38px;background:rgba(74,222,128,.16);color:#86EFAC;border:2px solid rgba(74,222,128,.6)">বাড়তি খরচ নেই</span>`)}
${A('up','c3','left:190px;top:470px;width:700px;height:150px;border-radius:30px;background:rgba(255,255,255,.06);border:3px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;gap:26px',`${FLAGBD(140)}<div style="font-size:46px;font-weight:800">বাংলাদেশ থেকেও</div>${CHK(60)}`)}
${[['phone','অ্যান্ড্রয়েড অ্যাপ',GR],['phone','আইফোন অ্যাপ','#E2E8F0'],['globe','ব্রাউজার',CY]].map((r,i)=>A('up','c4+'+(i*0.3).toFixed(2),`left:${40+i*340}px;top:660px;width:320px;height:210px;border-radius:30px;background:rgba(255,255,255,.05);border:3px solid ${r[2]}77;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px`,`${I(r[0],76,r[2],2)}<div style="font-size:32px;font-weight:800">${r[1]}</div>`)).join('')}
`};

/* ---------- 11: outro ---------- */
SCN[11]={html:`
${A('pop','c0','left:0;top:30px;width:1080px;text-align:center;font-size:54px;font-weight:800;line-height:1.3',`আপনার রোজকার কোন কাজটা<br><span style="display:inline-block;vertical-align:middle;margin-right:12px">${MK(66)}</span><span class="c">Duet</span> কে দিতে চান?`,'data-out="s2" data-od=".3"')}
${[['mail','ইমেইল',CY],['calendar','মিটিং',OR],['doc','রিপোর্ট',VI]].map((r,i)=>A('pop','c1+'+(i*0.2).toFixed(1),`left:${90+i*320}px;top:240px;width:260px;height:150px;border-radius:30px;background:${r[2]}1f;border:3px solid ${r[2]};display:flex;align-items:center;justify-content:center;gap:14px;font-size:38px;font-weight:800`,`${I(r[0],50,r[2],2.2)}${r[1]}`,'data-out="s2" data-od=".3"')).join('')}
${PILL('c2',I('chat',50,'#06202B',2.4)+' কমেন্টে লিখুন','linear-gradient(135deg,#22D3EE,#0EA5E9)','#06202B',440,'data-out="s2" data-od=".3"',46)}
${A('pop','s2','left:0;top:20px;width:1080px;display:flex;flex-direction:column;align-items:center;gap:18px',`${badge(190)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:106px;letter-spacing:-2px;line-height:1"><span class="r">Byte</span><span class="c">Kazi</span></div><div style="font-size:48px;color:#CBD5E1;font-weight:700">এক কামড়ে টেক</div>`)}
${[['heart','লাইক','#FF3B3B',0],['send','শেয়ার','#F97316',1],['play','সাবস্ক্রাইব','#EF4444',2]].map(b=>A('pop','s2+'+(0.4+b[3]*0.25).toFixed(2),`left:${50+b[3]*335}px;top:560px;width:310px`,`<div class="btn" style="width:310px;height:120px;border-radius:60px;background:${b[2]};color:#fff;font-size:${b[3]==2?40:50}px;gap:12px;box-shadow:0 14px 40px ${b[2]}77">${I(b[0],50,'#fff',2.6)}${b[1]}</div>`,b[3]==2?'data-loop="pulse" data-amp="3"':'')).join('')}
`};
