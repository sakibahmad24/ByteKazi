/* ===== E2EE story helpers ===== */
Object.assign(ICON,{
cloud:'<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
spark:'<path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/><rect x="10" y="15" width="4" height="6"/>',
laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M1 20h22"/>',
mega:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8a5 5 0 0 1 0 8"/><path d="M18 5a9 9 0 0 1 0 14"/>',
shot:'<path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
});
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const RF=(info,v)=>{if(typeof v==='number')return v;const m=/^([secf])(\d+)([+-][\d.]+)?$/.exec(v);if(!m)return parseFloat(v);const k=+m[2],o=m[3]?parseFloat(m[3]):0;const b=m[1]=='s'?info.sents[k].start:m[1]=='e'?info.sents[k].end:m[1]=='c'?info.caps[k].t0:info.caps[k].t1;return b+o;};
const ez=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const PR=(lt,t0,t1)=>Math.min(1,Math.max(0,(lt-t0)/Math.max(.01,t1-t0)));
const LP=(lt,t0,t1,a,b)=>a+(b-a)*ez(PR(lt,t0,t1));
const MCOL='#22D3EE',ACOL='#FB923C',GOLD='#FACC15',RED='#F87171',VIO='#A78BFA';
const faceBeard=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 120 120" style="display:block"><circle cx="60" cy="60" r="58" fill="#7C2D12"/><circle cx="60" cy="66" r="33" fill="#D9A27A"/><path d="M27 62 Q24 26 60 24 Q96 26 93 62 Q84 42 60 44 Q36 42 27 62Z" fill="#1C1917"/><path d="M30 72 Q34 104 60 104 Q86 104 90 72 Q84 92 60 92 Q36 92 30 72Z" fill="#1C1917"/><circle cx="48" cy="68" r="4.3" fill="#111"/><circle cx="72" cy="68" r="4.3" fill="#111"/><path d="M50 82 Q60 88 70 82" stroke="#F5E6DA" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const MF=s=>face('#EAB98F','#111827','#155E75',s);
const AF=s=>faceBeard(s);
const AV=(fc,col,name,size=96)=>`<div style="display:flex;align-items:center;gap:16px"><div style="width:${size}px;height:${size}px;border-radius:50%;border:5px solid ${col};overflow:hidden;box-shadow:0 0 28px ${col}88;background:${col}">${fc(size-10)}</div><span class="pill" style="font-size:40px;padding:8px 24px;background:${col};color:#0B1222">${name}</span></div>`;
const LOCK=(s,open,col=GOLD,id='')=>`<svg width="${s}" height="${s*1.2}" viewBox="0 0 100 120" style="display:block;overflow:visible"><g ${id?`id="${id}"`:''} style="transform-box:view-box;transform-origin:72px 54px;transform:${open?'translateY(-14px) rotate(30deg)':'none'}"><path d="M28 56 V34 a22 22 0 0 1 44 0 V56" fill="none" stroke="#CBD5E1" stroke-width="11" stroke-linecap="round"/></g><rect x="8" y="50" width="84" height="64" rx="14" fill="${col}"/><rect x="8" y="50" width="84" height="16" rx="8" fill="#fff" opacity=".22"/><circle cx="50" cy="78" r="9" fill="#0B1222"/><rect x="46" y="80" width="8" height="18" rx="3" fill="#0B1222"/></svg>`;
const KEY=(s,c=GOLD)=>`<svg width="${s}" height="${s*0.42}" viewBox="0 0 120 50" style="display:block;overflow:visible"><circle cx="22" cy="25" r="16" fill="none" stroke="${c}" stroke-width="9"/><rect x="37" y="20" width="80" height="10" rx="4" fill="${c}"/><rect x="92" y="28" width="9" height="14" rx="2" fill="${c}"/><rect x="106" y="28" width="9" height="19" rx="2" fill="${c}"/></svg>`;
const BOX=(s,lidId='')=>`<svg width="${s}" height="${s*0.9}" viewBox="0 0 200 180" style="display:block;overflow:visible"><rect x="12" y="62" width="176" height="114" rx="12" fill="#B7793F"/><rect x="12" y="62" width="176" height="20" fill="#9A6532"/><rect x="92" y="62" width="16" height="114" fill="#E9C48A" opacity=".85"/><g ${lidId?`id="${lidId}"`:''} style="transform-box:view-box;transform-origin:4px 66px"><rect x="4" y="40" width="192" height="30" rx="8" fill="#D69E5C"/><rect x="92" y="40" width="16" height="30" fill="#F3D9A8"/></g></svg>`;
const SERVER=(w=120)=>`<svg width="${w}" height="${w*1.1}" viewBox="0 0 100 110" style="display:block"><rect x="6" y="4" width="88" height="30" rx="8" fill="#7C3AED"/><rect x="6" y="40" width="88" height="30" rx="8" fill="#8B5CF6"/><rect x="6" y="76" width="88" height="30" rx="8" fill="#A78BFA"/>${[19,55,91].map(y=>`<circle cx="78" cy="${y}" r="5" fill="#ECFCCB"/><rect x="18" y="${y-3}" width="40" height="6" rx="3" fill="#EDE9FE" opacity=".7"/>`).join('')}</svg>`;
const POSTMAN=(s=220)=>`<svg width="${s}" height="${s*1.45}" viewBox="0 0 220 320" style="display:block;overflow:visible"><rect x="70" y="250" width="28" height="64" rx="12" fill="#1E293B"/><rect x="122" y="250" width="28" height="64" rx="12" fill="#1E293B"/><rect x="56" y="140" width="108" height="124" rx="34" fill="#A16207"/><path d="M60 150 L150 250" stroke="#78350F" stroke-width="12"/><rect x="132" y="214" width="56" height="50" rx="10" fill="#78350F"/><circle cx="110" cy="96" r="46" fill="#D9A27A"/><path d="M60 82 Q62 38 110 38 Q158 38 160 82Z" fill="#854D0E"/><rect x="52" y="76" width="132" height="14" rx="7" fill="#713F12"/><circle cx="96" cy="100" r="5" fill="#111"/><circle cx="124" cy="100" r="5" fill="#111"/><path d="M98 118 Q110 126 122 118" stroke="#7C2D12" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const LAPTOP=(w,inner,col='#334155')=>`<div style="position:relative;width:${w}px"><div style="position:relative;height:${w*0.62}px;border-radius:22px;background:#0B1020;border:12px solid ${col};overflow:hidden">${inner}</div><div style="height:${w*0.06}px;margin:0 -${w*0.06}px;border-radius:0 0 28px 28px;background:${col}"></div></div>`;
const BUB=(txt,side,bg,fs=28)=>`<div style="max-width:84%;margin:${side=='r'?'0 0 0 auto':'0 auto 0 0'};padding:14px 20px;border-radius:22px;${side=='r'?'border-bottom-right-radius:6px':'border-bottom-left-radius:6px'};background:${bg};color:#0B1222;font-size:${fs}px;font-weight:700;line-height:1.3;box-shadow:0 4px 12px rgba(0,0,0,.15)">${txt}</div>`;
const CHAT=(title,fc,inner)=>`<div class="abs" style="inset:0;background:#E7E2DA"></div><div class="abs" style="left:0;top:0;width:100%;height:118px;background:#1F2C34;display:flex;align-items:flex-end;gap:14px;padding:0 20px 14px"><div style="width:58px;height:58px;border-radius:50%;overflow:hidden">${fc(58)}</div><div style="color:#fff;font-size:32px;font-weight:800;padding-bottom:6px">${title}</div></div><div class="abs" style="left:18px;right:18px;top:150px">${inner}</div>`;
const PILL=(t,txt,bg,col,top,x='',fs=46)=>A('pop',t,`left:0;top:${top}px;width:1080px;text-align:center`,`<span class="pill" style="font-size:${fs}px;background:${bg};color:${col};box-shadow:0 14px 40px rgba(0,0,0,.35)">${txt}</span>`,x);
const QM=(t,st,x='')=>A('pop',t,st+';font-size:200px;font-weight:800;color:#FACC15;line-height:1;text-shadow:0 10px 40px rgba(0,0,0,.6)','?','data-loop="wiggle" data-amp="6" '+x);
const CHK=(s,ok=true)=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:${ok?'#22C55E':'#EF4444'};display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px ${ok?'rgba(34,197,94,.6)':'rgba(239,68,68,.6)'}">${I(ok?'check':'x',s*0.62,'#fff',3.4)}</div>`;
const SCR=s=>{const ch='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnpqrstuvwxyz0123456789#@%&!?$*';let r='',x=s;for(let i=0;i<14;i++){x=(x*9301+49297)%233280;r+=ch[x%ch.length];}return r;};
const mvId=(sec,id,tf)=>{const e=sec.querySelector('#'+id);if(e)e.style.transform=tf;};

