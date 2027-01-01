// usage: node engine/preview.js <episodeDir> [comma-separated scene numbers]
// Writes <ep>/prev/q{cover|N a|N z}.png : cover, each scene at 50% and 93%.
const {chromium}=require('playwright-core'); const fs=require('fs'); const path=require('path');
const ep=process.argv[2]; const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
function chrome(){ if(process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for(const p of ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser']) if(fs.existsSync(p)) return p;
  try{const e=chromium.executablePath(); if(fs.existsSync(e)) return e;}catch(e){} return undefined;}
(async()=>{
  const b=await chromium.launch({executablePath:chrome(),args:['--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('PAGE ERROR',e.stack));
  await p.goto('file://'+path.resolve(ep)+'/index.html'); await p.waitForFunction('window.__ready===true');
  const D=await p.evaluate('DATA'); fs.mkdirSync(ep+'/prev',{recursive:true});
  const T=[]; if(D.cover>0) T.push(['c',D.cover-0.2]);
  D.scenes.forEach(s=>{T.push([s.n+'a',s.start+s.dur*0.5]);T.push([s.n+'z',s.start+s.dur*0.93]);});
  for(const [n,t] of T){ if(only&&n!=='c'&&!only.includes(parseInt(n)))continue;
    await p.evaluate(t=>window.__seek(t),t); await p.screenshot({path:`${ep}/prev/q${n}.png`}); }
  await b.close();
})();
