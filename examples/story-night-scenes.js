/* ===== Comic night-ride story ===== */
Object.assign(ICON,{
home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
fuel:'<path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><line x1="3" y1="22" x2="15" y2="22"/><rect x="6" y="6" width="6" height="5"/><path d="M15 12h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0V9l-3-3"/>',
x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
unlock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
walk:'<circle cx="13" cy="4" r="2"/><path d="M12 22l1-6-3-3 1-5 4 3 3 1"/><path d="M9 21l2-5"/>'
});
const SIL='#070A16',RIM='rgba(150,175,255,.6)',WARM='#FDE68A',ORG='#FB923C',GRN2='#4ADE80',SKY='#7DD3FC';

/* wheel group (rotated in custom) */
const WHEEL=(cx,cy)=>`<g transform="translate(${cx},${cy})"><g class="wh"><circle r="58" fill="none" stroke="#04060E" stroke-width="16"/><circle r="50" fill="none" stroke="#6B7FB8" stroke-width="3"/>${[0,30,60,90,120,150].map(a=>`<line x1="-50" y1="0" x2="50" y2="0" stroke="#6B7FB8" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="#6B7FB8"/></g></g>`;
const BIKE=(opt={})=>{const R=opt.riders!==false;return `<div style="position:relative;width:480px;height:300px">
${opt.beam?`<div class="abs" style="left:350px;top:-10px;width:${opt.beam}px;height:260px;clip-path:polygon(0 47%,100% 0,100% 100%,0 53%);background:linear-gradient(90deg,rgba(255,232,150,.6),rgba(255,232,150,0))"></div>`:''}
<svg width="480" height="300" viewBox="0 0 480 300" style="position:absolute;left:0;top:0;overflow:visible">
 ${WHEEL(95,235)}${WHEEL(385,235)}
 <g fill="${SIL}" stroke="${RIM}" stroke-width="3" stroke-linejoin="round">
  <path d="M100 235 L205 205" stroke="${SIL}" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="M385 235 L330 110" stroke="${SIL}" stroke-width="12" stroke-linecap="round" fill="none"/>
  <rect x="190" y="170" width="100" height="62" rx="14"/>
  <path d="M110 148 Q155 126 218 142 L210 168 L120 172 Z"/>
  <path d="M218 132 Q258 104 306 128 L300 166 L218 166 Z"/>
  <path d="M205 232 L102 244 L100 255 L212 246 Z"/>
  <path d="M326 104 L292 96" stroke="${SIL}" stroke-width="9" stroke-linecap="round" fill="none"/>
 </g>
 <circle cx="95" cy="158" r="7" fill="${opt.dim?'#7f1d1d':'#EF4444'}"/>
 <circle cx="344" cy="116" r="16" fill="${opt.dim?'#6B6A58':WARM}" stroke="${SIL}" stroke-width="3"/>
 ${R?`<g class="rd" fill="${SIL}" stroke="${RIM}" stroke-width="3" stroke-linejoin="round">
  <path d="M135 150 Q138 92 176 80 L196 94 Q178 118 182 148 Z"/><circle cx="178" cy="56" r="22"/><path d="M186 98 L222 108" stroke="${SIL}" stroke-width="12" stroke-linecap="round" fill="none"/>
  <path d="M224 140 Q232 78 268 68 L288 84 Q268 108 270 140 Z"/><circle cx="272" cy="46" r="23"/><path d="M270 92 L304 100" stroke="${SIL}" stroke-width="12" stroke-linecap="round" fill="none"/></g>`:''}
