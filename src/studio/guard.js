/* Screenshot protection for unpaid logo previews.
   A web page cannot fully stop screenshots (phones and laptops take them at the system level), so we:
   1) draw previews on <canvas> with a QYRIXX watermark across the logo (screenshots are unusable),
   2) never put the clean logo in the page until it is paid for,
   3) hide previews when the window loses focus / the app switcher opens / screenshot keys are pressed,
   4) block right-click, drag, long-press save, text selection and printing. */
import {useEffect,useState} from 'react';
export function useScreenGuard(on=true){
 const [hidden,setHidden]=useState(false);
 useEffect(()=>{if(!on)return;let t;
  const flash=(ms=1800)=>{setHidden(true);clearTimeout(t);t=setTimeout(()=>setHidden(document.hidden||!document.hasFocus()),ms)};
  const vis=()=>document.hidden?(clearTimeout(t),setHidden(true)):flash(500);
  const blur=()=>{clearTimeout(t);setHidden(true)},focus=()=>flash(350);
  const key=e=>{
   if(e.key==='PrintScreen'||e.code==='PrintScreen'){flash(3000);try{navigator.clipboard.writeText('')}catch{}}
   if(e.key==='Meta'||e.key==='OS'||(e.metaKey&&e.shiftKey))flash(2500);/* Win+Shift+S, Cmd+Shift+3/4/5 */
   if((e.ctrlKey||e.metaKey)&&['p','s'].includes(e.key.toLowerCase())){e.preventDefault();flash()}
  };
  const touch=e=>{if(e.touches.length>=3)flash(2500)};/* three-finger screenshot gesture on many Android phones */
  const ctx=e=>{if(e.target.closest?.('.lg-guard'))e.preventDefault()};
  const before=()=>setHidden(true),after=()=>flash(300);
  document.addEventListener('visibilitychange',vis);addEventListener('blur',blur);addEventListener('focus',focus);
  addEventListener('keydown',key,true);addEventListener('keyup',key,true);addEventListener('touchstart',touch,{passive:true});
  document.addEventListener('contextmenu',ctx);addEventListener('beforeprint',before);addEventListener('afterprint',after);
  return()=>{clearTimeout(t);document.removeEventListener('visibilitychange',vis);removeEventListener('blur',blur);removeEventListener('focus',focus);
   removeEventListener('keydown',key,true);removeEventListener('keyup',key,true);removeEventListener('touchstart',touch);
   document.removeEventListener('contextmenu',ctx);removeEventListener('beforeprint',before);removeEventListener('afterprint',after)}},[on]);
 return hidden;
}
/* draw an SVG string onto a canvas, fitted, with the watermark on top */
export async function drawGuarded(cv,svg,{bg='#fff',pad=.08,mark=true}={}){
 const box=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),W=Math.max(1,Math.round(box.width*dpr)),H=Math.max(1,Math.round(box.height*dpr));
 if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 try{await img.decode()}catch{return}
 const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=bg;x.fillRect(0,0,W,H);
 const k=Math.min(W*(1-pad*2)/img.width,H*(1-pad*2)/img.height),w=img.width*k,h=img.height*k;
 x.drawImage(img,(W-w)/2,(H-h)/2,w,h);
 if(!mark)return;
 x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/7);
 const fs=Math.max(11,Math.round(Math.min(W,H)/11)),step=fs*2.4;
 x.font=`700 ${fs}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';
 for(let y=-H;y<H;y+=step)for(let i=-W;i<W;i+=fs*9){const o=(Math.round(y/step)%2)*fs*4.5;
  x.fillStyle='rgba(15,23,42,.16)';x.fillText('QYRIXX · PREVIEW',i+o,y);
  x.fillStyle='rgba(255,255,255,.28)';x.fillText('QYRIXX · PREVIEW',i+o+1.5,y+1.5)}
 x.strokeStyle='rgba(15,23,42,.10)';x.lineWidth=Math.max(1,fs/12);
 for(let y=-H;y<H;y+=step/2){x.beginPath();x.moveTo(-W,y);x.lineTo(W,y);x.stroke()}
 x.restore();
}