/* ---------- COVER ---------- */
SCN[0]={html:`
<div class="abs" style="inset:0;background:linear-gradient(180deg,#0E1630 0%,#0A1124 50%,#070B16 100%)"></div>
<div class="abs" style="left:-460px;top:330px;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.18),transparent 62%)"></div>
<div class="abs" style="right:-500px;top:900px;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.24),transparent 62%)"></div>
${A('pop',0.05,'left:470px;top:290px',LOCK(140,false),'data-d=".5"')}
${A('pop',0.1,'left:0;top:480px;width:1080px;text-align:center;font-size:112px;font-weight:800;line-height:1.2;white-space:nowrap','হোয়াটসঅ্যাপ কি<br><span class="c">মেসেজ পড়ে?</span>','data-d=".5"')}
${A('pop',0.4,'left:0;top:790px;width:1080px;text-align:center',`<span class="pill" style="background:linear-gradient(135deg,#FF3B3B,#FF6B6B);color:#fff;font-size:50px;padding:18px 40px;box-shadow:0 14px 40px rgba(255,59,59,.45)">এন্ড টু এন্ড এনক্রিপশন, সহজ ভাষায়</span>`)}
${A('up',0.8,'left:0;top:935px;width:1080px;display:flex;justify-content:center;align-items:center;gap:18px;font-size:44px;font-weight:700;color:#CBD5E1',`পুরো ভিডিও দেখুন ${I('arrowdown',50,'#CBD5E1',3)}`,'data-loop="float" data-amp="6"')}
${A('up',0.0,'left:0;top:1050px;width:1080px;display:flex;justify-content:center;align-items:center;gap:22px',`${badge(100)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:78px;letter-spacing:-2px"><span class="r">Byte</span><span class="c">Kazi</span></div>`,'data-d=".4" data-dist="30"')}
`};

/* ---------- 1: hook ---------- */
SCN[1]={html:`
${A('down','c4-0.4',`left:400px;top:0;width:280px;height:180px;border-radius:30px;background:linear-gradient(135deg,#2E1065,#1E1B4B);border:3px solid ${VIO};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 0 50px rgba(167,139,250,.35)`,`${SERVER(84)}<div style="font-size:32px;font-weight:800;color:#DDD6FE">মেটার সার্ভার</div>`)}
${A('left',0,'left:30px;top:180px',AV(MF,MCOL,'মাজেদ',86),'data-dist="50"')}
${A('right',0.15,'left:670px;top:180px',AV(AF,ACOL,'আশরাফ',86),'data-dist="50"')}
${A('up',0.1,'left:30px;top:290px',phone(380,620,CHAT('আশরাফ',AF,`${A('pop','c0+0.6','position:relative;left:0;top:0',BUB('কাল সারপ্রাইজ পার্টি! কাউকে বলিস না।','r','#B9F5C8',34),'data-tf=""')}`)),'data-dist="60"')}
${A('up',0.25,'left:670px;top:290px',phone(380,620,CHAT('মাজেদ',MF,`${A('pop','f4','position:relative;left:0;top:0',BUB('কাল সারপ্রাইজ পার্টি! কাউকে বলিস না।','l','#fff',34),'data-tf=""')}`)),'data-dist="60"')}
<svg class="abs" style="left:0;top:0" width="1080" height="960"><line class="a" data-fx="draw" data-in="c2" data-d=".6" data-out="c4" x1="420" y1="580" x2="660" y2="580" stroke="${RED}" stroke-width="7" stroke-dasharray="16 12"/><polyline class="a" data-fx="draw" data-in="c4" data-d=".7" points="220,290 540,190 860,290" fill="none" stroke="${VIO}" stroke-width="7" stroke-dasharray="16 12"/></svg>
${A('pop','c3','left:495px;top:535px',CHK(90,false),'data-out="c4"')}
<div class="abs" style="left:0;top:0;width:0;height:0"><div id="cap1" class="a" data-fx="on" data-in="c4" data-out="f4+0.1" data-od=".15" style="left:0;top:0;width:86px;height:86px;border-radius:50%;background:${MCOL};display:flex;align-items:center;justify-content:center;box-shadow:0 0 34px ${MCOL}">${I('chat',50,'#0B1222',2.6)}</div></div>
${A('pop','c5','left:610px;top:16px;width:110px;height:110px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 40px rgba(255,255,255,.5)',I('eye',72,'#111827',2.4),'data-loop="pulse" data-amp="4"')}
${QM('c6','left:478px;top:390px')}
`,custom(lt,sec,t,info){const e=sec.querySelector('#cap1');if(!e)return;const a=RF(info,'c4'),b=RF(info,'f4');const p=ez(PR(lt,a,b));let x,y;if(p<.5){const q=p*2;x=220+(540-220)*q;y=290+(190-290)*q;}else{const q=(p-.5)*2;x=540+(860-540)*q;y=190+(290-190)*q;}e.style.transform=`translate(${x-43}px,${y-43}px) ${e.style.transform.replace(/translate\([^)]*\)/g,'')}`;}};

/* ---------- 2: the answer is a lock ---------- */
SCN[2]={html:`
<div class="abs a" data-fx="fade" data-in="0.1" style="left:290px;top:0;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.32),transparent 65%)"></div>
${A('pop',0.15,'left:415px;top:60px',LOCK(250,false),'data-d=".6" data-loop="float" data-amp="6"')}
${PILL('c0+0.4','উত্তর: একটা <span style="color:#FACC15">তালা</span>','rgba(15,23,42,.9)','#fff',400,'',52)}
${[['cloud','#7DD3FC',150],['laptop','#FCA5A5',430],['spark','#C4B5FD',710]].map((c,i)=>A('up','c1+'+(0.2+i*0.25).toFixed(2),`left:${c[2]}px;top:560px;width:220px;height:220px;border-radius:36px;background:rgba(255,255,255,.05);border:3px dashed ${c[1]}88;display:flex;align-items:center;justify-content:center`,`<div style="opacity:.75">${I(c[0],110,c[1],1.8)}</div><div style="position:absolute;right:16px;top:6px;font-size:76px;font-weight:800;color:#FACC15">?</div>`,'data-loop="wiggle" data-amp="2" data-ph="'+i+'"')).join('')}
${PILL('c2',I('help',48,'#FCA5A5',2.4)+' তালার পরও কোথায় ফাঁস?','rgba(239,68,68,.16)','#FCA5A5',830,'',44)}
`};

/* ---------- 3: open padlocks, one key ---------- */
const SL3=[[650,250],[840,250],[650,400],[840,400],[650,550],[840,550]];
SCN[3]={html:`
${A('left',0,'left:100px;top:0',AV(AF,ACOL,'আশরাফ',86),'data-dist="50"')}
${A('up',0.1,'left:100px;top:110px',phone(380,680,`<div class="abs" style="inset:0;background:linear-gradient(180deg,#1E293B,#0F172A)"></div><div class="abs" style="left:0;top:80px;width:100%;text-align:center;color:#CBD5E1;font-size:30px;font-weight:800">আশরাফের ফোন</div>`),'data-dist="60"')}
${A('fade','c0+0.1','left:570px;top:130px;width:450px;height:560px;border-radius:34px;background:rgba(167,139,250,.08);border:3px solid rgba(167,139,250,.5)',`<div style="position:absolute;left:0;top:22px;width:100%;text-align:center;font-size:34px;font-weight:800;color:#DDD6FE">সবার জন্য খোলা তালা</div>`)}
${SL3.map((s,i)=>`<div class="a" data-fx="fade" data-d=".2" data-in="c0+${(0.3+i*0.28).toFixed(2)}" style="left:${s[0]}px;top:${s[1]}px"><div id="pl3_${i}">${LOCK(100,true,ACOL)}</div></div>`).join('')}
${A('up','c1+0.3','left:600px;top:710px;width:400px;text-align:center;font-size:32px;font-weight:700;color:#CBD5E1','যে কেউ নিতে পারে')}
<div class="abs a" data-fx="fade" data-in="c2" style="left:170px;top:320px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.45),transparent 65%)"></div>
${A('pop','c2+0.1','left:200px;top:400px',KEY(180),'data-loop="pulse" data-amp="3"')}
${A('pop','c3','left:150px;top:520px;width:280px;text-align:center',`<span class="pill" style="font-size:30px;padding:8px 20px;background:${GOLD};color:#111827">চাবি শুধু এখানে</span>`)}
<svg class="abs" style="left:0;top:0" width="1080" height="960"><rect class="a" data-fx="draw" data-in="c4" data-d=".8" x="86" y="96" width="408" height="708" rx="70" fill="none" stroke="${GOLD}" stroke-width="7" stroke-dasharray="20 14"/><line class="a" data-fx="draw" data-in="c4+0.3" data-d=".4" x1="390" y1="445" x2="545" y2="445" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></svg>
${A('pop','c4+0.6','left:510px;top:400px',CHK(90,false))}
${PILL('c4+0.4',I('lock',44,'#111827',2.6)+' চাবি ফোন থেকে বের হয় না','linear-gradient(135deg,#FACC15,#F59E0B)','#111827',840,'',42)}
`,custom(lt,sec,t,info){SL3.forEach((s,i)=>{const a=RF(info,'c0')+0.3+i*0.28;const p=ez(PR(lt,a,a+0.7));const dx=(290-50-s[0])*(1-p),dy=(450-60-s[1])*(1-p);mvId(sec,'pl3_'+i,`translate(${dx}px,${dy}px) scale(${0.4+0.6*p})`);});}};

/* ---------- 4: box + Ashraf's padlock ---------- */
SCN[4]={html:`
${A('left',0,'left:40px;top:0',AV(MF,MCOL,'মাজেদ',80),'data-dist="50"')}
${A('up',0,'left:40px;top:100px',phone(330,580,CHAT('আশরাফ',AF,BUB('কাল সারপ্রাইজ পার্টি! কাউকে বলিস না।','r','#B9F5C8',32))),'data-dist="60"')}
<div class="abs" style="left:0;top:0;width:0;height:0"><div id="note4" class="a" data-fx="on" data-in="c0+0.4" style="left:0;top:0;width:220px;padding:16px 18px;border-radius:16px;background:#fff;color:#111827;font-size:24px;font-weight:700;line-height:1.3;box-shadow:0 10px 30px rgba(0,0,0,.4)">কাল সারপ্রাইজ পার্টি! কাউকে বলিস না।</div></div>
${A('pop','c0+0.2','left:540px;top:170px',BOX(360,'lid4'))}
<div class="abs a" data-fx="fade" data-in="c2" style="left:0;top:0;width:0;height:0"><div id="lk4" style="position:absolute;left:660px;top:250px">${LOCK(120,true,ACOL,'sh4')}</div></div>
${A('pop','c2+0.3','left:790px;top:120px',`<span class="pill" style="font-size:30px;padding:8px 20px;background:${ACOL};color:#0B1222">আশরাফের তালা</span>`)}
${A('up','c3','left:110px;top:720px;width:860px;height:200px;border-radius:36px;background:rgba(250,204,21,.1);border:3px solid rgba(250,204,21,.6);display:flex;align-items:center;justify-content:center;gap:30px',`<div style="font-size:48px;font-weight:800">খোলার চাবি</div>${KEY(150)}<div style="font-size:64px;font-weight:800;color:${GOLD}">মাত্র ১টা</div>`)}
${A('pop','c4','left:840px;top:640px',`<div style="width:120px;height:120px;border-radius:50%;border:5px solid ${ACOL};overflow:hidden;box-shadow:0 0 30px ${ACOL}">${AF(110)}</div>`)}
`,custom(lt,sec,t,info){
 const n=sec.querySelector('#note4');if(n){const a=RF(info,'c0')+0.4,b=RF(info,'f1');const p=ez(PR(lt,a,b));const x=110+(610-110)*p,y=300+(250-300)*p;n.style.transform=`translate(${x}px,${y}px) scale(${1-0.45*p})`;n.style.opacity=lt<a?0:(p>=1?0:1);}
 const lid=sec.querySelector('#lid4');if(lid){const a=RF(info,'f1')-0.1;lid.style.transform=`rotate(${-70*(1-ez(PR(lt,a,a+0.5)))}deg)`;}
 const c2=RF(info,'c2');const dy=LP(lt,c2,c2+0.8,-240,0);mvId(sec,'lk4',`translateY(${dy}px)`);
 const sh=sec.querySelector('#sh4');if(sh){const q=ez(PR(lt,c2+0.9,c2+1.3));sh.style.transform=`translateY(${-14*(1-q)}px) rotate(${30*(1-q)}deg)`;}
}};

/* ---------- 5: postman can't open ---------- */
SCN[5]={html:`
<div class="abs" style="left:0;top:0;width:1080px;height:860px">
${A('fade',0,'left:0;top:610px;width:1080px;height:90px;background:#1E293B;border-top:4px solid #334155;border-bottom:4px solid #334155','<div style="position:absolute;left:0;top:41px;width:100%;height:0;border-top:5px dashed rgba(250,204,21,.5)"></div>','data-out="c4" data-od=".3"')}
${A('pop',0.1,`left:20px;top:470px;width:120px;height:120px;border-radius:50%;border:5px solid ${MCOL};overflow:hidden`,MF(110),'data-out="c4" data-od=".3"')}
${A('pop',0.2,`left:940px;top:470px;width:120px;height:120px;border-radius:50%;border:5px solid ${ACOL};overflow:hidden`,AF(110),'data-out="c4" data-od=".3"')}
<div class="abs a" data-fx="fade" data-in="0" data-out="c4" data-od=".3" style="left:0;top:0;width:0;height:0"><div id="pm5" style="position:absolute;left:0;top:0">
 <div style="position:absolute;left:-10px;top:-80px;white-space:nowrap"><span class="pill" style="font-size:30px;padding:6px 18px;background:${VIO};color:#1E1B4B">মেটার সার্ভার</span></div>
 ${POSTMAN(250)}
 <div id="bx5" style="position:absolute;left:150px;top:150px">${BOX(210)}<div style="position:absolute;left:64px;top:70px">${LOCK(80,false,ACOL)}</div></div>
</div></div>
${A('pop','c2','left:560px;top:150px',CHK(100,false),'data-out="c4" data-od=".3"')}
${A('pop','c2+0.2','left:680px;top:165px;font-size:42px;font-weight:800;color:#FCA5A5','খুলতে পারে না','data-out="c4" data-od=".3"')}
${A('pop','c3','left:80px;top:110px;width:440px;height:200px;border-radius:30px;background:#0B1222;border:3px solid #475569;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px',`<div style="font-size:28px;color:#94A3B8;font-weight:700">ভেতরে যা আছে:</div><div id="scr5" style="font-family:INTER,monospace;font-size:46px;font-weight:800;color:#4ADE80;letter-spacing:2px">x8#Qz!@k9</div>`,'data-out="c4" data-od=".3"')}
</div>
${A('pop','c4','left:0;top:20px;width:1080px;text-align:center;font-size:40px;font-weight:700;color:#CBD5E1','একেই বলে')}
${A('pop','c5','left:0;top:80px;width:1080px;text-align:center;font-size:76px;font-weight:800;line-height:1.15','<span class="c">এন্ড</span> টু <span style="color:#FB923C">এন্ড</span> এনক্রিপশন')}
${A('up','c4+0.2',`left:60px;top:300px;width:220px;height:380px;border-radius:40px;background:#0B1020;border:8px solid ${MCOL};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px`,`<div style="width:110px;height:110px;border-radius:50%;overflow:hidden">${MF(110)}</div>${LOCK(60,false)}<div style="font-size:30px;font-weight:800;color:${MCOL}">তালা দেয়</div>`)}
${A('up','c4+0.3',`left:800px;top:300px;width:220px;height:380px;border-radius:40px;background:#0B1020;border:8px solid ${ACOL};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px`,`<div style="width:110px;height:110px;border-radius:50%;overflow:hidden">${AF(110)}</div>${KEY(110)}<div style="font-size:30px;font-weight:800;color:${ACOL}">খোলে</div>`)}
${A('fade','c4+0.4','left:290px;top:486px;width:500px;height:0;border-top:7px dashed rgba(250,204,21,.7)','')}
${A('pop','c4+0.5',`left:465px;top:300px;width:150px;height:150px;border-radius:30px;background:#2E1065;border:3px solid ${VIO};display:flex;flex-direction:column;align-items:center;justify-content:center`,`${I('eyeoff',70,'#DDD6FE',2.2)}<div style="font-size:24px;font-weight:800;color:#DDD6FE">মেটা</div>`)}
<div class="abs a" data-fx="fade" data-in="c4+0.6" style="left:0;top:0;width:0;height:0"><div id="mb5" style="position:absolute;left:0;top:0">${BOX(90)}<div style="position:absolute;left:28px;top:30px">${LOCK(34,false,ACOL)}</div></div></div>
${A('up','c5+0.4','left:0;top:720px;width:1080px;text-align:center;font-size:38px;font-weight:700;color:#CBD5E1','মাঝের কেউ খুলতে পারে না, মেটাও না')}
`,custom(lt,sec,t,info){
 const a=RF(info,'c0'),b=RF(info,'c2');const x=LP(lt,a,b,130,360);const walk=lt<b?Math.abs(Math.sin(lt*7))*10:0;mvId(sec,'pm5',`translate(${x}px,${300-walk}px)`);
 const bx=sec.querySelector('#bx5');if(bx){const c2=RF(info,'c2');const sh=(lt>c2&&lt<c2+1.2)?Math.sin(lt*40)*6:0;bx.style.transform=`translateX(${sh}px) rotate(${sh*0.6}deg)`;}
 const s=sec.querySelector('#scr5');if(s)s.textContent=SCR(Math.floor(lt*10)+7).slice(0,10);
 const m=sec.querySelector('#mb5');if(m){const st=RF(info,'c4')+0.6;const u=((Math.max(0,lt-st))*0.45)%1;m.style.transform=`translate(${290+u*420}px,${440+Math.sin(u*Math.PI)*-30}px)`;}
}};

/* ---------- 6: envelope metadata ---------- */
const ROWS6=[['প্রেরক','মাজেদ',MCOL],['প্রাপক','আশরাফ',ACOL],['সময়','রাত ১০:১৫',GOLD],['কতবার','আজ ১২ বার',VIO]];
SCN[6]={html:`
${A('pop','c0','left:0;top:0;width:1080px;text-align:center;font-size:64px;font-weight:800','তাহলে সব নিরাপদ?','data-out="c2" data-od=".25"')}
${A('pop','c1','left:0;top:110px;width:1080px;text-align:center',`<span class="pill" style="font-size:58px;background:#EF4444;color:#fff">পুরোপুরি না!</span>`,'data-out="c2" data-od=".25"')}
${A('up','c2','left:120px;top:20px',`<div style="position:relative;width:840px;height:560px">
 <div style="position:absolute;left:180px;top:250px">${BOX(480)}</div>
 <div style="position:absolute;left:375px;top:400px">${LOCK(90,false,ACOL)}</div>
 <div style="position:absolute;left:60px;top:20px;width:720px;padding:22px 30px;border-radius:24px;background:#FFFBEB;color:#111827;box-shadow:0 16px 40px rgba(0,0,0,.45);transform:rotate(-2deg)">
  <div style="font-size:30px;font-weight:800;color:#92400E;margin-bottom:8px">খামের ওপরের লেবেল</div>
  ${ROWS6.map((r,i)=>`<div style="position:relative;display:flex;justify-content:space-between;font-size:36px;font-weight:800;padding:8px 14px;border-radius:12px"><div class="a" data-fx="fade" data-d=".25" data-in="c4+${(i*0.35).toFixed(2)}" style="left:0;top:0;right:0;bottom:0;border-radius:12px;background:${r[2]}55"></div><span style="position:relative;color:#475569">${r[0]}:</span><span style="position:relative">${r[1]}</span></div>`).join('')}
 </div></div>`,'data-dist="60"')}
${A('pop','c3','left:30px;top:120px',`<div style="width:160px;height:160px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 50px rgba(255,255,255,.4)">${I('eye',100,'#111827',2.2)}</div>`,'data-loop="pulse" data-amp="3"')}
${A('pop','c3+0.2','left:780px;top:470px',`<div style="width:130px;height:130px;border-radius:50%;background:#1E293B;border:4px solid #475569;display:flex;align-items:center;justify-content:center">${I('eyeoff',70,'#94A3B8',2.2)}</div>`)}
${A('pop','c3+0.3','left:760px;top:610px;width:180px;text-align:center;font-size:28px;font-weight:700;color:#94A3B8','ভেতরে: দেখা যায় না')}
${A('up','c5',`left:120px;top:760px;width:840px;height:160px;border-radius:34px;background:rgba(167,139,250,.14);border:3px solid ${VIO};display:flex;align-items:center;justify-content:center;gap:24px`,`${SERVER(90)}<div style="font-size:42px;font-weight:800;line-height:1.25">এই তথ্য <span style="color:#C4B5FD">মেটার কাছে থাকে</span></div>`)}
`};

/* ---------- 7: no-lock zones ---------- */
SCN[7]={html:`
${PILL('c0',LOCK(44,true,RED)+' এখানে তালাই নেই','rgba(239,68,68,.16)','#FCA5A5',0,'',48)}
${[['spark','#C4B5FD','মেটা এআই এর সাথে চ্যাট','',1],['store','#86EFAC','ব্যবসার কিছু অ্যাকাউন্টের সাথে চ্যাট','',2],['cloud','#7DD3FC','গুগল ড্রাইভ / আইক্লাউড ব্যাকআপ','নিজে এনক্রিপশন চালু না করলে',3]].map((r,i)=>A('left','c'+r[4],`left:60px;top:${130+i*250}px;width:960px;height:220px;border-radius:36px;background:rgba(255,255,255,.06);border:3px solid ${r[1]}77;display:flex;align-items:center;gap:30px;padding:0 40px`,
 `<div style="width:140px;height:140px;border-radius:50%;background:${r[1]}22;border:3px solid ${r[1]};display:flex;align-items:center;justify-content:center;flex:none">${I(r[0],80,r[1],2)}</div><div style="flex:1"><div style="font-size:44px;font-weight:800;line-height:1.25">${r[2]}</div>${r[3]?`<div class="a" data-fx="pop" data-in="c4" style="position:relative;display:inline-block;margin-top:10px;padding:6px 18px;border-radius:999px;background:${GOLD};color:#111827;font-size:28px;font-weight:800">${r[3]}</div>`:''}</div><div style="flex:none">${LOCK(84,true,RED)}</div>`,'data-dist="120"')).join('')}
`};

/* ---------- 8: whoever has the key ---------- */
SCN[8]={html:`
${A('pop','c0','left:90px;top:0',`<div style="position:relative;width:240px;height:250px"><div id="lkb8" style="position:absolute;left:40px;top:20px">${LOCK(160,false)}</div><div id="hm8" style="position:absolute;left:150px;top:-20px;transform-origin:20px 150px"><svg width="110" height="170" viewBox="0 0 110 170"><rect x="12" y="40" width="16" height="130" rx="6" fill="#92400E"/><rect x="0" y="0" width="110" height="50" rx="10" fill="#94A3B8"/><rect x="0" y="0" width="110" height="14" rx="7" fill="#CBD5E1"/></svg></div></div>`)}
${A('right','c0+0.4','left:380px;top:40px;width:620px',`<div style="display:flex;align-items:center;gap:18px">${CHK(80)}<div style="font-size:52px;font-weight:800">তালা ভাঙা যায় না</div></div>`,'data-dist="60"')}
${A('right','c1','left:380px;top:150px;width:660px',`<div style="display:flex;align-items:center;gap:18px">${KEY(130)}<div style="font-size:44px;font-weight:800;line-height:1.25">যার কাছে চাবি,<br><span style="color:${GOLD}">সে পড়তে পারে</span></div></div>`,'data-dist="60"')}
<div class="abs a" data-fx="fade" data-in="c3-0.2" style="left:40px;top:290px;width:1000px;height:0;border-top:3px solid rgba(255,255,255,.12)"></div>
${A('up','c3','left:90px;top:330px',phone(300,520,`<div class="abs" style="inset:0;background:#E7E2DA"></div><div class="abs" style="left:0;top:0;width:100%;height:96px;background:#1F2C34"></div><div class="abs" style="left:16px;right:16px;top:120px">${BUB('কাল সারপ্রাইজ পার্টি!','l','#fff',26)}<div style="height:12px"></div>${BUB('ঠিক আছে, আসছি','r','#B9F5C8',26)}</div><div class="abs" style="left:110px;top:330px">${KEY(80)}</div>`),'data-dist="60"')}
${A('pop','c3+0.3','left:300px;top:640px',`<svg width="170" height="170" viewBox="0 0 24 24" fill="#F4C7A1" stroke="#7C2D12" stroke-width="1"><path d="M7 22v-6l-3-4a1.6 1.6 0 0 1 2.4-2.1L8 12V4a1.5 1.5 0 0 1 3 0v6h1V3a1.5 1.5 0 0 1 3 0v7h1V4.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6z"/></svg>`)}
${A('pop','c3+0.4','left:110px;top:860px',`<span class="pill" style="font-size:30px;padding:6px 18px;background:${RED};color:#3B0A0A">খোলা ফোন, অন্যের হাতে</span>`)}
${A('up','c4','left:600px;top:360px',LAPTOP(400,`<div class="abs" style="inset:0;background:#0F172A"></div><div class="abs" style="left:0;top:16px;width:100%;text-align:center;font-size:24px;font-weight:700;color:#94A3B8">অচেনা কম্পিউটার</div><div class="abs" style="left:18px;right:18px;top:60px"><div class="a" data-fx="up" data-in="c6" style="position:relative;left:0;top:0">${BUB('কাল সারপ্রাইজ পার্টি!','l','#fff',24)}</div><div style="height:10px"></div><div class="a" data-fx="up" data-in="c6+0.3" style="position:relative;left:0;top:0">${BUB('ঠিক আছে, আসছি','r','#B9F5C8',24)}</div></div>`,'#7F1D1D'),'data-dist="60"')}
<svg class="abs" style="left:0;top:0" width="1080" height="960"><path class="a" data-fx="draw" data-in="c4+0.3" data-d=".8" d="M395 520 C 480 470, 540 470, 600 520" fill="none" stroke="${RED}" stroke-width="7" stroke-dasharray="14 10"/></svg>
${A('pop','c4+0.6','left:660px;top:300px',`<span class="pill" style="font-size:28px;padding:6px 18px;background:${RED};color:#3B0A0A">${I('laptop',30,'#3B0A0A',2.4)} লুকিয়ে লিংক করা</span>`)}
<div class="abs a" data-fx="on" data-in="c5" style="left:0;top:0;width:0;height:0"><div id="kc8" style="position:absolute;left:0;top:0">${KEY(90)}</div></div>
${A('pop','c7','left:880px;top:610px',LOCK(90,true,RED))}
${A('pop','c7+0.2','left:620px;top:780px;width:420px;text-align:center',`<span class="pill" style="font-size:36px;background:${RED};color:#fff">মেসেজ তার কাছেও খোলা</span>`)}
`,custom(lt,sec,t,info){
 const c0=RF(info,'c0'),c1=RF(info,'c1');const hm=sec.querySelector('#hm8');if(hm){const ph=lt-c0;const a=lt<c1?(-40+40*Math.abs(Math.sin(ph*3.2))):-40;hm.style.transform=`rotate(${a}deg)`;}
 const lk=sec.querySelector('#lkb8');if(lk){const ph=lt-c0;const hit=lt<c1&&Math.abs(Math.sin(ph*3.2))>0.96;lk.style.transform=hit?'translateX(4px) rotate(3deg)':'none';}
 const k=sec.querySelector('#kc8');if(k){const a=RF(info,'c5'),b=a+1.0;const p=ez(PR(lt,a,b));const x=240+(760-240)*p,y=660+(420-660)*p-Math.sin(p*Math.PI)*120;k.style.transform=`translate(${x}px,${y}px)`;k.style.opacity=p>=1?0:1;}
}};

/* ---------- 9: myths ---------- */
SCN[9]={html:`
${PILL('c0','ঝটপট দুটো শোনা কথা','linear-gradient(135deg,#A78BFA,#7C3AED)','#fff',0)}
${A('up','c1','left:60px;top:120px;width:960px;height:360px;border-radius:36px;background:rgba(255,255,255,.06);border:3px solid rgba(250,204,21,.45)',`
 <div class="abs" style="left:40px;top:40px;width:130px;height:130px;border-radius:50%;background:rgba(250,204,21,.15);border:3px solid ${GOLD};display:flex;align-items:center;justify-content:center">${I('mega',74,GOLD,2)}</div>
 <div class="abs" style="left:210px;top:44px;font-size:46px;font-weight:800;line-height:1.3">মেসেজ পড়ে<br><span style="color:${GOLD}">বিজ্ঞাপন দেখায়?</span></div>
 ${A('pop','c3','left:40px;top:220px;width:880px;height:110px;border-radius:24px;background:rgba(34,197,94,.15);border:2px solid rgba(34,197,94,.6);display:flex;align-items:center;gap:16px;padding:0 26px;font-size:38px;font-weight:800',`${CHK(62)} না, ব্যক্তিগত মেসেজ বিজ্ঞাপনে যায় না`)}`,'data-dist="60"')}
${A('up','c5','left:60px;top:520px;width:960px;height:360px;border-radius:36px;background:rgba(255,255,255,.06);border:3px solid rgba(34,211,238,.45)',`
 <div class="abs" style="left:40px;top:40px;width:130px;height:130px;border-radius:50%;background:rgba(34,211,238,.15);border:3px solid ${MCOL};display:flex;align-items:center;justify-content:center">${I('shot',74,MCOL,2)}</div>
 <div class="abs" style="left:210px;top:44px;font-size:46px;font-weight:800;line-height:1.3">এনক্রিপশন কি<br><span class="c">স্ক্রিনশট আটকায়?</span></div>
 ${A('pop','c6','left:40px;top:220px;width:880px;height:110px;border-radius:24px;background:rgba(239,68,68,.14);border:2px solid rgba(239,68,68,.6);display:flex;align-items:center;gap:16px;padding:0 26px;font-size:38px;font-weight:800',`${CHK(62,false)} না, প্রাপক স্ক্রিনশট নিতেই পারে`)}`,'data-dist="60"')}
`};

/* ---------- 10: three things to do ---------- */
const TOG=(t)=>`<div style="position:relative;width:120px;height:66px;border-radius:33px;background:#475569;flex:none"><i style="position:absolute;left:7px;top:7px;width:52px;height:52px;border-radius:50%;background:#fff;display:block"></i><div class="a" data-fx="fade" data-d=".25" data-in="${t}" style="left:0;top:0;width:120px;height:66px;border-radius:33px;background:#22C55E"><i style="position:absolute;right:7px;top:7px;width:52px;height:52px;border-radius:50%;background:#fff;display:block"></i></div></div>`;
SCN[10]={html:`
${PILL('c0','এখনই তিনটা কাজ','linear-gradient(135deg,#22C55E,#16A34A)','#fff',0)}
${[['lock','ফোনে লক দিন','#7DD3FC','c1',TOG('c1+0.6')],['cloud','ব্যাকআপে এনক্রিপশন চালু','#C4B5FD','c2',TOG('c2+0.6')],['laptop','অচেনা লিংকড ডিভাইস সরান','#FCA5A5','c3',`<div style="position:relative;flex:none"><div class="btn" style="padding:14px 24px;background:#EF4444;color:#fff;font-size:32px;gap:10px">${I('logout',36,'#fff',2.6)}সরান</div><div class="a" data-fx="pop" data-in="c4" style="right:-30px;top:30px">${I('tap',80,'#fff',2.2)}</div></div>`]].map((r,i)=>A('left',r[3],`left:50px;top:${130+i*250}px;width:980px;height:220px;border-radius:36px;background:rgba(255,255,255,.06);border:3px solid ${r[2]}77;display:flex;align-items:center;gap:28px;padding:0 36px`,
 `<div style="width:70px;height:70px;border-radius:50%;background:${r[2]};color:#0B1222;font-size:44px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none">${bn(i+1)}</div><div style="width:120px;height:120px;border-radius:50%;background:${r[2]}22;border:3px solid ${r[2]};display:flex;align-items:center;justify-content:center;flex:none">${I(r[0],70,r[2],2)}</div><div style="flex:1;font-size:42px;font-weight:800;line-height:1.25">${r[1]}</div>${r[4]}`,'data-dist="120"')).join('')}
`};

/* ---------- 11: check linked devices + outro ---------- */
SCN[11]={html:`
${A('up',0,'left:300px;top:0',phone(480,700,`<div class="abs" style="inset:0;background:#F1F5F9"></div><div class="abs" style="left:0;top:0;width:100%;height:118px;background:#1F2C34;display:flex;align-items:flex-end;padding:0 26px 18px;color:#fff;font-size:36px;font-weight:800">লিংকড ডিভাইস</div>
 ${[['phone','এই ফোন','সক্রিয়','#16A34A'],['laptop','অফিসের ল্যাপটপ','আজ সকালে','#64748B'],['laptop','অচেনা কম্পিউটার','এখন সক্রিয়','#DC2626']].map((r,i)=>`<div class="abs" style="left:22px;right:22px;top:${150+i*150}px;height:128px;border-radius:24px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 20px;box-shadow:0 6px 16px rgba(0,0,0,.08);${i==2?'border:4px solid #EF4444':''}">${I(r[0],52,r[3],2.2)}<div style="flex:1"><div style="font-size:30px;font-weight:800;color:#111827">${r[1]}</div><div style="font-size:24px;font-weight:700;color:${r[3]}">${r[2]}</div></div>${i==2?`<div class="btn" style="padding:10px 16px;background:#EF4444;color:#fff;font-size:24px">লগ আউট</div>`:''}</div>`).join('')}
 ${A('pop','c1+0.4','left:330px;top:510px',I('tap',90,'#111827',2.2))}
 ${A('fade','c2','left:22px;top:450px;width:436px;height:128px;border-radius:24px;background:#DCFCE7;display:flex;align-items:center;justify-content:center;gap:14px;font-size:30px;font-weight:800;color:#15803D',`${I('check',44,'#15803D',3)} সরানো হয়েছে`)}`),'data-out="s1" data-od=".3" data-dist="60"')}
${PILL('c2',I('chat',50,'#06202B',2.4)+' কী পেলেন, কমেন্টে জানান','linear-gradient(135deg,#22D3EE,#0EA5E9)','#06202B',750,'data-out="s1" data-od=".3"',44)}
${A('pop','s1','left:0;top:20px;width:1080px;display:flex;flex-direction:column;align-items:center;gap:18px',`${badge(190)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:106px;letter-spacing:-2px;line-height:1"><span class="r">Byte</span><span class="c">Kazi</span></div><div style="font-size:48px;color:#CBD5E1;font-weight:700">এক কামড়ে টেক</div>`)}
${A('up','s1+0.3','left:0;top:470px;width:1080px;text-align:center;font-size:40px;font-weight:700;color:#FACC15',`<span style="display:inline-flex;align-items:center;gap:14px">${I('users',44,'#FACC15',2.2)} পরিবারের সাথে শেয়ার করুন</span>`)}
${[['heart','লাইক','#FF3B3B',0],['send','শেয়ার','#F97316',1],['userplus','ফলো','#22C55E',2]].map(b=>A('pop','s1+'+(0.6+b[3]*0.3).toFixed(1),`left:${60+b[3]*330}px;top:600px;width:300px`,`<div class="btn" style="width:300px;height:120px;border-radius:60px;background:${b[2]};color:#fff;font-size:52px;gap:14px;box-shadow:0 14px 40px ${b[2]}77">${I(b[0],56,'#fff',2.6)}${b[1]}</div>`,b[3]==2?'data-loop="pulse" data-amp="3"':'')).join('')}
`};
