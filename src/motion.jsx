import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {CATS,totalServices} from './data';
import {useI18n} from './i18n';
import {reduce,Counter} from './fx';

/* Motion pieces for the site. All hand-written, no libraries. Every effect is switched off for
   people who ask their device for reduced motion, and the pointer effects only run with a mouse. */

const L={
 en:{allSvc:'See all services',nav:['Services','Demos','Product','Process','Reviews','FAQ'],sphT:'Everything you need,',sphT2:'under one roof.',sphP:'Drag the sphere or tap any service to open it.',
  cats:'Categories',svcs:'Services',langs:'Languages',dotL:'services, one team in Chennai',top:'Back to top'},
 ta:{allSvc:'அனைத்து சேவைகள்',nav:['சேவைகள்','டெமோ','தயாரிப்பு','செயல்முறை','மதிப்புரைகள்','கேள்விகள்'],sphT:'உங்களுக்குத் தேவையானது எல்லாம்,',sphT2:'ஒரே இடத்தில்.',sphP:'கோளத்தை இழுங்கள் அல்லது எந்த சேவையையும் தொட்டுத் திறக்கவும்.',
  cats:'பிரிவுகள்',svcs:'சேவைகள்',langs:'மொழிகள்',dotL:'சேவைகள், சென்னையில் ஒரே குழு',top:'மேலே செல்'},
 hi:{allSvc:'सभी सेवाएँ देखें',nav:['सेवाएँ','डेमो','प्रोडक्ट','प्रक्रिया','रिव्यू','सवाल'],sphT:'जो कुछ चाहिए,',sphT2:'सब एक जगह।',sphP:'गोले को खींचें या किसी सेवा पर टैप करके खोलें।',
  cats:'श्रेणियाँ',svcs:'सेवाएँ',langs:'भाषाएँ',dotL:'सेवाएँ, चेन्नई में एक टीम',top:'ऊपर जाएँ'}};
export const useL=()=>{const {lang}=useI18n();return L[lang]||L.en};
const fine=()=>typeof matchMedia!=='undefined'&&matchMedia('(pointer:fine)').matches;

/* runs fn once when the element first comes on screen */
function useOnScreen(ref,threshold=.25){
 const [on,setOn]=useState(false);
 useEffect(()=>{const el=ref.current;if(!el)return;
  if(!('IntersectionObserver' in window)){setOn(true);return}
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect()}},{threshold});io.observe(el);return()=>io.disconnect()},[]);
 return on;
}

/* ---------- 1. Headline: words rise out of a blur one by one. The first sentence is grey, the rest black ---------- */
export function SplitHeadline({text,className=''}){
 const m=text.match(/^(.+?[.!?।])\s+(.+)$/),parts=m?[[m[1],'mt'],[m[2],'']]:[[text,'']];
 let n=0;
 return <h1 className={'split '+className} aria-label={text}>{parts.map(([p,c],k)=><span key={k} className={'split-l '+c} aria-hidden="true">
  {p.split(' ').map((w,i)=><span key={i} className="split-w" style={{'--i':n++}}>{w}&nbsp;</span>)}</span>)}</h1>;
}

/* ---------- 2. Frame that starts tilted back in 3D and lies flat as you scroll ---------- */
export function TiltOnScroll({children,className=''}){
 const ref=useRef(null);
 useEffect(()=>{const el=ref.current;if(!el)return;
  if(reduce()){el.style.setProperty('--t',1);return}
  let raf=0;const upd=()=>{raf=0;const r=el.getBoundingClientRect(),h=innerHeight;el.style.setProperty('--t',Math.max(0,Math.min(1,(h-r.top)/(h*.75))).toFixed(3))};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);cancelAnimationFrame(raf)}},[]);
 return <div ref={ref} className={'tilt '+className}><div className="tilt-in">{children}</div></div>;
}

