// usage: node engine/render.js <episodeDir> <workerIndex> <workerCount> [startFrame]
const {chromium}=require('playwright-core');
const fs=require('fs');
const ep=process.argv[2]; const w=+process.argv[3]||0, W=+process.argv[4]||1, start=+process.argv[5]||0;
function chrome(){
  if(process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for(const p of ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser']) if(fs.existsSync(p)) return p;
  try{const e=chromium.executablePath(); if(fs.existsSync(e)) return e;}catch(e){}
  return undefined;
}
(async()=>{
  const b=await chromium.launch({executablePath:chrome(),args:['--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('PAGE ERROR',e.stack));
  await p.goto('file://'+require('path').resolve(ep)+'/index.html');
  await p.waitForFunction('window.__ready===true');
  const total=await p.evaluate('DATA.total'); const N=Math.ceil(total*30);
  fs.mkdirSync(ep+'/frames',{recursive:true});
  for(let f=start+w;f<N;f+=W){
    await p.evaluate(t=>window.__seek(t),f/30);
    await p.screenshot({path:`${ep}/frames/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
  }
  await b.close();
})();
