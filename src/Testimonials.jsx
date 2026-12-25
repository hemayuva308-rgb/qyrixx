import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {CATS} from './data';
import {TESTIMONIALS} from './config';
import {useI18n} from './i18n';
import {Reveal,reduce} from './fx';
import {FlipCard} from './motion';

const L={
 en:{t1:'Real projects.',t2:'In our clients’ words.',p:'What business owners say after working with QYRIXX. Pick a service to filter.',all:'All',more:'Show more reviews',share:'Worked with us? Tell us how it went.',shareB:'Share your review'},
 ta:{t1:'உண்மையான திட்டங்கள்.',t2:'எங்கள் வாடிக்கையாளர்களின் வார்த்தைகளில்.',p:'QYRIXX உடன் வேலை செய்த பிறகு வணிக உரிமையாளர்கள் சொல்வது. வடிகட்ட ஒரு சேவையைத் தேர்வுசெய்க.',all:'அனைத்தும்',more:'மேலும் மதிப்புரைகள்',share:'எங்களுடன் வேலை செய்தீர்களா? எப்படி இருந்தது என்று சொல்லுங்கள்.',shareB:'உங்கள் மதிப்புரை'},
 hi:{t1:'असली प्रोजेक्ट्स।',t2:'हमारे क्लाइंट्स के शब्दों में।',p:'QYRIXX के साथ काम करने के बाद बिज़नेस ओनर्स क्या कहते हैं। फ़िल्टर करने के लिए सेवा चुनें।',all:'सभी',more:'और रिव्यू देखें',share:'हमारे साथ काम किया? बताइए कैसा रहा।',shareB:'अपना रिव्यू दें'}};

const initials=n=>n.replace(/^Dr\.\s*/,'').split(' ').map(w=>w[0]).slice(0,2).join('');
const Stars=({n})=><span className="tm-stars" aria-label={`${n} out of 5`}>{[1,2,3,4,5].map(i=><i key={i} className={i<=n?'on':''}>★</i>)}</span>;
const Quote=({q,hl})=>{if(!hl||!q.includes(hl))return <p className="tm-q">“{q}”</p>;const [a,b]=q.split(hl);return <p className="tm-q">“{a}<mark>{hl}</mark>{b}”</p>};

/* Testimonials: a small stacked deck that fans out to both sides as you scroll (like a hand of playing cards).
   Each card flips on click to show the full review. On phones the cards sit in a swipeable row. */
export function Testimonials(){
 const {lang}=useI18n(),T=L[lang]||L.en,list=TESTIMONIALS,sec=useRef(null),cards=useRef([]);
 const link=x=>{const ci=CATS.findIndex(c=>c.n===x.cat),s=ci>=0&&CATS[ci].items.find(i=>i.n===x.svc);return ci<0?null:s?`/services/${CATS[ci].slug}/${s.slug}`:`/services/${CATS[ci].slug}`};
 useEffect(()=>{const el=sec.current;if(!el)return;const N=list.length,rows=2,per=Math.ceil(N/rows);let raf=0;
  const ease=x=>1-Math.pow(1-x,3);
  const upd=()=>{raf=0;const wide=innerWidth>760;
   cards.current.forEach(c=>c&&(c.style.transform=''));if(!wide)return;
   const r=el.getBoundingClientRect(),p=reduce()?1:Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
   const sx=Math.min(innerWidth*.5-170,600),gap=Math.min(innerHeight*.17,130);
   cards.current.forEach((c,i)=>{if(!c)return;const row=i%rows,j=Math.floor(i/rows),n=row?N-per:per,t=n>1?(j-(n-1)/2)/((n-1)/2):0;
    const e=ease(Math.max(0,Math.min(1,p*1.7-Math.abs(t)*.45-row*.1)));
    const x=t*sx*e,y=((row?1:-1)*gap+t*t*38)*e,rot=(1-e)*((i%5)-2)*4+e*t*13;
    c.style.transform=`translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;
    c.style.zIndex=String(100-Math.round(Math.abs(t)*20)+(row?0:30))});
   el.style.setProperty('--p',p.toFixed(3))};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);cancelAnimationFrame(raf)}},[list.length]);
 if(!list.length)return null;
 return <section id="reviews" className="tm tf" ref={sec}><div className="tf-stage">
  <div className="tf-h"><h2><span className="mt">{T.t1}</span> {T.t2}</h2><p>{T.p.split('.')[0]}. <span className="tf-hint">Tap a card to flip it.</span></p></div>
  <div className="tf-deck">{list.map((x,i)=>{const to=link(x),short=x.q.length>110?x.q.slice(0,105).replace(/\s+\S*$/,'')+'…':x.q;return <div key={x.name} ref={el=>cards.current[i]=el} className="tf-card" style={{'--i':i}}>
   <FlipCard label={'Review by '+x.name+', press to flip'}
    front={<div className={'tf-face'+(i%4===0?' blue':i%4===2?' dark':'')}><Stars n={x.stars}/><p className="tf-q">“{short}”</p>
     <footer className="tm-by">{x.img?<img src={x.img} alt="" loading="lazy"/>:<span className="tm-av" aria-hidden="true">{initials(x.name)}</span>}<div><b>{x.name}</b><small>{x.org}</small></div></footer></div>}
    back={<div className="tf-face back"><Quote q={x.q} hl={x.hl}/><div className="tf-meta"><small>{x.role} · {x.org}</small>{to?<Link className="tm-tag" to={to}>{x.svc||x.cat}</Link>:<span className="tm-tag">{x.svc||x.cat}</span>}</div></div>}/>
  </div>})}</div>
  <div className="tf-cta"><span>{T.share}</span><Link className="pill" to="/contact" state={{msg:'My review of QYRIXX:\n\n'}}>{T.shareB} →</Link></div>
 </div></section>;
}
