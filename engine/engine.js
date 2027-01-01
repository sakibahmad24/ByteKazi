(function(){
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const eo3=x=>1-Math.pow(1-x,3);
const eob=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
window.U={clamp,eo3,eob};
const D=DATA, BOX=document.getElementById('scenes');
const SCALE=(D.layout&&D.layout.scale)||.72;
const secs=[];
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
    if(o.n>0){sec.style.transform=`translateY(${(1-eo3(clamp((t-(S-.06))/.35)))*26}px) scale(${SCALE})`; if(t>=S-.0&&t<S+o.info.dur+.28)curScene=o;}
    o.els.forEach(el=>applyEl(el,lt));
    if(o.def.custom)o.def.custom(lt,sec,t,o.info);
  });
  // caption
  let txt=null, k=-1, pc=1;
  if(curScene){
    const lt=t-curScene.info.start; const caps=curScene.info.caps;
    for(let i=0;i<caps.length;i++){if(lt>=caps[i].t0&&lt<caps[i].t1){k=curScene.n*100+i;txt=caps[i].text;pc=clamp((lt-caps[i].t0)/.16);break;}}
  }
  if(txt===null){capBox.style.display='none';lastCap=-1;}
  else{
    if(k!==lastCap){
      capBox.innerHTML=txt.replace(/ByteKazi/g,'\u0001').replace(/[A-Za-z][A-Za-z0-9+.\-]*(?: [A-Za-z][A-Za-z0-9+.\-]*)*/g,m=>'<span class="lat">'+m+'</span>').replace(/\u0001/g,'<span class="bk"><b class="r">Byte</b><b class="c">Kazi</b></span>');
      lastCap=k;
    }
    capBox.style.display='block'; capBox.style.opacity=eo3(pc); capBox.style.transform=`translateY(${(1-eo3(pc))*10}px)`;
  }
  if(prog)prog.style.width=(clamp(t/D.total)*100)+'%';
  if(header&&D.headerFade!==false&&D.scenes.length){const L=D.scenes[D.scenes.length-1];const h0=L.sents&&L.sents.length?L.start+L.sents[L.sents.length-1].start-0.05:D.total-1.5;header.style.opacity=.6*(1-clamp((t-h0)/0.25));}
  o1.style.transform=`translate(${Math.sin(t*.25)*50}px,${Math.cos(t*.2)*40}px)`;
  o2.style.transform=`translate(${Math.cos(t*.22)*50}px,${Math.sin(t*.18)*40}px)`;
};
window.__seek(0);
document.fonts.ready.then(()=>{window.__seek(0);window.__ready=true;});
})();