/* ---------- 3. Services globe (scroll-driven on desktop):
   scroll 0-35%: service names fly in from everywhere and form a turning globe in the centre
   scroll 35-60%: the globe glides to the left and stays; the text slides in on the right
   On phones the globe forms when it comes on screen and the text sits below it. ---------- */
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export function ServiceSphere(){
 const T=useL(),sec=useRef(null),box=useRef(null),intro=useRef(null),side=useRef(null),items=useRef([]);
 const list=CATS.flatMap((c,ci)=>c.items.map(s=>({s,c,ci}))).filter((_,i)=>i%2===0).slice(0,typeof innerWidth!=='undefined'&&innerWidth<600?28:52);
 useEffect(()=>{
  const S=sec.current,el=box.current;if(!S||!el)return;
  const N=list.length,pts=list.map((_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
  const start=pts.map(()=>{const a=Math.random()*6.283,d=1.6+Math.random()*1.6;return[Math.cos(a)*d*1.5,Math.sin(a)*d,(Math.random()-.5)*2]});
  const still=reduce(),wide=()=>innerWidth>900;
  let ax=.35,ay=0,vx=0,vy=.0035,drag=null,raf=0,vis=true,t0=0,seen=false;
  const io=new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(vis&&!seen){seen=true;t0=performance.now()}},{threshold:.15});io.observe(S);
  const down=e=>{drag={x:e.clientX,y:e.clientY}};
  const move=e=>{if(!drag)return;vy=(e.clientX-drag.x)*.0006;vx=(e.clientY-drag.y)*-.0006;ay+=vy*6;ax+=vx*6;drag={x:e.clientX,y:e.clientY}};
  const up=()=>{drag=null};
  el.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);
  const frame=now=>{raf=requestAnimationFrame(frame);if(!vis)return;
   let form,slide;
   if(still){form=1;slide=wide()?1:0}
   else if(wide()){const r=S.getBoundingClientRect(),tot=r.height-innerHeight,p=clamp(-r.top/Math.max(1,tot));form=ease(clamp(p/.35));slide=ease(clamp((p-.35)/.25))}
   else{form=ease(clamp((now-t0)/1800));slide=0}
   S.style.setProperty('--form',form.toFixed(3));S.style.setProperty('--slide',slide.toFixed(3));
   if(side.current)side.current.style.pointerEvents=slide>.6||!wide()?'auto':'none';
   if(!drag&&!still){vy+=(.0035-vy)*.02;vx*=.95;ay+=vy;ax+=vx}
   const R=el.clientWidth*(el.clientWidth<480?.36:.42),cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);
   pts.forEach(([x,y,z],i)=>{const n=items.current[i];if(!n)return;
    let X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cx-Z*sx;Z=y*sx+Z*cx;
    const [a,b,c]=start[i];X=a+(X-a)*form;Y=b+(Y-b)*form;Z=c+(Z-c)*form;
    const d=(Z+1.6)/2.6,sc=.55+d*.6;
    n.style.transform=`translate(-50%,-50%) translate3d(${(X*R).toFixed(1)}px,${(Y*R).toFixed(1)}px,0) scale(${sc.toFixed(3)})`;
    n.style.opacity=(clamp(d,.12,1)*(.25+.75*form)).toFixed(3);n.style.zIndex=Math.round(d*100);n.tabIndex=d>.55&&form>.9?0:-1});
  };
  raf=requestAnimationFrame(frame);
  return()=>{io.disconnect();cancelAnimationFrame(raf);el.removeEventListener('pointerdown',down);removeEventListener('pointermove',move);removeEventListener('pointerup',up)};
 },[]);
 return <section className="sph-sec" id="everything" ref={sec}><div className="sph-pin">
  <div className="sph-intro" ref={intro}><h2><span className="mt">{T.sphT}</span><br/>{T.sphT2}</h2></div>
  <div className="sph-stage"><div className="sph" ref={box}>
   {list.map(({s,c,ci},i)=><Link key={s.slug+ci} ref={n=>items.current[i]=n} className={'sph-i sc'+(ci%4)} to={`/services/${c.slug}/${s.slug}`} draggable="false">{s.n}</Link>)}
   <div className="sph-core" aria-hidden="true"/></div></div>
  <div className="sph-side" ref={side}>
   <span className="sph-k">QYRIXX</span>
   <h2><span className="mt">{T.sphT}</span> {T.sphT2}</h2><p className="lead">{T.sphP}</p>
   <ul className="sph-stats">
    <li><b><Counter to={CATS.length}/></b><span>{T.cats}</span></li>
    <li><b><Counter to={totalServices} suffix="+"/></b><span>{T.svcs}</span></li>
    <li><b><Counter to={3}/></b><span>{T.langs}</span></li></ul>
   <Link className="pill" to="/services">{T.allSvc} →</Link>
  </div>
 </div></section>;
}

