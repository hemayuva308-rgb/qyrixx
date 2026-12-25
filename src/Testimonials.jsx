import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {CATS} from './data';
import {TESTIMONIALS} from './config';
import {useI18n} from './i18n';
import {Reveal,reduce} from './fx';

const L={
 en:{t1:'Real projects.',t2:'In our clients’ words.',p:'What business owners say after working with QYRIXX. Pick a service to filter.',all:'All',more:'Show more reviews',share:'Worked with us? Tell us how it went.',shareB:'Share your review'},
 ta:{t1:'உண்மையான திட்டங்கள்.',t2:'எங்கள் வாடிக்கையாளர்களின் வார்த்தைகளில்.',p:'QYRIXX உடன் வேலை செய்த பிறகு வணிக உரிமையாளர்கள் சொல்வது. வடிகட்ட ஒரு சேவையைத் தேர்வுசெய்க.',all:'அனைத்தும்',more:'மேலும் மதிப்புரைகள்',share:'எங்களுடன் வேலை செய்தீர்களா? எப்படி இருந்தது என்று சொல்லுங்கள்.',shareB:'உங்கள் மதிப்புரை'},
 hi:{t1:'असली प्रोजेक्ट्स।',t2:'हमारे क्लाइंट्स के शब्दों में।',p:'QYRIXX के साथ काम करने के बाद बिज़नेस ओनर्स क्या कहते हैं। फ़िल्टर करने के लिए सेवा चुनें।',all:'सभी',more:'और रिव्यू देखें',share:'हमारे साथ काम किया? बताइए कैसा रहा।',shareB:'अपना रिव्यू दें'}};

const initials=n=>n.replace(/^Dr\.\s*/,'').split(' ').map(w=>w[0]).slice(0,2).join('');
const Stars=({n})=><span className="tm-stars" aria-label={`${n} out of 5`}>{[1,2,3,4,5].map(i=><i key={i} className={i<=n?'on':''}>★</i>)}</span>;
const Quote=({q,hl})=>{if(!hl||!q.includes(hl))return <p className="tm-q">“{q}”</p>;const [a,b]=q.split(hl);return <p className="tm-q">“{a}<mark>{hl}</mark>{b}”</p>};

/* Testimonials: cards sit on a big wheel (like an arch of playing cards). When the section scrolls in, the
   cards open out from a tight bunch into the arch. Drag, use the arrows or tap a face below to turn the wheel;
   tap the middle card to flip it and read the full review. */
