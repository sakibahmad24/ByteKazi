/* AI hallucination, design system v2. Scene area: 1080 x 730 real px from screen y=340. */
const {C,icon,status,ghost,at,text,glass,paper,orb,chip,mark,count}=DS;
const bot=(l,t,s,time,x='data-loop="float" data-amp="6"')=>at('spring',time,l,t,s,s,orb('robot',s,C.cyan,.62),'data-d=".7" '+x);
const row=(ic,col,label,fs=48)=>`${orb(ic,96,col,.6)}<div style="font-size:${fs}px;font-weight:700">${label}</div>`;

/* 0: cover */
SCN[0]={html:DS.cover({title:'<span class="ds-grad" style="font-family:INTER,sans-serif">AI</span><br>হ্যালুসিনেশন',hook:'না জানলেও<br>বানিয়ে বলে কেন?',icon:'robot'})};

/* 1: the court paper */
SCN[1]={html:`
${at('rise','c0',210,5,660,605,paper(`
 <div style="display:flex;align-items:center;gap:18px;font-size:58px;font-weight:700">${icon('gavel',84,'#4338CA')}আদালতের কাগজ</div>
 ${[1,2,3].map(i=>A('left','c1+'+(i*.22).toFixed(2),'position:relative;width:560px;height:124px',`<div style="width:560px;height:124px;border-radius:26px;background:#E4EAF8;display:flex;align-items:center;gap:22px;padding:0 30px;font-size:48px;font-weight:700">${icon('file-text',68,'#4338CA')}মামলা ${bn(i)}</div>`)).join('')}`),'data-d=".7"')}
${at('spring','c4',230,290,620,190,`<div style="transform:rotate(-11deg);width:620px;text-align:center"><span style="display:inline-block;border:14px solid #E11D48;color:#E11D48;background:rgba(255,255,255,.96);border-radius:30px;padding:6px 60px;font-size:120px;font-weight:700;box-shadow:0 30px 60px rgba(0,0,0,.4)">ভুয়া!</span></div>`,'data-d=".8"')}
${text('rise','c3',632,mark('সমস্যা একটাই...','c3+.2'),'ds-title',`color:${C.gold};font-size:60px`)}
`};

/* 2: the chatbot invented them */
SCN[2]={accent:C.cyan,html:`
${ghost(120,575,840,150,.1,'c4')}
${bot(115,0,210,'c0')}
${at('left','c1',340,70,0,0,`<span class="ds-chip" style="font-size:52px">এআই চ্যাটবট</span>`)}
${at('right','c2',320,255,640,140,`<div class="ds-paper" style="border-radius:44px 44px 10px 44px"><div class="ds-in" style="font-size:56px;font-weight:700">এগুলো আসল তো?</div></div>`,'data-dist="90"')}
${at('left','c3',120,420,600,140,`<div class="ds-glass tint" style="--c:${C.cyan};border-radius:44px 44px 44px 10px"><div class="ds-in" style="font-size:60px;font-weight:700">হ্যাঁ, আসল।</div></div>`,'data-dist="90"')}
${at('spring','c4',150,575,780,150,glass(`${icon('warning',92,'#fff')}<div style="font-size:50px;font-weight:700">জরিমানা</div><div class="ds-num" style="font-size:96px">${count(5000,{pre:'$'})}</div>`,C.coral,true),'data-d=".8"')}
`};

/* 3: name of the problem */
SCN[3]={accent:C.violet,tr:'zoom',html:`
${bot(390,0,300,'c0')}
${at('spring','c1',650,0,0,0,orb('question',110,C.coral,.64),'data-loop="wiggle" data-amp="5"')}
${text('rise','c0+.2',335,'জোর দিয়ে, বানানো তথ্য','ds-label','font-size:52px')}
${text('spring','c2',420,`<span class="ds-grad" style="font-family:INTER,sans-serif">AI</span> হ্যালুসিনেশন`,'ds-display','','data-d=".8"')}
${text('rise','c4',610,mark('কিন্তু কেন?','c4+.25'),'ds-title',`color:${C.gold};font-size:88px`)}
`};