/* ---------- shared canvas helper: dots sampled from text, fly in, run from the pointer ---------- */
function useDotText(canvasRef,{text,font,gap,size,colors,fit=.9,on}){
 useEffect(()=>{
  const cv=canvasRef.current;if(!cv||!on)return;
  const ctx=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);let dots=[],W=0,H=0,raf=0,mx=-1e4,my=-1e4,t0=performance.now();const still=reduce();
  const build=()=>{
   W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
   const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d');
   let fs=H*.92;c.font=`800 ${fs}px ${font}`;const w=c.measureText(text).width;if(w>W*fit){fs*=W*fit/w;c.font=`800 ${fs}px ${font}`}
   c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H/2+fs*.04);
   const d=c.getImageData(0,0,W,H).data,g=gap(W);dots=[];
   for(let y=0;y<H;y+=g)for(let x=0;x<W;x+=g)if(d[(y*W+x)*4+3]>128){const p=x/W;
    dots.push({hx:x,hy:y,x:Math.random()*W,y:Math.random()*H*1.4-H*.2,vx:0,vy:0,c:colors(p,Math.random()),r:size(g)*(.75+Math.random()*.5),dl:Math.random()*.5})}
  };
  build();
  const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  const mv=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;kick()},lv=()=>{mx=my=-1e4;kick()};
  if(fine()&&!still){cv.addEventListener('pointermove',mv);cv.addEventListener('pointerleave',lv)}
  const frame=now=>{
   const k=still?1:Math.min(1,(now-t0)/2200);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
   let moving=false;
   for(const p of dots){
    const kk=Math.max(0,Math.min(1,(k-p.dl*.4)/.6));
    if(still){p.x=p.hx;p.y=p.hy}else{
     const dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy,R=70;
     if(dd<R*R){const f=(1-Math.sqrt(dd)/R)*4;p.vx+=dx/Math.sqrt(dd||1)*f;p.vy+=dy/Math.sqrt(dd||1)*f}
     p.vx+=(p.hx-p.x)*.06*kk;p.vy+=(p.hy-p.y)*.06*kk;p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy;
     if(Math.abs(p.vx)+Math.abs(p.vy)>.05)moving=true}
    ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()}
   raf=!still&&(moving||k<1||mx>-1e3)?requestAnimationFrame(frame):0};
  raf=requestAnimationFrame(frame);
  let rt;const rs=()=>{clearTimeout(rt);rt=setTimeout(()=>{build();cancelAnimationFrame(raf);t0=performance.now()-2200;raf=requestAnimationFrame(frame)},150)};
  addEventListener('resize',rs);
  return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerleave',lv)};
 },[on,text]);
}

/* ---------- 4. Big number drawn in dots (the dots fly in, and part when the mouse comes near) ---------- */
const PALETTE=['#116dff','#8b5cf6','#38bdf8','#660016'];
export function DotNumber(){
 const T=useL(),wrap=useRef(null),cv=useRef(null),on=useOnScreen(wrap,.3),txt=Math.floor(totalServices/10)*10+'+';
 useDotText(cv,{text:txt,font:'Sora, system-ui, sans-serif',on,gap:W=>W<600?7:10,size:g=>g*.34,
  colors:(p,r)=>r<.1?PALETTE[Math.floor(r*40)]:`rgba(15,23,42,${(.14+r*.2).toFixed(2)})`});
 return <section className="sec tight dotn" ref={wrap} aria-label={`${totalServices}+ ${T.dotL}`}>
  <div className="w"><canvas ref={cv} className="dotn-c" aria-hidden="true"/><p className="dotn-l">{T.dotL}</p><span className="mouse" aria-hidden="true"><i/></span></div></section>;
}

/* ---------- 5. Two tilted ribbons with service names, running in opposite directions ---------- */
export function Ribbons({words}){
 const list=words||CATS.flatMap(c=>c.items.slice(0,3).map(s=>s.n));
 const Row=({rev})=><div className="rb-track" style={{'--dir':rev?'reverse':'normal'}}>{[0,1].map(g=><div key={g} className="rb-grp" aria-hidden={g===1}>{list.map((w,i)=><span key={i}>{w}<i>✦</i></span>)}</div>)}</div>;
 return <div className="ribbons" aria-hidden="true"><div className="rb a"><Row/></div><div className="rb b"><Row rev/></div></div>;
}

