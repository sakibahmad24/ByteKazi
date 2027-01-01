/* ---------- 0: cover ---------- */
SCN[0]={html:`
<div class="abs" style="inset:0;background:linear-gradient(180deg,#0E1630 0%,#0A1124 50%,#070B16 100%)"></div>
<div class="abs" style="left:-460px;top:330px;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.16),transparent 62%)"></div>
<div class="abs" style="right:-500px;top:900px;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.22),transparent 62%)"></div>
${A('pop',0.05,'left:0;top:470px;width:1080px;text-align:center;font-size:128px;font-weight:800;line-height:1.25;color:#fff;white-space:nowrap','<span class="c" style="font-family:INTER,sans-serif">AI</span><br>হ্যালুসিনেশন','data-d=".5"')}
${A('pop',0.35,'left:0;top:820px;width:1080px;text-align:center;font-size:66px;font-weight:800;line-height:1.4;color:#FACC15','না জানলেও<br>বানিয়ে বলে কেন?','data-d=".5"')}
${A('up',0.0,'left:0;top:1110px;width:1080px;display:flex;justify-content:center;align-items:center;gap:22px',`${badge(90)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:70px;letter-spacing:-2px"><span class="r">Byte</span><span class="c">Kazi</span></div>`,'data-d=".4" data-dist="30"')}
`};

/* local helpers */
const H_T=(fx,t,top,txt,fs,col,x='')=>A(fx,t,`left:0;top:${top}px;width:1080px;text-align:center;font-size:${fs}px;font-weight:800;line-height:1.3;color:${col}`,txt,x);
const H_BOX=(fx,t,l,top,w,h,bg,inner,x='')=>A(fx,t,`left:${l}px;top:${top}px;width:${w}px;height:${h}px;border-radius:36px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)`,inner,x);
const H_BOT=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 120 120" style="display:block"><line x1="60" y1="8" x2="60" y2="26" stroke="#22D3EE" stroke-width="6"/><circle cx="60" cy="8" r="7" fill="#FACC15"/><rect x="14" y="26" width="92" height="80" rx="26" fill="#22D3EE"/><rect x="26" y="40" width="68" height="46" rx="18" fill="#0F172A"/><circle cx="45" cy="60" r="7" fill="#fff"/><circle cx="75" cy="60" r="7" fill="#fff"/><path d="M46 73 Q60 82 74 73" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
const H_WHITE='#fff', H_DARK='#0F172A', H_NAVY='linear-gradient(135deg,#1E293B,#16213F)', H_RED='linear-gradient(135deg,#FF3B3B,#FF6B6B)';

/* 1: lawyer files a paper */
SCN[1]={html:`
${H_BOX('up','c0',290,20,500,660,'#fff',`
 <div style="font-size:50px;font-weight:800;color:#0F172A">আদালতের কাগজ</div>
 ${[1,2,3].map(i=>`<div style="width:400px;height:130px;border-radius:22px;background:#E2E8F0;color:#0F172A;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center">মামলা ${bn(i)}</div>`).join('')}`)}
${A('pop','c4','left:250px;top:300px;width:580px;text-align:center',`<div style="transform:rotate(-12deg);display:inline-block;border:12px solid #EF4444;color:#EF4444;background:rgba(255,255,255,.94);border-radius:24px;padding:18px 40px;font-size:96px;font-weight:800">ভুয়া!</div>`)}
${H_T('up','c3',750,'সমস্যা একটাই...',70,'#FACC15')}
`};

/* 2: chatbot made them */
SCN[2]={html:`
${A('pop','c0','left:90px;top:0',H_BOT(210))}
${A('left','c1','left:330px;top:60px',`<span class="pill" style="font-size:52px;background:#22D3EE;color:#0F172A">এআই চ্যাটবট</span>`)}
${A('right','c2','left:200px;top:270px;width:790px',`<div style="margin-left:auto;width:660px;background:#fff;color:#0F172A;border-radius:40px 40px 8px 40px;padding:34px;font-size:54px;font-weight:700;text-align:center">এগুলো আসল তো?</div>`)}
${A('left','c3','left:90px;top:440px',`<div style="width:520px;background:#0E7490;color:#fff;border-radius:40px 40px 40px 8px;padding:34px;font-size:56px;font-weight:800;text-align:center">হ্যাঁ, আসল।</div>`)}
${H_BOX('pop','c4',190,620,700,250,H_RED,`<div style="font-size:52px;font-weight:700;color:#fff">জরিমানা</div><div style="font-size:120px;font-weight:800;color:#fff;font-family:INTER,HS,sans-serif;line-height:1">$5,000</div>`)}
`};

/* 3: name of the problem */
SCN[3]={html:`
${A('pop','c0','left:390px;top:20px',H_BOT(300),'data-loop="float" data-amp="8"')}
${H_T('up','c0',360,'জোর দিয়ে, বানানো তথ্য',62,'#CBD5E1')}
${H_T('pop','c2',470,'<span class="c" style="font-family:INTER,sans-serif">AI</span><br>হ্যালুসিনেশন',120,'#fff')}
${H_T('up','c4',790,'কিন্তু কেন?',96,'#FACC15')}
`};

/* 4: next word guess */
SCN[4]={html:`
${H_BOX('up','c1',340,0,400,190,H_NAVY,`${I('search',80,'#94A3B8',2)}<div style="font-size:40px;font-weight:700;color:#94A3B8">উত্তর খাতা</div>`)}
${A('pop','c1+0.5','left:690px;top:0',CHK(100,false))}
${H_T('pop','c2',250,'সে <span style="color:#FACC15">আন্দাজ</span> করে',86,'#fff')}
${H_T('up','c3',380,'পরের শব্দটা কী?',56,'#CBD5E1')}
${H_BOX('pop','c4',140,500,800,170,'#fff',`<div style="font-size:84px;font-weight:800;color:#0F172A">আমি ভাত ___</div>`)}
${H_BOX('pop','c5',340,710,400,170,'#22C55E',`<div style="font-size:90px;font-weight:800;color:#fff">খাই</div>`)}
`};

/* 5: patterns, not truth */
SCN[5]={html:`
${[0,1,2].map(i=>A('down','c0+'+(i*0.15).toFixed(2),`left:${280+i*30}px;top:${i*34}px;width:460px;height:250px`,`<div class="card" style="width:460px;height:250px;padding:34px">${[360,300,340,240].map(w=>`<div style="width:${w}px;height:18px;border-radius:9px;background:#CBD5E1;margin-bottom:26px"></div>`).join('')}</div>`)).join('')}
${H_T('up','c1',340,'কোটি কোটি লেখা থেকে ধরন শেখা',54,'#CBD5E1')}
${H_BOX('pop','c2',90,460,430,230,'#14532D',`${CHK(90)}<div style="font-size:52px;font-weight:800;color:#fff">বানান</div>`)}
${H_BOX('pop','c3',560,460,430,230,'#14532D',`${CHK(90)}<div style="font-size:52px;font-weight:800;color:#fff">ব্যাকরণ</div>`)}
${H_BOX('up','c4',90,730,900,170,'#7F1D1D',`<div style="font-size:60px;font-weight:800;color:#fff">সত্যি, নাকি মিথ্যা? <span style="color:#FACC15">জানে না</span></div>`)}
`};

/* 6: Rahim's birthday */
SCN[6]={html:`
${A('pop','c0','left:420px;top:0',AF(240))}
${H_T('up','c1',270,'রহিম ভাইয়ের জন্মদিন?',72,'#fff')}
${H_BOX('up','c2',190,420,700,170,H_NAVY,`<div style="font-size:52px;font-weight:700;color:#FCA5A5">কোনো ধরন নেই</div>`)}
${A('pop','c4','left:140px;top:650px',H_BOT(190))}
${H_BOX('pop','c5',370,640,570,220,'#fff',`<div style="font-size:72px;font-weight:800;color:#0F172A">১২ মার্চ!</div><div style="font-size:36px;font-weight:700;color:#B91C1C">বানানো তারিখ</div>`)}
`};

/* 7: researcher gets three dates */
SCN[7]={html:`
${A('pop','c0','left:150px;top:0',MF(230))}
${A('pop','c1','left:700px;top:10px',H_BOT(220))}
${H_T('up','c1+0.3',260,'আমার জন্মদিন কবে?',62,'#CBD5E1')}
${['৩ মে','১৭ জুন','৯ জানুয়ারি'].map((d,i)=>H_BOX('left',['c2','c3','c3+0.6'][i],190,390+i*170,700,140,'#fff',`<div style="font-size:64px;font-weight:800;color:#0F172A">${d}</div>`)+A('pop','c4+'+(i*0.15).toFixed(2),`left:840px;top:${410+i*170}px`,CHK(100,false))).join('')}
`};

/* 8: exam without negative marking */
SCN[8]={html:`
${H_T('pop','c1',0,'“আমি জানি না”',84,'#FACC15')}
${H_BOX('up','c2',190,130,700,410,'#fff',`<div style="font-size:52px;font-weight:800;color:#0F172A">পরীক্ষা</div>${['ক','খ','গ'].map((o,i)=>`<div style="display:flex;align-items:center;gap:24px;font-size:46px;font-weight:700;color:#334155"><span style="width:52px;height:52px;border-radius:50%;border:5px solid #334155;background:${i==1?'#334155':'transparent'}"></span>${o}</div>`).join('')}`)}
${H_T('up','c3',555,'নেগেটিভ মার্কিং নেই',58,'#CBD5E1')}
${H_BOX('pop','c5',90,655,430,240,H_NAVY,`<div style="font-size:50px;font-weight:700;color:#CBD5E1">ফাঁকা</div><div style="font-size:110px;font-weight:800;color:#FCA5A5;line-height:1.1">০</div>`)}
${H_BOX('pop','c6',560,655,430,240,'#14532D',`<div style="font-size:50px;font-weight:700;color:#fff">আন্দাজ</div><div style="font-size:110px;font-weight:800;color:#FACC15;line-height:1.1">+১?</div>`)}
`};

/* 9: two models in one test */
SCN[9]={html:`
${H_T('up','c0',0,'একটা পরীক্ষা, দুইটা মডেল',60,'#CBD5E1')}
${H_BOX('up','c2',90,130,430,300,H_NAVY,`${H_BOT(130)}<div style="font-size:44px;font-weight:800;color:#fff">মডেল ১</div><div style="font-size:36px;font-weight:700;color:#CBD5E1">“জানি না” প্রায় নেই</div>`)}
${H_BOX('pop','c3',90,470,430,330,H_RED,`<div style="font-size:50px;font-weight:700;color:#fff">ভুল</div><div style="font-size:140px;font-weight:800;color:#fff;font-family:INTER,sans-serif;line-height:1.1">75%</div>`)}
${H_BOX('up','c4',560,130,430,300,H_NAVY,`${H_BOT(130)}<div style="font-size:44px;font-weight:800;color:#fff">মডেল ২</div><div style="font-size:36px;font-weight:700;color:#CBD5E1">অর্ধেকে “জানি না”</div>`)}
${H_BOX('pop','c5',560,470,430,330,'#14532D',`<div style="font-size:50px;font-weight:700;color:#fff">ভুল</div><div style="font-size:140px;font-weight:800;color:#fff;font-family:INTER,sans-serif;line-height:1.1">26%</div>`)}
`};

/* 10: change the scoring */
SCN[10]={html:`
${H_T('pop','c0',0,'সমাধান?',100,'#FACC15')}
${H_T('up','c1',160,'নম্বরের নিয়ম বদল',66,'#fff')}
${H_BOX('left','c2',90,310,900,230,'#7F1D1D',`<div style="font-size:56px;font-weight:700;color:#fff">জোর দিয়ে ভুল</div><div style="font-size:70px;font-weight:800;color:#FCA5A5">বেশি শাস্তি</div>`)}
${H_BOX('right','c3',90,590,900,230,'#14532D',`<div style="font-size:56px;font-weight:700;color:#fff">“জানি না”</div>`+A('pop','c4','position:relative;font-size:70px;font-weight:800;color:#86EFAC','কিছুটা নম্বর'))}
`};

/* 11: three habits */
SCN[11]={html:`
${H_T('up','c0',0,'আপনার তিনটা কাজ',72,'#FACC15')}
${[['c1','chat','১. বলুন: না জানলে অনুমান নয়'],['c2','search','২. নাম, তারিখ, সংখ্যা যাচাই'],['c4','globe','৩. সূত্র খুলে দেখুন']].map((r,i)=>H_BOX('left',r[0],90,170+i*240,900,200,'#fff',`<div style="display:flex;align-items:center;gap:30px;font-size:52px;font-weight:800;color:#0F172A">${I(r[1],80,'#0E7490',2.4)}${r[2]}</div>`)).join('')}
`};

/* 12: outro */
SCN[12]={html:`
${H_T('up','c0',40,'এআই কি আপনাকে কখনো<br>ভুল বলেছে?',64,'#fff')}
${H_T('pop','c2',260,'কমেন্টে লিখুন',56,'#FACC15')}
${A('pop','c3','left:440px;top:380px',badge(200))}
${[['heart','লাইক','#FF3B3B'],['send','শেয়ার','#F97316'],['play','সাবস্ক্রাইব','#EF4444']].map((b,i)=>A('pop','c3+'+(0.3+i*0.25).toFixed(2),`left:${55+i*335}px;top:660px;width:300px`,`<div class="btn" style="width:300px;height:120px;border-radius:60px;background:${b[2]};color:#fff;font-size:${i==2?38:46}px;gap:12px;display:flex;align-items:center;justify-content:center">${I(b[0],46,'#fff',2.6)}${b[1]}</div>`,i==2?'data-loop="pulse" data-amp="3"':'')).join('')}
`};