/* 4: it guesses the next word */
SCN[4]={html:`
${at('up','c1',230,0,620,170,glass(`${icon('books',104,'#B7C3DA')}<div style="font-size:52px;font-weight:700;color:#B7C3DA">উত্তর খাতা</div>`,'',true))}
${at('spring','c1+.5',790,-14,0,0,status(false,104))}
${text('rise','c2',195,`সে ${mark('আন্দাজ','c2+.3')} করে`,'ds-title','font-size:90px')}
${text('up','c3',325,'পরের শব্দটা কী?','ds-label','font-size:54px')}
${ghost(120,405,840,165,.1,'c4')}
${ghost(330,590,420,140,.2,'c5')}
${at('rise','c4',120,405,840,165,paper(`<div style="font-size:86px;font-weight:700">আমি ভাত <span style="display:inline-block;width:190px;border-bottom:8px dashed #6366F1;transform:translateY(8px)"></span></div>`))}
${at('spring','c5',330,590,420,140,glass(`<div style="font-size:84px;font-weight:700">খাই</div>${icon('check-circle',84,'#fff')}`,C.mint,true),'data-d=".8"')}
`};

/* 5: patterns, not truth */
SCN[5]={accent:C.mint,html:`
${[[-150,-8,0],[150,8,.15],[0,0,.3]].map(([dx,r,d])=>at('rise','c0+'+d,430+dx,0,220,250,`<div style="transform:rotate(${r}deg);width:220px;height:250px"><div class="ds-paper"><div class="ds-in">${icon('file-text',150,'#4338CA')}</div></div></div>`,'data-loop="float" data-amp="5" data-ph="'+d*9+'"')).join('')}
${text('up','c1',268,'কোটি কোটি লেখা থেকে ধরন শেখা','ds-label','font-size:52px')}
${at('spring','c2',115,350,415,190,glass(row('text-aa',C.mint,'বানান',54),C.mint,true))}
${at('spring','c3',550,350,415,190,glass(row('check-circle',C.mint,'ব্যাকরণ',50),C.mint,true))}
${ghost(115,565,850,165,.1,'c4')}
${at('rise','c4',115,565,850,165,glass(`${orb('question',100,C.coral,.64)}<div style="font-size:56px;font-weight:700">সত্যি, নাকি মিথ্যা? ${mark('<span style="color:'+C.gold+'">জানে না</span>','c5')}</div>`,C.coral,true))}
`};

/* 6: Rahim's birthday */
SCN[6]={accent:C.gold,html:`
${at('spring','c0',330,0,0,0,orb('user',220,C.gold,.6))}
${at('spring','c1',560,40,0,0,orb('cake',150,C.coral,.6),'data-loop="float" data-amp="7"')}
${text('rise','c1',245,'রহিম ভাইয়ের জন্মদিন?','ds-title','font-size:76px')}
${at('up','c2',190,370,700,130,glass(`${icon('prohibit',72,'#FFB4B6')}<div style="font-size:52px;font-weight:700;color:#FFB4B6">কোনো ধরন নেই</div>`,C.coral,true))}
${bot(120,530,200,'c4')}
${ghost(345,525,615,205,.2,'c5')}
${at('spring','c5',345,525,615,205,paper(`<div style="font-size:84px;font-weight:700;line-height:1.1">১২ মার্চ!</div><div style="font-size:38px;font-weight:700;color:#E11D48">বানানো তারিখ</div>`),'data-d=".8"')}
`};

/* 7: three tries, three dates */
SCN[7]={html:`
${at('left','c0',170,0,0,0,orb('detective',220,C.gold,.62),'data-dist="80"')}
${bot(690,0,220,'c1','')}
${text('up','c1+.3',240,'আমার জন্মদিন কবে?','ds-title','font-size:60px')}
${[0,1,2].map(i=>ghost(140,340+i*132,800,116,.2+i*.1,['c2','c3','c3+.6'][i])).join('')}
${['৩ মে','১৭ জুন','৯ জানুয়ারি'].map((d,i)=>at('left',['c2','c3','c3+.6'][i],140,340+i*132,800,116,glass(`${icon('calendar-blank',66,'#fff')}<div style="font-size:60px;font-weight:700">${d}</div>`,'',true),'data-dist="120"')
 +at('spring','c4+'+(i*.18).toFixed(2),830,350+i*132,0,0,status(false,96))).join('')}
`};

/* 8: exam without negative marking */
SCN[8]={accent:C.violet,html:`
${text('rise','c1',0,mark('“আমি জানি না”','c1+.3'),'ds-title',`color:${C.gold};font-size:80px`)}
${at('rise','c2',200,120,680,330,paper(`<div style="display:flex;align-items:center;gap:16px;font-size:52px;font-weight:700">${icon('exam',72,'#4338CA')}পরীক্ষা</div>
 <div style="display:flex;gap:50px">${['ক','খ','গ'].map((o,i)=>`<div style="position:relative;display:flex;align-items:center;gap:14px;font-size:52px;font-weight:700"><span style="position:relative;width:70px;height:70px;border-radius:50%;border:6px solid #334155">${i==1?A('spring','c4','left:8px;top:8px;width:42px;height:42px;border-radius:50%;background:#4338CA',''):''}</span>${o}</div>`).join('')}</div>`))}
${text('up','c3',466,'নেগেটিভ মার্কিং নেই','ds-label','font-size:54px')}
${at('spring','c5',115,545,415,185,glass(`<div style="font-size:40px;font-weight:700;color:#B7C3DA">ফাঁকা</div><div style="font-size:96px;font-weight:700;color:#FFB4B6;line-height:1">০</div>`,''))}
${at('spring','c6',550,545,415,185,glass(`<div style="font-size:40px;font-weight:700">আন্দাজ</div><div style="font-size:96px;font-weight:700;color:${C.gold};line-height:1">+১?</div>`,C.mint))}
`};