const wrap=(d,n)=>((d%n)+n+n/2)%n-n/2;
export function Testimonials(){
 const {lang}=useI18n(),T=L[lang]||L.en,list=TESTIMONIALS,N=list.length,sec=useRef(null),drag=useRef(null);
 const [act,setAct]=useState(0),[open,setOpen]=useState(reduce()?1:0),[dragging,setDragging]=useState(false),[flip,setFlip]=useState(-1),[narrow,setNarrow]=useState(false);
 const link=x=>{const ci=CATS.findIndex(c=>c.n===x.cat),s=ci>=0&&CATS[ci].items.find(i=>i.n===x.svc);return ci<0?null:s?`/services/${CATS[ci].slug}/${s.slug}`:`/services/${CATS[ci].slug}`};
 useEffect(()=>{const el=sec.current;if(!el)return;let raf=0;
  const upd=()=>{raf=0;setNarrow(innerWidth<760);if(reduce())return setOpen(1);const r=el.getBoundingClientRect();const run=r.height-innerHeight;setOpen(run>0?Math.max(0,Math.min(1,(-r.top)/(run*.8))):1)};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);cancelAnimationFrame(raf)}},[]);
 if(!N)return null;
 const R=narrow?1000:1500,STEP=narrow?11.5:8.2,e=open*open*(3-2*open),step=1.2+(STEP-1.2)*e,pxStep=R*STEP*Math.PI/180;
 const go=k=>{setFlip(-1);setAct(a=>Math.round(a)+k)};
 const down=ev=>{if(ev.button>0)return;drag.current={x:ev.clientX,a:act,moved:false};};
 const move=ev=>{const d=drag.current;if(!d)return;const dx=ev.clientX-d.x;if(Math.abs(dx)>6&&!d.moved){d.moved=true;setDragging(true);setFlip(-1);ev.currentTarget.setPointerCapture?.(ev.pointerId)}if(d.moved)setAct(d.a-dx/pxStep)};
 const up=()=>{const d=drag.current;drag.current=null;if(d?.moved){setDragging(false);setAct(a=>Math.round(a))}};
 return <section id="reviews" className={'tw'+(open<1?' opening':'')} ref={sec}><div className="tw-stage"><div className="w tw-h">
  <span className="tw-k">REAL CLIENTS, REAL WORDS</span>
  <h2><span>{T.t1}</span> {T.t2}</h2>
 </div>
 <div className={'tw-wheel'+(dragging?' drag':'')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
  style={{'--R':R+'px','--rise':((1-e)*160).toFixed(1)+'px'}} role="region" aria-roledescription="carousel" aria-label={T.t2}>
  {list.map((x,i)=>{const d=wrap(i-act,N),far=Math.abs(d),to=link(x);if(far>8)return null;
   const isAct=Math.round(wrap(i-act,N))===0;
   return <div key={x.name} className={'tw-card'+(isAct?' act':'')+(flip===i?' on':'')} aria-hidden={far>3}
    style={{transform:`translateY(var(--rise)) rotate(${(d*step).toFixed(2)}deg) scale(${isAct?1.04:1})`,opacity:Math.max(0,1-Math.max(0,far-5)*.35),zIndex:100-Math.round(far*4)}}
    onClick={()=>{if(drag.current?.moved)return;if(isAct)setFlip(f=>f===i?-1:i);else{setFlip(-1);setAct(a=>a+Math.round(d))}}}>
    <div className="tw-in">
     <div className="tw-f">
      <div className="tw-top"><span className="tw-ok">★ {x.stars}.0</span><span className="tw-lab">CLIENT REVIEW</span></div>
      <div className="tw-who">{x.img?<img src={x.img} alt="" loading="lazy"/>:<span className="tw-av" style={{'--h':(i*47)%360}}>{initials(x.name)}</span>}<div><b>{x.name}</b><small>{x.role} · {x.org}</small></div></div>
      <div className="tw-what"><small>PROJECT</small><b>{x.svc||x.cat}</b></div>
      <div className="tw-foot"><span>QYRIXX client</span><em>{isAct?'Tap to read ↻':'qx'}</em></div>
     </div>
     <div className="tw-b"><Quote q={x.q} hl={x.hl}/><div className="tw-foot"><span>{x.name}</span>{to?<Link to={to} onClick={e=>e.stopPropagation()}>{x.svc||x.cat} →</Link>:<em>{x.cat}</em>}</div></div>
    </div></div>})}
  <div className="tw-dial" style={{transform:`translateY(var(--rise))`}}>
   {list.map((x,i)=>{const d=wrap(i-act,N);return <button type="button" key={x.name} className={'tw-dot'+(Math.round(d)===0?' act':'')} aria-label={'Show review by '+x.name}
    style={{transform:`rotate(${(d*step*.5).toFixed(2)}deg)`,opacity:Math.abs(d)>8?0:1}} onClick={()=>{setFlip(-1);setAct(a=>a+Math.round(d))}}>
    <span style={{'--h':(i*47)%360}}>{x.img?<img src={x.img} alt=""/>:initials(x.name)}</span></button>})}
  </div>
  <div className="tw-nav"><button type="button" onClick={()=>go(-1)} aria-label="Previous review">←</button>
   <p>Drag or use the arrows to meet more clients.</p>
   <button type="button" className="wh" onClick={()=>go(1)} aria-label="Next review">→</button></div>
 </div>
 <div className="w tw-cta"><span>{T.share}</span><Link className="pill wh" to="/contact" state={{msg:'My review of QYRIXX:\n\n'}}>{T.shareB} →</Link></div>
 </div></section>;
}