/* ---------- 6. Footer brand name made of particles ---------- */
export function ParticleBrand({text='QYRIXX'}){
 const wrap=useRef(null),cv=useRef(null),on=useOnScreen(wrap,.15);
 useDotText(cv,{text,font:'Sora, system-ui, sans-serif',on,fit:.96,gap:W=>W<600?4:6,size:g=>g*.32,
  colors:(p,r)=>p>.5?`rgba(${Math.round(17+p*60)},${Math.round(109-p*40)},255,${(.55+r*.45).toFixed(2)})`:`rgba(12,12,12,${(.35+r*.5).toFixed(2)})`});
 return <div className="pbrand" ref={wrap}><canvas ref={cv} aria-hidden="true"/></div>;
}

/* ---------- 7. Cursor: the QYRIXX Q logo follows the mouse and grows over links ---------- */
export function Cursor(){
 const el=useRef(null),[ok]=useState(()=>fine()&&!reduce());
 useEffect(()=>{if(!ok)return;
  let x=-100,y=-100,cx=x,cy=y,raf=0,shown=false,st='';
  const set=c=>{if(c!==st){st=c;if(el.current)el.current.className='cur-q'+(c?' '+c:'')}};
  const mv=e=>{x=e.clientX;y=e.clientY;if(!shown){shown=true;cx=x;cy=y;document.documentElement.classList.add('has-cur')}
   const t=e.target;set(t.closest?.('input,textarea,select,[contenteditable]')?'txt':t.closest?.('a,button,[role=tab],label,.sph,summary')?'big':'')};
  const lv=()=>{shown=false;document.documentElement.classList.remove('has-cur')};
  const dn=()=>el.current?.classList.add('down'),up=()=>el.current?.classList.remove('down');
  const tick=()=>{cx+=(x-cx)*.35;cy+=(y-cy)*.35;if(el.current)el.current.style.transform=`translate(${cx}px,${cy}px)`;raf=requestAnimationFrame(tick)};
  addEventListener('pointermove',mv,{passive:true});document.addEventListener('pointerleave',lv);addEventListener('pointerdown',dn);addEventListener('pointerup',up);raf=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',mv);document.removeEventListener('pointerleave',lv);removeEventListener('pointerdown',dn);removeEventListener('pointerup',up);document.documentElement.classList.remove('has-cur')}},[ok]);
 if(!ok)return null;
 return <div className="cur-q" ref={el} aria-hidden="true"><img src="/assets/logo.svg" alt=""/></div>;
}

/* ---------- 8. Floating pill that jumps to home page sections and lights up the one on screen ---------- */
const NAV_IDS=['services','demos','product','process','reviews','faq'];
export function SectionNav(){
 const T=useL(),{t}=useI18n(),[show,setShow]=useState(false),[act,setAct]=useState(-1),[have,setHave]=useState(NAV_IDS);
 useEffect(()=>{
  setHave(NAV_IDS.filter(id=>document.getElementById(id)));
  let raf=0;const upd=()=>{raf=0;const y=innerHeight*.4;let a=-1;
   NAV_IDS.forEach((id,i)=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<y)a=i});
   const f=document.querySelector('footer'),nearEnd=f&&f.getBoundingClientRect().top<innerHeight*.9;
   setAct(a);setShow(scrollY>innerHeight*.7&&!nearEnd)};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);cancelAnimationFrame(raf)}},[]);
 const go=id=>document.getElementById(id)?.scrollIntoView({behavior:reduce()?'auto':'smooth'});
 return <nav className={'snav'+(show?' on':'')} aria-label="Sections" aria-hidden={!show}>
  <button type="button" className="snav-top" onClick={()=>scrollTo({top:0,behavior:reduce()?'auto':'smooth'})} aria-label={T.top} tabIndex={show?0:-1}>↑</button>
  {NAV_IDS.map((id,i)=>have.includes(id)?<button key={id} type="button" className={i===act?'on':''} onClick={()=>go(id)} tabIndex={show?0:-1}>{T.nav[i]}</button>:null)}
  <Link className="snav-cta" to="/contact" tabIndex={show?0:-1}>{t('nav.start')} →</Link>
 </nav>;
}