/* 9: two models, one test */
const model=(n,sub)=>`${orb('robot',130,C.cyan,.64)}<div style="font-size:48px;font-weight:700">মডেল ${n}</div><div class="ds-label" style="font-size:36px">${sub}</div>`;
SCN[9]={accent:C.coral,tr:'zoom',html:`
${ghost(115,445,415,285,.3,'c3')}
${ghost(550,100,415,320,.3,'c4')}
${ghost(550,445,415,285,.3,'c5')}
${text('up','c0',0,'একটা পরীক্ষা, দুইটা মডেল','ds-title','font-size:58px')}
${at('rise','c2',115,100,415,320,glass(model('১','“জানি না” প্রায় নেই'),''))}
${at('spring','c3',115,445,415,285,glass(`<div style="font-size:48px;font-weight:700">ভুল</div><div class="ds-num" style="font-size:150px">${count(75,{suf:'%'})}</div>`,C.coral),'data-d=".8"')}
${at('rise','c4',550,100,415,320,glass(model('২','অর্ধেকে “জানি না”'),''))}
${at('spring','c5',550,445,415,285,glass(`<div style="font-size:48px;font-weight:700">ভুল</div><div class="ds-num" style="font-size:150px">${count(26,{suf:'%'})}</div>`,C.mint),'data-d=".8"')}
`};

/* 10: change the scoring */
SCN[10]={accent:C.mint,html:`
${text('spring','c0',0,'সমাধান?','ds-display',`color:${C.gold}`)}
${at('spring','c0+.2',790,0,0,0,orb('lightbulb',130,C.gold,.62),'data-loop="glow" data-amp="14"')}
${text('rise','c1',165,`নম্বরের ${mark('নিয়ম বদল','c1+.4')}`,'ds-title','font-size:74px')}
${ghost(115,300,850,200,.2,'c2')}
${ghost(115,525,850,200,.3,'c3')}
${at('left','c2',115,300,850,200,glass(`${status(false,124)}<div><div style="font-size:50px;font-weight:700">জোর দিয়ে ভুল</div><div style="font-size:70px;font-weight:700;color:#FFB4B6;line-height:1.25">বেশি শাস্তি</div></div>`,C.coral,true),'data-dist="120"')}
${at('right','c3',115,525,850,200,glass(`${orb('question',130,C.mint,.64)}<div><div style="font-size:50px;font-weight:700">“জানি না”</div>${A('spring','c4','position:relative;font-size:70px;font-weight:700;color:#86EFC5;line-height:1.25','কিছুটা নম্বর')}</div>`,C.mint,true),'data-dist="120"')}
`};

/* 11: three habits */
SCN[11]={html:`
${text('rise','c0',0,'আপনার তিনটা কাজ','ds-title',`color:${C.gold};font-size:76px`)}
${[['c1','chat-circle-dots',C.cyan,'১. বলুন: না জানলে অনুমান নয়'],['c2','magnifying-glass',C.violet,'২. নাম, তারিখ, সংখ্যা যাচাই'],['c4','link',C.mint,'৩. সূত্র খুলে দেখুন']].map((r,i)=>ghost(115,125+i*208,850,186,.2+i*.1,r[0])+at('left',r[0],115,125+i*208,850,186,glass(row(r[1],r[2],r[3]),r[2],true),'data-dist="140" data-d=".6"')).join('')}
`};

/* 12: outro */
SCN[12]={accent:C.cyan,tr:'zoom',html:`
${text('rise','c0',0,'এআই কি আপনাকে কখনো<br>ভুল বলেছে?','ds-title','font-size:74px')}
${text('spring','c2',212,chip(`${icon('chat-circle-dots',52,'#0B1020',.25)} কমেন্টে লিখুন`,C.gold))}
${at('spring','c3',455,320,0,0,badge(170),'data-loop="float" data-amp="6"')}
${DS.buttons('c3',525,.3)}
`};