</svg></div>`;};
const ROAD=(id,top=585,h=215)=>`<div class="abs" style="left:0;top:${top}px;width:1080px;height:${h}px;background:linear-gradient(180deg,#171E3C,#06080F);border-top:4px solid #2C386E"></div><div id="${id}" class="abs" style="left:0;top:${top+h*0.45}px;width:2600px;height:12px">${Array.from({length:32},(_,i)=>`<i style="position:absolute;left:${i*90}px;top:0;width:48px;height:10px;border-radius:5px;background:#CBD5E1;opacity:.7"></i>`).join('')}</div>`;
const TREES=(top=470,h=125)=>`<svg class="abs" style="left:0;top:${top}px" width="1080" height="${h}" viewBox="0 0 1080 ${h}"><path d="M0 ${h} L0 70 Q120 30 260 66 T540 60 T820 64 T1080 56 L1080 ${h}Z" fill="#0B1229"/>${[40,150,230,340,470,560,690,790,900,1010].map((x,i)=>`<g fill="#060A18" transform="translate(${x},${i%2?20:8})"><polygon points="0,${h-25} 22,${h-95} 44,${h-25}"/><polygon points="6,${h-60} 22,${h-110} 38,${h-60}"/></g>`).join('')}</svg>`;
const MOON=(l,t,s=120)=>`<div class="abs" style="left:${l}px;top:${t}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFFBEB,#FDE68A 60%,#E9C46A);box-shadow:0 0 90px rgba(253,230,138,.55)"></div>`;
const FOG=(id,top,op=.16)=>`<div id="${id}" class="abs" style="left:-200px;top:${top}px;width:1500px;height:170px;opacity:${op};filter:blur(28px);background:radial-gradient(ellipse at 20% 50%,#DCE7FF,transparent 55%),radial-gradient(ellipse at 70% 50%,#DCE7FF,transparent 50%)"></div>`;
const GAUGE=(id,s=1,needle=-78)=>`<div style="position:relative;width:260px;height:170px;transform:scale(${s});transform-origin:0 0"><svg width="260" height="170" viewBox="0 0 260 170" style="overflow:visible"><path d="M30 140 A100 100 0 0 1 230 140" fill="none" stroke="#1E293B" stroke-width="26" stroke-linecap="round"/><path d="M30 140 A100 100 0 0 1 80 54" fill="none" stroke="#EF4444" stroke-width="26" stroke-linecap="round"/><path d="M180 54 A100 100 0 0 1 230 140" fill="none" stroke="#22C55E" stroke-width="26" stroke-linecap="round"/><g id="${id}" transform="rotate(${needle} 130 140)"><line x1="130" y1="140" x2="130" y2="52" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/></g><circle cx="130" cy="140" r="13" fill="#F8FAFC"/><text x="30" y="168" font-family="INTER" font-weight="800" font-size="30" fill="#F87171" text-anchor="middle">E</text><text x="230" y="168" font-family="INTER" font-weight="800" font-size="30" fill="#4ADE80" text-anchor="middle">F</text></svg></div>`;
const BUBL=(inner,st,tail='left')=>`<div style="position:relative;${st};padding:18px 26px;border-radius:34px;background:#fff;color:#111827;box-shadow:0 14px 40px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center"><div style="position:absolute;${tail}:44px;bottom:-16px;width:30px;height:30px;background:#fff;transform:rotate(45deg);border-radius:4px"></div>${inner}</div>`;
const STEP=(ic,col,lab)=>`<div style="width:222px;height:250px;border-radius:30px;background:rgba(255,255,255,.07);border:3px solid ${col};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;box-shadow:0 0 36px ${col}33">${I(ic,100,col,2)}<div style="font-size:34px;font-weight:800;color:#F1F5F9;white-space:nowrap">${lab}</div></div>`;
const wheels=(sec,lt,sp)=>sec.querySelectorAll('.wh').forEach(w=>w.setAttribute('transform','rotate('+(lt*sp)+')'));
const road=(sec,id,lt,sp)=>{const e=sec.querySelector('#'+id);if(e)e.style.transform='translateX('+(-((lt*sp)%90))+'px)';};
const fogm=(sec,id,lt,sp,ph=0)=>{const e=sec.querySelector('#'+id);if(e)e.style.transform='translateX('+(Math.sin(lt*sp+ph)*120)+'px)';};

SCN[0]={html:''};

/* ---- 1: night ride, forgot about fuel ---- */
SCN[1]={html:`
${MOON(80,20,130)}${TREES()}${ROAD('rd1')}
${A('left',0.3,'left:0;top:0;width:1080px',`<div id="sg1" class="abs" style="left:700px;top:300px;width:300px;text-align:center"><div style="padding:16px 22px;border-radius:14px;background:#14532D;border:5px solid #E2E8F0;color:#fff;font-size:56px;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.5)">শেরপুর</div><div style="margin:0 auto;width:12px;height:170px;background:#94A3B8"></div></div>`,'data-dist="0"')}
${A('up',0.2,'left:300px;top:322px',`<div id="bk1">${BIKE({beam:620})}</div>`,'data-dist="40" data-loop="float" data-amp="3"')}
${A('pop','c1+0.1','left:700px;top:80px',`<div style="position:relative;display:flex;flex-direction:column;align-items:center">${GAUGE('gn1',1,-78)}<div style="margin-top:6px;padding:8px 24px;border-radius:30px;background:rgba(239,68,68,.2);border:3px solid #EF4444;color:#FCA5A5;font-family:INTER;font-weight:800;font-size:34px">E</div></div>`,'data-loop="pulse" data-amp="2"')}
${QM('c1+0.5','left:530px;top:40px;font-size:150px')}
`,custom(lt,sec,t,info){wheels(sec,lt,520);road(sec,'rd1',lt,300);const s=sec.querySelector('#sg1');if(s)s.style.transform='translateX('+(-lt*330)+'px)';}};

/* ---- 2: the bike + year ---- */
SCN[2]={html:`
${MOON(800,10,100)}${TREES()}${ROAD('rd2')}
${A('pop',0.1,'left:230px;top:300px',`<div style="transform:scale(1.2);transform-origin:0 0">${BIKE({riders:false})}</div>`,'data-loop="float" data-amp="2"')}
${A('down',0.2,'left:0;top:40px;width:1080px;text-align:center',`<span style="display:inline-block;padding:18px 46px;border-radius:26px;background:linear-gradient(135deg,#DC2626,#991B1B);border:4px solid #FCA5A5;font-family:INTER;font-weight:800;font-size:68px;letter-spacing:-1px;color:#fff;box-shadow:0 18px 50px rgba(220,38,38,.35)">Hero Honda</span>`)}
${A('down',0.5,'left:0;top:155px;width:1080px;text-align:center',`<span style="display:inline-block;padding:8px 30px;border-radius:20px;background:rgba(255,255,255,.1);font-family:INTER;font-weight:800;font-size:54px;color:${WARM};letter-spacing:6px">100 SS</span>`)}
${A('pop','c1','left:690px;top:230px;width:260px;height:250px;border-radius:28px;background:#F8FAFC;color:#111827;box-shadow:0 20px 50px rgba(0,0,0,.55);overflow:hidden;text-align:center',`<div style="height:72px;background:#DC2626;display:flex;align-items:center;justify-content:center;gap:14px">${I('calendar',40,'#fff',2.4)}</div><div style="font-family:INTER;font-weight:800;font-size:104px;letter-spacing:-3px;line-height:1.35">2001</div>`,'data-loop="wiggle" data-amp="2"')}
`,custom(lt,sec,t,info){wheels(sec,lt,40);road(sec,'rd2',lt,0);}};

/* ---- 3: route Sherpur -> home ---- */
SCN[3]={html:`
${A('pop',0.1,'left:80px;top:150px',`<div style="width:210px;text-align:center"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;background:rgba(125,211,252,.15);border:4px solid ${SKY};display:flex;align-items:center;justify-content:center">${I('pin',72,SKY,2.2)}</div><div style="margin-top:16px;font-size:44px;font-weight:800">শেরপুর</div></div>`)}
${A('pop',0.5,'left:790px;top:150px',`<div style="width:210px;text-align:center"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;background:rgba(253,230,138,.15);border:4px solid ${WARM};display:flex;align-items:center;justify-content:center">${I('home',72,WARM,2.2)}</div><div style="margin-top:16px;font-size:44px;font-weight:800">বাড়ি</div></div>`)}
<svg class="abs" style="left:0;top:0" width="1080" height="800"><path id="rt3" d="M290 215 C 400 360, 470 80, 560 220 S 700 330, 790 215" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8" stroke-dasharray="4 16" stroke-linecap="round"/><path id="rp3" d="M290 215 C 400 360, 470 80, 560 220 S 700 330, 790 215" fill="none" stroke="${ORG}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg>
${A('up',0.4,'left:0;top:0',`<div id="dot3" style="position:absolute;left:0;top:0;width:60px;height:60px;border-radius:50%;background:${ORG};box-shadow:0 0 40px ${ORG};display:flex;align-items:center;justify-content:center">${I('zap',34,'#111',2.4)}</div>`)}
${A('up',0.5,'left:240px;top:470px;width:600px;text-align:center',`<div style="display:inline-flex;align-items:center;gap:16px;padding:14px 34px;border-radius:40px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);font-size:38px;font-weight:700;color:#CBD5E1">${I('moon',44,WARM,2.2)} মাঝরাতের পথ</div>`)}
`,custom(lt,sec,t,info){const p=document.getElementById?sec.querySelector('#rp3'):null;const q=sec.querySelector('#rt3');if(!p||!q)return;const L=q.getTotalLength();const u=Math.max(0,Math.min(1,(lt-0.3)/1.9));const e=1-Math.pow(1-u,2);p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-e);const pt=q.getPointAtLength(L*e);const d=sec.querySelector('#dot3');if(d)d.style.transform='translate('+(pt.x-30)+'px,'+(pt.y-30)+'px)';}};

/* ---- 4: Badur Bazar, fuel ends ---- */
SCN[4]={html:`
${TREES()}${ROAD('rd4')}${FOG('fg4',500,.1)}
${A('down',0.1,'left:560px;top:60px;width:440px',`<div style="position:relative;text-align:center"><div style="padding:22px 20px;border-radius:18px;background:#1E3A8A;border:6px solid #E2E8F0;color:#fff;font-size:62px;font-weight:800;box-shadow:0 18px 40px rgba(0,0,0,.55)">বাদুর বাজার</div><div style="margin:0 auto;width:14px;height:200px;background:#94A3B8"></div></div>`,'data-dist="60"')}
${A('up',0.1,'left:0;top:322px',`<div id="bk4">${BIKE({beam:520})}</div>`)}
${A('pop','c0+1.4','left:70px;top:90px',`<div style="position:relative;display:flex;flex-direction:column;align-items:center">${GAUGE('gn4',1,-78)}<div style="margin-top:8px;display:flex;align-items:center;gap:12px;padding:10px 26px;border-radius:30px;background:rgba(239,68,68,.22);border:3px solid #EF4444;color:#FCA5A5;font-size:38px;font-weight:800">${I('fuel',44,'#F87171',2.2)}<span style="font-family:INTER">0</span></div></div>`,'data-loop="pulse" data-amp="2"')}
${A('pop','c1','left:360px;top:70px;width:200px;text-align:center',`<div style="width:170px;height:170px;margin:0 auto;border-radius:50%;background:rgba(253,230,138,.12);border:4px solid ${WARM};display:flex;align-items:center;justify-content:center"><div style="position:relative;width:110px;height:110px">${I('compass',110,WARM,2)}</div></div><div style="margin-top:10px;font-family:INTER;font-weight:800;font-size:42px;color:${WARM}">← W</div>`,'data-loop="float" data-amp="4" data-out="c2" data-od=".2"')}
${QM('c2','left:380px;top:50px;font-size:210px')}
`,custom(lt,sec,t,info){const stop=RF(info,'c0')+1.5;const u=PR(lt,0,stop);const x=LP(lt,0,stop,-460,250);const bob=lt<stop?Math.sin(lt*18)*5:Math.sin(lt*40)*1.5;mvId(sec,'bk4','translateX('+x+'px) translateY('+bob+'px)');const sp=lt<stop?420*(1-ez(PR(lt,stop-0.8,stop))):0;wheels(sec,lt,sp*1.1);road(sec,'rd4',Math.min(lt,stop)*0.9,260);fogm(sec,'fg4',lt,.6);const n=sec.querySelector('#gn4');if(n)n.setAttribute('transform','rotate('+(-78+(lt<stop?(1-PR(lt,0,stop))*30:0)+(lt>=stop?Math.sin(lt*30)*2:0))+' 130 140)');}};

/* ---- 5: stopped at roadside ---- */
SCN[5]={html:`
${TREES()}${ROAD('rd5')}${FOG('fg5',470,.12)}
${A('up',0.1,'left:300px;top:322px',`<div id="bk5">${BIKE({beam:300,dim:true})}</div>`,'data-loop="float" data-amp="1"')}
${A('pop',0.1,'left:60px;top:70px',`<div style="width:210px;height:210px;border-radius:50%;background:rgba(239,68,68,.14);border:5px solid #EF4444;display:flex;align-items:center;justify-content:center">${I('fuel',120,'#F87171',2)}</div>`,'data-loop="wiggle" data-amp="4"')}
${A('pop',0.45,'left:96px;top:215px',`<div style="width:140px;height:140px;position:relative">${I('x',140,'#EF4444',3.4)}</div>`)}
${A('pop','c1',`left:360px;top:80px`,BUBL(`<div style="display:flex;align-items:center;gap:12px">${I('fuel',70,'#DC2626',2.2)}<span style="font-size:72px;font-weight:800;color:#DC2626">!</span></div>`,'width:250px','left'),'data-loop="float" data-amp="4"')}
${A('pop','c2','left:640px;top:60px',BUBL(`<span style="font-size:110px;font-weight:800;color:#2563EB;line-height:1">?</span>`,'width:200px;height:150px','left'),'data-loop="wiggle" data-amp="4"')}
`,custom(lt,sec,t,info){wheels(sec,lt,0);road(sec,'rd5',0,0);fogm(sec,'fg5',lt,.5);}};

/* ---- 6: 3 AM fog and cold ---- */
SCN[6]={html:`
${TREES()}${ROAD('rd6')}${FOG('fg6a',380,.28)}${FOG('fg6b',520,.24)}
${A('zoom',0.1,'left:80px;top:40px',`<div style="position:relative;width:300px;height:300px;border-radius:50%;background:#F8FAFC;border:14px solid #CBD5E1;box-shadow:0 20px 50px rgba(0,0,0,.5)">${Array.from({length:12},(_,k)=>`<i style="position:absolute;left:50%;top:50%;width:6px;height:${k%3==0?22:12}px;margin-left:-3px;background:#334155;transform:rotate(${k*30}deg) translateY(-122px);transform-origin:50% 0;border-radius:3px"></i>`).join('')}<div style="position:absolute;left:50%;top:50%;width:10px;height:80px;margin-left:-5px;background:#111827;border-radius:5px;transform-origin:50% 0;transform:rotate(180deg)"></div><div id="mh6" style="position:absolute;left:50%;top:50%;width:14px;height:62px;margin-left:-7px;background:#DC2626;border-radius:6px;transform-origin:50% 0;transform:rotate(90deg)"></div><div style="position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#111827"></div></div>`)}
${A('pop',0.7,'left:400px;top:70px;width:560px',`<div style="display:flex;gap:26px;align-items:center;justify-content:center"><div style="width:150px;height:150px;border-radius:50%;background:rgba(125,211,252,.15);border:4px solid ${SKY};display:flex;align-items:center;justify-content:center;font-size:90px">❄</div><div style="font-family:INTER;font-weight:800;font-size:96px;color:${SKY};letter-spacing:-2px">3:00</div></div>`)}
${A('up',0.2,'left:360px;top:340px',`<div style="position:relative">${BIKE({beam:0,dim:true})}</div>`,'data-loop="wiggle" data-amp="0.6"')}
`,custom(lt,sec,t,info){road(sec,'rd6',0,0);fogm(sec,'fg6a',lt,.7);fogm(sec,'fg6b',lt,.5,2);wheels(sec,0,0);const h=sec.querySelector('#mh6');if(h)h.style.transform='rotate('+(90+Math.sin(lt*0.5)*3)+'deg)';sec.querySelectorAll('.rd').forEach(r=>r.setAttribute('transform','translate('+(Math.sin(lt*38)*1.4)+',0)'));}};

/* ---- 7: abba's instructions ---- */
SCN[7]={html:`
${TREES()}${ROAD('rd7')}${FOG('fg7',500,.1)}
${A('down','c0','left:51px;top:20px',STEP('walk',SKY,'নামো'),'data-dist="50"')}
${A('down','c2','left:301px;top:20px',STEP('unlock',WARM,'খোলো'),'data-dist="50"')}
${A('down','c4','left:551px;top:20px',STEP('plug',ORG,'লাগাও'),'data-dist="50"')}
${A('down','c6','left:801px;top:20px',STEP('zap',GRN2,'Start'),'data-dist="50"')}
${[['c1',51],['c3',301],['c5',551]].map(a=>A('pop',a[0],`left:${a[1]+160}px;top:-8px`,CHK(66))).join('')}
${A('pop','c6+0.9','left:880px;top:-8px',CHK(66))}
${A('up',0.2,'left:300px;top:322px',`<div id="bk7">${BIKE({beam:0,dim:true,riders:false})}</div>`)}
${A('on','c0','left:0;top:0;width:0;height:0',`<div id="rid7" class="abs" style="left:560px;top:330px;width:0"></div>`)}
${A('pop','c0+0.2','left:170px;top:360px',`<div style="width:170px;height:300px;position:relative"><svg width="170" height="300" viewBox="0 0 170 300"><g fill="${SIL}" stroke="${RIM}" stroke-width="3" stroke-linejoin="round"><circle cx="85" cy="48" r="30"/><path d="M45 100 Q85 78 125 100 L132 210 L100 210 L96 270 L74 270 L70 210 L38 210 Z"/></g></svg></div>`,'data-loop="float" data-amp="3"')}
${A('pop','c6','left:700px;top:430px;width:300px;height:200px',`<div id="smk7" style="position:absolute;inset:0"></div>`)}
`,custom(lt,sec,t,info){road(sec,'rd7',0,0);fogm(sec,'fg7',lt,.5);const s=RF(info,'c6');const on=lt>s+0.6;wheels(sec,on?lt:0,on?300:0);mvId(sec,'bk7','translateX('+(on?Math.sin(lt*60)*2:0)+'px)');const sm=sec.querySelector('#smk7');if(sm){if(!sm._i){sm._i=[0,1,2,3,4].map(i=>{const d=document.createElement('i');d.style.cssText='position:absolute;left:0;top:90px;width:50px;height:50px;border-radius:50%;background:rgba(220,230,255,.5);filter:blur(8px)';sm.appendChild(d);return d;});}sm._i.forEach((d,i)=>{if(!on){d.style.opacity=0;return;}const u=((lt-s-0.6)*0.9+i*0.2)%1;d.style.opacity=(1-u)*.7;d.style.transform='translate('+(-u*120-20)+'px,'+(-u*70)+'px) scale('+(0.6+u*1.8)+')';});}}};

/* ---- 8: engine starts, rides home ---- */
SCN[8]={html:`
${TREES()}${ROAD('rd8')}
${A('pop',0.0,'left:260px;top:140px',`<div id="hs8" style="position:relative;width:520px;height:420px"><svg width="520" height="420" viewBox="0 0 520 420" style="overflow:visible"><g fill="#0B1229" stroke="${RIM}" stroke-width="3" stroke-linejoin="round"><rect x="90" y="190" width="340" height="190"/><polygon points="60,196 260,70 460,196"/></g><rect x="130" y="240" width="110" height="100" rx="8" fill="${WARM}"/><rect x="300" y="270" width="80" height="110" rx="6" fill="#05070F"/><path d="M185 240 V340 M130 290 H240" stroke="#B45309" stroke-width="6"/></svg><div class="abs" style="left:-40px;top:200px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(253,230,138,.4),transparent 60%)"></div></div>`,'data-d=".5"')}
${A('pop',0.3,'left:760px;top:80px',`<div style="position:relative;display:flex;flex-direction:column;align-items:center">${GAUGE('gn8',0.9,-78)}<div style="margin-top:-4px;padding:6px 22px;border-radius:26px;background:rgba(239,68,68,.22);border:3px solid #EF4444;color:#FCA5A5;font-family:INTER;font-weight:800;font-size:32px">E</div></div>`)}
${A('up',0.0,'left:0;top:332px',`<div id="bk8">${BIKE({beam:560})}</div>`)}
<div id="sp8" class="abs" style="left:0;top:0;width:1080px;height:800px"></div>
`,custom(lt,sec,t,info){const u=PR(lt,0,2.4);const x=LP(lt,0,2.4,-520,300);mvId(sec,'bk8','translateX('+x+'px) translateY('+Math.sin(lt*22)*3+'px)');const sp=380*(1-ez(PR(lt,1.6,2.5)))+30;wheels(sec,lt,sp*1.4);road(sec,'rd8',Math.min(lt,2.4),520*(1-ez(PR(lt,1.2,2.5)))+40);const hs=sec.querySelector('#hs8');if(hs)hs.style.opacity=PR(lt,0,0.6);
 const el=sec.querySelector('#sp8');if(el){if(!el._l){el._l=Array.from({length:8},(_,i)=>{const d=document.createElement('i');d.style.cssText='position:absolute;height:5px;border-radius:3px;background:rgba(255,255,255,.55)';d.style.top=(380+i*26)+'px';el.appendChild(d);return d;});}el._l.forEach((d,i)=>{const run=lt<2.5;const k=((lt*1.7+i*0.37)%1);d.style.opacity=run?(1-PR(lt,1.6,2.5))*.7:0;d.style.width=(120+i*14)+'px';d.style.left=(1080-k*1400+i*40)+'px';});}}};

/* ---- 9: one week without fuel ---- */
SCN[9]={html:`
<div class="abs" style="left:60px;top:60px;width:960px;display:flex;gap:12px;justify-content:space-between">${['শনি','রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র'].map((d,i)=>`<div id="dy${i}" style="width:124px;height:150px;border-radius:24px;background:rgba(255,255,255,.07);border:3px solid rgba(255,255,255,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"><div style="font-size:30px;font-weight:800;color:#CBD5E1">${d}</div><div class="ck" style="opacity:0">${CHK(44)}</div></div>`).join('')}</div>
${A('pop',0.3,'left:80px;top:340px',`<div style="position:relative;display:flex;align-items:center;gap:26px"><div style="width:260px;height:170px;position:relative">${GAUGE('gn9',1,-78)}</div><div style="display:flex;flex-direction:column;gap:8px"><div style="padding:8px 24px;border-radius:26px;background:rgba(239,68,68,.22);border:3px solid #EF4444;color:#FCA5A5;display:flex;align-items:center;gap:12px;font-size:40px;font-weight:800">${I('fuel',48,'#F87171',2.2)}<span style="font-family:INTER">0</span></div><div style="font-size:34px;font-weight:700;color:#CBD5E1">তবু চলছে...</div></div></div>`,'data-loop="pulse" data-amp="1.5"')}
${A('up',0.3,'left:500px;top:300px',`<div style="transform:scale(.9);transform-origin:0 0"><div id="bk9">${BIKE({beam:500})}</div></div>`)}
${ROAD('rd9',620,180)}
`,custom(lt,sec,t,info){road(sec,'rd9',lt,360);wheels(sec,lt,480);for(let i=0;i<7;i++){const d=sec.querySelector('#dy'+i);if(!d)continue;const on=lt>0.15+i*0.3;d.style.borderColor=on?'#22C55E':'rgba(255,255,255,.2)';d.style.background=on?'rgba(34,197,94,.16)':'rgba(255,255,255,.07)';d.querySelector('.ck').style.opacity=on?1:0;}mvId(sec,'bk9','translateY('+Math.sin(lt*20)*3+'px)');}};

/* ---- 10: abba and the punchline ---- */
SCN[10]={html:`
<div class="abs" style="left:0;top:0;width:1080px;height:800px;overflow:hidden"><div id="spot10" class="abs" style="left:640px;top:-60px;width:380px;height:700px;clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);background:linear-gradient(180deg,rgba(253,230,138,.45),rgba(253,230,138,0));opacity:0"></div></div>
${A('pop',0.1,'left:100px;top:230px',`<div style="width:220px;height:400px;transform:scale(1.3);transform-origin:0 0"><svg width="220" height="400" viewBox="0 0 220 400"><g fill="${SIL}" stroke="${RIM}" stroke-width="3" stroke-linejoin="round"><circle cx="110" cy="70" r="46"/><path d="M62 52 Q110 8 158 52 L158 60 Q110 34 62 60 Z" fill="#E2E8F0" stroke="#fff"/><path d="M50 140 Q110 108 170 140 L184 330 L142 330 L136 390 L84 390 L78 330 L36 330 Z"/></g></svg></div>`,'data-loop="float" data-amp="3"')}
${A('pop','c0',`left:330px;top:100px`,BUBL(`<div style="display:flex;align-items:center;gap:12px"><span style="font-size:70px">😮</span><span style="font-size:56px;font-weight:800;color:#111827">...</span></div>`,'width:250px','left'),'data-loop="float" data-amp="4"')}
${A('pop','c1','left:590px;top:70px',BUBL(`<div style="display:flex;align-items:center;gap:14px">${I('fuel',74,'#16A34A',2.2)}<span style="font-size:80px;font-weight:800;color:#16A34A">✓</span></div>`,'width:300px','left'),'data-loop="float" data-amp="4"')}
${A('pop','c2','left:720px;top:190px',`<div style="position:relative;width:260px;height:420px;transform:scale(1.25);transform-origin:0 0"><svg width="260" height="420" viewBox="0 0 260 420"><g fill="${SIL}" stroke="${WARM}" stroke-width="4" stroke-linejoin="round"><circle cx="130" cy="82" r="46"/><path d="M70 160 Q130 124 190 160 L204 400 L56 400 Z"/></g></svg><div class="abs" style="left:100px;top:40px;font-size:90px;font-weight:800;color:${WARM};text-shadow:0 0 30px ${WARM}">!</div></div>`,'data-loop="float" data-amp="3"')}
`,custom(lt,sec,t,info){const s=sec.querySelector('#spot10');if(s)s.style.opacity=PR(lt,RF(info,'c2'),RF(info,'c2')+0.6);}};

/* ---- 11: abba in the spotlight, bulb glows (song) ---- */
SCN[11]={html:`
<div class="abs" style="left:0;top:0;width:1080px;height:800px;overflow:hidden"><div class="abs" style="left:90px;top:-80px;width:520px;height:860px;clip-path:polygon(36% 0,64% 0,100% 100%,0 100%);background:linear-gradient(180deg,rgba(253,230,138,.5),rgba(253,230,138,.05))"></div></div>
<div id="halo11" class="abs" style="left:-10px;top:150px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(253,230,138,.35),transparent 62%)"></div>
${A('pop',0.2,'left:130px;top:70px',`<div style="width:380px;height:700px"><svg width="380" height="700" viewBox="0 0 220 405" style="overflow:visible"><g fill="${SIL}" stroke="${WARM}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M50 140 Q110 108 170 140 L184 330 L142 330 L136 390 L84 390 L78 330 L36 330 Z"/><circle cx="110" cy="70" r="46"/><path d="M62 52 Q110 8 158 52 L158 60 Q110 34 62 60 Z" fill="#E2E8F0" stroke="#fff"/><path d="M160 150 L232 92" stroke="${SIL}" stroke-width="24" fill="none"/><path d="M160 150 L232 92" stroke="${WARM}" stroke-width="3.5" fill="none" opacity=".0"/><circle cx="238" cy="86" r="15"/></g></svg></div>`,'data-loop="float" data-amp="3"')}
${A('pop',0.9,'left:520px;top:20px',`<div id="bulb11" style="transform:scale(.75);transform-origin:0 0"><svg width="320" height="440" viewBox="0 0 320 440" style="overflow:visible"><g stroke="#FFF7D6" stroke-width="5"><path d="M160 14 V-20 M60 54 L30 28 M260 54 L290 28 M24 150 H-8 M296 150 H328" opacity=".85"/></g><path d="M160 30 C 70 30 40 110 62 168 C 80 214 112 232 112 272 H208 C 208 232 240 214 258 168 C 280 110 250 30 160 30Z" fill="#FDE68A" stroke="#FFF7D6" stroke-width="6"/><path d="M130 190 L148 140 L160 190 L172 140 L190 190" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="112" y="272" width="96" height="30" rx="8" fill="#94A3B8"/><rect x="118" y="302" width="84" height="26" rx="8" fill="#64748B"/><rect x="128" y="328" width="64" height="22" rx="8" fill="#475569"/></svg></div>`,'data-loop="pulse" data-amp="1.2"')}
<div class="abs" style="left:480px;top:20px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(253,230,138,.4),transparent 62%)"></div>
${A('pop',1.4,'left:90px;top:690px;width:460px;text-align:center',`<span style="display:inline-block;padding:10px 40px;border-radius:34px;background:linear-gradient(135deg,#FDE68A,#F59E0B);color:#422006;font-size:54px;font-weight:800;box-shadow:0 14px 40px rgba(245,158,11,.4)">কামেল পীর</span>`)}
${A('pop',1.2,'left:720px;top:500px',`<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:230px;height:150px;position:relative">${GAUGE('gn11',0.88,-78)}</div><div style="display:flex;align-items:center;gap:12px;padding:10px 26px;border-radius:30px;background:rgba(239,68,68,.22);border:3px solid #EF4444;color:#FCA5A5;font-size:40px;font-weight:800">${I('fuel',48,'#F87171',2.2)}<span style="font-family:INTER">0</span></div></div>`)}
${A('up',1.6,'left:520px;top:420px;width:200px',`<span style="display:inline-flex;gap:22px">${['music','music'].map(m=>`<span class="nt11" style="display:inline-block">${I(m,60,WARM,2.2)}</span>`).join('')}</span>`)}
`,custom(lt,sec,t,info){sec.querySelectorAll('.nt11').forEach((n,i)=>{n.style.transform='translateY('+(Math.sin(lt*3+i*1.4)*14)+'px) rotate('+(Math.sin(lt*2+i)*10)+'deg)';});const h=sec.querySelector('#halo11');if(h)h.style.opacity=.75+.25*Math.sin(lt*2.2);}};
