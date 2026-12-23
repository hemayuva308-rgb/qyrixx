/* Renders the service page videos (public/assets/videos/svc/<scene>.mp4 + .jpg poster) from tools/media/svc-scenes.html.
   Needs: the dev server running (npm run dev), Playwright with Chromium, and ffmpeg.
   Usage: node tools/media/render-services.cjs [http://localhost:5173] [scene-name ...] */
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const base=(process.argv[2]||'http://localhost:5173')+'/tools/media/svc-scenes.html',only=process.argv.slice(3),out=path.join(__dirname,'../../public/assets/videos/svc');
const FPS=25;
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:720},deviceScaleFactor:1});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(base,{waitUntil:'networkidle'});
 const names=(await p.evaluate(()=>window.SCENES)).filter(n=>!only.length||only.includes(n)),D=await p.evaluate(()=>window.DUR);
 for(const n of names){
  await p.evaluate(n=>window.load(n),n);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-vf','scale=800:600','-c:v','libx264','-preset','slow','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart','-an',`${out}/${n}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let f=0;f<FPS*D;f++){await p.evaluate(t=>window.render(t),f/FPS);ff.stdin.write(await p.screenshot({type:'jpeg',quality:92}))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));
  await p.evaluate(t=>window.render(t),D*.8);await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:78});
  console.log('video',n,errs.length?errs.splice(0).join(' | '):'');
 }
 await b.close()})();
