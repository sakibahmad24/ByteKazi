/* ByteKazi design system v2 components. Namespace: DS (no clashes with episode helpers). Icons: Phosphor duotone (MIT), injected as PH by build.py. */
const DS=(()=>{
  const C={cyan:'#22D3EE',coral:'#FF5A5F',gold:'#FFC857',mint:'#34D399',violet:'#A78BFA',white:'#F8FAFC',ink:'#0B1226'};
  const icon=(n,s=64,col='currentColor',tone=.34)=>`<svg width="${s}" height="${s}" viewBox="0 0 256 256" fill="currentColor" style="display:block;flex:none;color:${col}">${(PH[n]||'').replace(/opacity="0\.2"/g,`opacity="${tone}"`)}</svg>`;
  /* absolute box helper: at(fx,time,left,top,width,height,inner,extraAttrs) */
  const at=(fx,t,l,top,w,h,inner,x='')=>A(fx,t,`left:${l}px;top:${top}px;width:${w}px${h?`;height:${h}px`:''}`,inner,x);
  const text=(fx,t,top,html,cls='ds-title',style='',x='')=>A(fx,t,`left:0;top:${top}px;width:1080px;text-align:center;${style}`,`<div class="${cls}">${html}</div>`,x);
  const glass=(inner,tint,row)=>`<div class="ds-glass${tint?' tint':''}" style="--c:${tint||'#fff'}"><div class="ds-in${row?' row':''}">${inner}</div></div>`;
  const paper=(inner,row)=>`<div class="ds-paper"><div class="ds-in${row?' row':''}">${inner}</div></div>`;
  const orb=(n,s,col,ratio=.56)=>`<div class="ds-orb" style="--c:${col};width:${s}px;height:${s}px">${icon(n,s*ratio,'#fff',.45)}</div>`;
  const chip=(html,col)=>`<span class="ds-chip"${col?` style="background:linear-gradient(160deg,${col},color-mix(in srgb,${col} 70%,#000));color:#0B1020;border-color:rgba(255,255,255,.35)"`:''}>${html}</span>`;
  const mark=(html,t,col=C.gold)=>`<span class="hl" data-hl="${t}" style="--c:${col}">${html}</span>`;
  const count=(to,{pre='',suf='',dur=.9,bnd=false}={})=>`<span data-count="${to}" data-pre="${pre}" data-suf="${suf}" data-cd="${dur}"${bnd?' data-bn="1"':''}>${pre}0${suf}</span>`;
  /* cover: full frame, safe area y 269..1248 */
  const cover=({title,hook,icon:ic='sparkle',badgeIcon='question'})=>`
    ${A('spring',0.0,'left:405px;top:292px;width:270px;height:270px',orb(ic,270,C.cyan,.62),'data-d=".7" data-loop="float" data-amp="7"')}
    ${A('spring',0.15,'left:622px;top:280px',orb(badgeIcon,108,C.coral,.64),'data-d=".7" data-loop="wiggle" data-amp="4"')}
    ${A('rise',0.1,'left:0;top:588px;width:1080px;text-align:center',`<div class="ds-display" style="font-size:122px;white-space:nowrap">${title}</div>`,'data-d=".6"')}
    ${A('rise',0.35,'left:0;top:925px;width:1080px;text-align:center',`<div class="ds-title" style="font-size:60px;color:${C.gold}">${hook}</div>`,'data-d=".6"')}
    ${A('up',0.0,'left:0;top:1142px;width:1080px;display:flex;justify-content:center;align-items:center;gap:22px',`${badge(92)}<div style="font-family:INTER,HS,sans-serif;font-weight:800;font-size:70px;letter-spacing:-2px"><span class="r">Byte</span><span class="c">Kazi</span></div>`)}`;
  /* outro buttons row at local top */
  const buttons=(cap,top,off=0)=>[['heart','লাইক',C.coral],['paper-plane-tilt','শেয়ার',C.gold],['bell-ringing','সাবস্ক্রাইব',C.cyan]].map((b,i)=>A('spring',`${cap}+${(off+i*.14).toFixed(2)}`,`left:${105+i*290}px;top:${top}px;width:280px;height:118px`,
    `<div style="width:280px;height:118px;border-radius:60px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:${i==2?38:46}px;font-weight:700;color:#0B1020;background:linear-gradient(170deg,color-mix(in srgb,${b[2]} 70%,#fff),${b[2]});box-shadow:0 18px 40px color-mix(in srgb,${b[2]} 40%,transparent),inset 0 2px 0 rgba(255,255,255,.5)">${icon(b[0],52,'#0B1020',.25)}${b[1]}</div>`,'data-d=".7"')).join('');
  /* solid status disc: reads clearly at phone size */
  const status=(ok,s=100)=>`<div style="width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,${ok?'#5EEAB0,#0FA968':'#FF8A8E,#E5333A'});border:3px solid rgba(255,255,255,.55);box-shadow:0 10px 30px ${ok?'rgba(16,185,129,.55)':'rgba(239,68,68,.55)'}">${icon(ok?'check':'x',s*.58,'#fff',.2)}</div>`;
  /* dashed placeholder so a scene never starts half empty */
  const ghost=(l,top,w,h,t=0.1,out=null)=>A('fade',t,`left:${l}px;top:${top}px;width:${w}px;height:${h}px;border-radius:40px;border:3px dashed rgba(199,210,254,.22);background:rgba(255,255,255,.018)`,'',out!=null?`data-out="${out}"`:'');
  return {C,icon,status,ghost,at,text,glass,paper,orb,chip,mark,count,cover,buttons};
})();
