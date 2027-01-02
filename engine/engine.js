(function(){
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const eo3=x=>1-Math.pow(1-x,3);
const eob=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const eox=x=>x>=1?1:1-Math.pow(2,-10*x);
const spr=x=>x>=1?1:1-Math.exp(-6.5*x)*Math.cos(9.5*x);
window.U={clamp,eo3,eob,eox,spr};
const D=DATA, BOX=document.getElementById('scenes');
const SCALE=(D.layout&&D.layout.scale)||.72;
const secs=[];
const V2=D.design==='v2';
const ACC=['#22D3EE','#A78BFA','#FF5A5F','#FFC857','#34D399'], TR=['up','slide','zoom','slide','wipe'];
const pts=[];
if(V2){
  const bg=document.getElementById('bg'); let h=7; const rnd=()=>(h=(h*16807)%2147483647)/2147483647;
  for(let i=0;i<46;i++){const d=document.createElement('i'),s=2+rnd()*5; d.className='pt'; d.style.width=d.style.height=s+'px';
    bg.appendChild(d); pts.push({d,x:rnd()*1080,y:rnd()*1920,v:8+rnd()*26,o:.08+rnd()*.3,ph:rnd()*6});}
  const v=document.createElement('div'); v.className='vig'; bg.appendChild(v);
}
function ref(v,info){
  if(v==null||v==='')return 0;
  const m=/^([secf])(\d+)([+-][\d.]+)?$/.exec(v);
  if(!m)return parseFloat(v);
  const k=+m[2], off=m[3]?parseFloat(m[3]):0; let b=0;
  if(m[1]==='s')b=info.sents[k].start; else if(m[1]==='e')b=info.sents[k].end;
  else if(m[1]==='c')b=info.caps[k].t0; else b=info.caps[k].t1;
  return b+off;
}
function mk(n){
  const def=SCN[n]; const sec=document.createElement('section');
  sec.className='scene'+(n===0?' full':''); sec.id='sc'+n; sec.innerHTML=def.html;
  if(V2&&n>0){const g=document.createElement('div');g.className='v2glow';g.style.setProperty('--ac',def.accent||ACC[(n-1)%ACC.length]);sec.prepend(g);}
  BOX.appendChild(sec);
  const info=n===0?{start:0,dur:D.cover,caps:[],sents:[]}:D.scenes[n-1];
  const o={n,sec,def,info,els:[]};
  sec.querySelectorAll('.a').forEach(el=>{
    const d=el.dataset;
    el._p={t:ref(d.in,info),d:parseFloat(d.d||.5),fx:d.fx||'fade',out:d.out!=null?ref(d.out,info):null,od:parseFloat(d.od||.3),
      tf:d.tf||'',loop:d.loop||'',ph:parseFloat(d.ph||0),amp:parseFloat(d.amp||8),dist:parseFloat(d.dist||40)};
    if(el._p.fx==='draw'){el._len=el.getTotalLength();el.style.strokeDasharray=el._len;el.style.strokeDashoffset=el._len;}
    o.els.push(el);
  });
  o.hls=[...sec.querySelectorAll('.hl')].map(el=>({el,t:ref(el.dataset.hl,info)}));
  o.counts=[...sec.querySelectorAll('[data-count]')].map(el=>{const host=el.closest('.a');return{el,t:host&&host._p?host._p.t:0};});
  secs.push(o);
}
for(let n=0;n<=D.scenes.length;n++)mk(n);
const capBox=document.querySelector('#cap .box'), prog=document.querySelector('#prog i');
const o1=document.querySelector('#bg .o1'), o2=document.querySelector('#bg .o2');
const header=document.getElementById('header'), foot=document.getElementById('foot');
function applyEl(el,lt){
  const P=el._p; const p=clamp((lt-P.t)/P.d); const e=eo3(p); let op=1,tr='';
  switch(P.fx){
    case 'fade':op=e;break;
    case 'spring':op=clamp(p*5);tr=`scale(${.62+.38*spr(p)})`;break;
    case 'rise':op=clamp(p*2.5);tr=`translateY(${(1-eox(p))*70}px)`;el.style.filter=p<1?`blur(${(1-eox(p))*10}px)`:'';break;
    case 'up':op=e;tr=`translateY(${(1-e)*P.dist}px)`;break;
    case 'down':op=e;tr=`translateY(${-(1-e)*P.dist}px)`;break;
    case 'left':op=e;tr=`translateX(${-(1-e)*P.dist}px)`;break;
    case 'right':op=e;tr=`translateX(${(1-e)*P.dist}px)`;break;
    case 'pop':op=clamp(p*4);tr=`scale(${.5+.5*eob(p)})`;break;
    case 'zoom':op=e;tr=`scale(${.88+.12*e})`;break;
    case 'wipe':op=p>0?1:0;el.style.clipPath=`inset(-20px ${(1-e)*100}% -20px -20px)`;break;
    case 'draw':op=p>0?1:0;el.style.strokeDashoffset=el._len*(1-e);break;
    case 'on':op=lt>=P.t?1:0;break;
  }
  if(P.out!=null){op*=1-clamp((lt-P.out)/P.od);}
  if(P.loop&&lt>P.t){
    const x=lt;
    if(P.loop==='float')tr+=` translateY(${Math.sin(x*2.4+P.ph)*P.amp}px)`;
    else if(P.loop==='pulse')tr+=` scale(${1+.012*P.amp*Math.sin(x*5+P.ph)})`;
    else if(P.loop==='wiggle')tr+=` rotate(${Math.sin(x*9+P.ph)*P.amp}deg)`;
    else if(P.loop==='spin')tr+=` rotate(${x*P.amp}deg)`;
    else if(P.loop==='glow')el.style.filter=`drop-shadow(0 0 ${10+P.amp*(1+Math.sin(x*3+P.ph))}px rgba(255,200,87,.55))`;
    else if(P.loop==='blink')op*=.55+.45*(.5+.5*Math.sin(x*8+P.ph));
  }
  el.style.transform=P.tf+' '+tr; el.style.opacity=op; el.style.visibility=op<.002?'hidden':'visible';
}
let lastCap=-1;
window.__seek=function(t){
  const COVER=D.cover;
  let curScene=null;
  secs.forEach(o=>{
    const S=o.info.start; let a;
    if(o.n===0){a=1-clamp((t-(COVER-.05))/.3);}
    else{
      const inn=clamp((t-(S-.06))/.3);
      const endV=o.n<D.scenes.length?D.scenes[o.n].start-.12:D.total+1;
      a=inn*(1-clamp((t-endV)/.25));
    }
    const sec=o.sec;
    if(a<=.002||(o.n===0&&D.cover<=0)){sec.style.display='none';return;}
    sec.style.display='block'; sec.style.opacity=a;
    const lt=t-S;
    if(o.n>0&&!V2){sec.style.transform=`translateY(${(1-eo3(clamp((t-(S-.06))/.35)))*26}px) scale(${SCALE})`;}
    if(V2){
      /* scene transition + slow camera push-in */
      const kind=o.def.tr||TR[(o.n-1+TR.length)%TR.length], q=eox(clamp((t-(S-.06))/.55));
      const cam=1+.035*clamp(lt/Math.max(1,o.info.dur)); let tr='',sc=SCALE*cam;
      if(o.n>0){
        if(kind==='slide')tr=`translateX(${(1-q)*180}px)`;
        else if(kind==='zoom')sc*=.86+.14*q;
        else if(kind==='up')tr=`translateY(${(1-q)*110}px)`;
        sec.style.clipPath=(kind==='wipe'&&q<.999)?`inset(-300px ${(1-q)*100}% -300px -300px)`:'';
        const endV=o.n<D.scenes.length?D.scenes[o.n].start-.12:D.total+1, out=clamp((t-endV)/.25);
        if(out>0){tr+=` translateX(${-out*70}px)`;}
      }
      sec.style.transform=`${tr} scale(${sc})`;
    }
    if(o.n>0&&t>=S-.0&&t<S+o.info.dur+.28)curScene=o;
    /* v2 cover is complete from frame 0 (platforms may use it as the cover); loops keep moving */
    o.els.forEach(el=>applyEl(el,V2&&o.n===0?lt+1:lt));
    o.hls.forEach(h=>{h.el.style.backgroundSize=`${eox(clamp((lt-h.t)/.6))*100}% .2em`;});
    o.counts.forEach(c=>{const d=c.el.dataset,u=eo3(clamp((lt-c.t)/parseFloat(d.cd||.9)));let v=Math.round(parseFloat(d.count)*u).toLocaleString('en-US');
      if(d.bn)v=v.replace(/\d/g,k=>'০১২৩৪৫৬৭৮৯'[k]); c.el.textContent=(d.pre||'')+v+(d.suf||'');});
    if(o.def.custom)o.def.custom(lt,sec,t,o.info);
  });
  // caption
  let txt=null, k=-1, pc=1, cur=null, ct=0;
  if(curScene){
    const lt=t-curScene.info.start; const caps=curScene.info.caps;
    for(let i=0;i<caps.length;i++){if(lt>=caps[i].t0&&lt<caps[i].t1){k=curScene.n*100+i;txt=caps[i].text;cur=caps[i];ct=lt;pc=clamp((lt-caps[i].t0)/.16);break;}}
  }
  if(txt===null){capBox.style.display='none';lastCap=-1;}
  else{
    if(k!==lastCap){
      const rich=w=>w.replace(/ByteKazi/g,'\u0001').replace(/[A-Za-z][A-Za-z0-9+.\-]*(?: [A-Za-z][A-Za-z0-9+.\-]*)*/g,m=>'<span class="lat">'+m+'</span>').replace(/\u0001/g,'<span class="bk"><b class="r">Byte</b><b class="c">Kazi</b></span>');
      capBox.innerHTML=V2?txt.split(/\s+/).map(w=>'<span class="w">'+rich(w)+'</span>').join(' '):rich(txt);
      lastCap=k;
    }
    if(V2){
      /* current word: exact starts (cur.w, tts mode) or estimated by character length */
      const words=txt.split(/\s+/); let starts=cur.w;
      if(!starts||starts.length!==words.length){const len=words.map(w=>w.length+1),tot=len.reduce((a,b)=>a+b,0),span=(cur.t1-cur.t0)*.94;let acc=0;starts=len.map(l=>{const v=cur.t0+span*acc/tot;acc+=l;return v;});}
      let on=0; starts.forEach((v,i)=>{if(ct>=v)on=i;});
      capBox.querySelectorAll('.w').forEach((el,i)=>el.classList.toggle('on',i===on));
    }
    capBox.style.display='block'; capBox.style.opacity=eo3(pc); capBox.style.transform=`translateY(${(1-eo3(pc))*10}px)`;
  }
  if(prog)prog.style.width=(clamp(t/D.total)*100)+'%';
  if(header&&D.headerFade!==false&&D.scenes.length){const L=D.scenes[D.scenes.length-1];const h0=L.sents&&L.sents.length?L.start+L.sents[L.sents.length-1].start-0.05:D.total-1.5;header.style.opacity=.6*(1-clamp((t-h0)/0.25));}
  /* v2: no progress bar or corner badge on the cover */
  if(V2&&D.cover>0){const k=clamp((t-D.cover)/.3); if(header)header.style.opacity=(parseFloat(header.style.opacity||.6))*k; if(prog)prog.parentElement.style.opacity=k;}
  o1.style.transform=`translate(${Math.sin(t*.25)*50}px,${Math.cos(t*.2)*40}px)`;
  o2.style.transform=`translate(${Math.cos(t*.22)*50}px,${Math.sin(t*.18)*40}px)`;
  pts.forEach(p=>{const y=((p.y-p.v*t)%1920+1920)%1920;p.d.style.transform=`translate(${p.x+Math.sin(t*.4+p.ph)*18}px,${y}px)`;p.d.style.opacity=p.o*(.6+.4*Math.sin(t*1.3+p.ph));});
};
window.__seek(0);
document.fonts.ready.then(()=>{window.__seek(0);window.__ready=true;});
})();
