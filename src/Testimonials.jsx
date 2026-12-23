import {useState} from 'react';
import {Link} from 'react-router-dom';
import {CATS} from './data';
import {TESTIMONIALS,SHOW_SAMPLE_TESTIMONIALS} from './config';
import {useI18n} from './i18n';
import {Reveal} from './fx';

const L={
 en:{t1:'Real projects.',t2:'In our clients’ words.',p:'What business owners say after working with QYRIXX. Pick a service to filter.',all:'All',more:'Show more reviews',share:'Worked with us? Tell us how it went.',shareB:'Share your review'},
 ta:{t1:'உண்மையான திட்டங்கள்.',t2:'எங்கள் வாடிக்கையாளர்களின் வார்த்தைகளில்.',p:'QYRIXX உடன் வேலை செய்த பிறகு வணிக உரிமையாளர்கள் சொல்வது. வடிகட்ட ஒரு சேவையைத் தேர்வுசெய்க.',all:'அனைத்தும்',more:'மேலும் மதிப்புரைகள்',share:'எங்களுடன் வேலை செய்தீர்களா? எப்படி இருந்தது என்று சொல்லுங்கள்.',shareB:'உங்கள் மதிப்புரை'},
 hi:{t1:'असली प्रोजेक्ट्स।',t2:'हमारे क्लाइंट्स के शब्दों में।',p:'QYRIXX के साथ काम करने के बाद बिज़नेस ओनर्स क्या कहते हैं। फ़िल्टर करने के लिए सेवा चुनें।',all:'सभी',more:'और रिव्यू देखें',share:'हमारे साथ काम किया? बताइए कैसा रहा।',shareB:'अपना रिव्यू दें'}};

const initials=n=>n.replace(/^Dr\.\s*/,'').split(' ').map(w=>w[0]).slice(0,2).join('');
const Stars=({n})=><span className="tm-stars" aria-label={`${n} out of 5`}>{[1,2,3,4,5].map(i=><i key={i} className={i<=n?'on':''}>★</i>)}</span>;
const Quote=({q,hl})=>{if(!hl||!q.includes(hl))return <p className="tm-q">“{q}”</p>;const [a,b]=q.split(hl);return <p className="tm-q">“{a}<mark>{hl}</mark>{b}”</p>};

export function Testimonials(){
 const {lang,catName}=useI18n(),T=L[lang]||L.en;
 const list=TESTIMONIALS.filter(x=>!x.sample||SHOW_SAMPLE_TESTIMONIALS);
 const [f,setF]=useState(-1),[all,setAll]=useState(false);
 if(!list.length)return null;
 const cats=CATS.map((c,ci)=>({ci,n:list.filter(x=>x.cat===c.n).length})).filter(x=>x.n);
 const shown=list.filter(x=>f<0||x.cat===CATS[f].n),cut=all?shown:shown.slice(0,6);
 const link=x=>{const ci=CATS.findIndex(c=>c.n===x.cat),s=ci>=0&&CATS[ci].items.find(i=>i.n===x.svc);return ci<0?null:s?`/services/${CATS[ci].slug}/${s.slug}`:`/services/${CATS[ci].slug}`};
 return <section id="reviews" className="sec tm"><div className="w">
  <Reveal className="tm-h"><h2><span className="mt">{T.t1}</span><br/>{T.t2}</h2><p className="lead">{T.p}</p></Reveal>
  <Reveal delay={100}><div className="tm-f" role="group" aria-label={T.p}>
   <button type="button" aria-pressed={f<0} onClick={()=>{setF(-1);setAll(false)}}>{T.all}<small>{list.length}</small></button>
   {cats.map(({ci,n})=><button key={ci} type="button" aria-pressed={f===ci} onClick={()=>{setF(ci);setAll(false)}}>{catName(ci)}<small>{n}</small></button>)}</div></Reveal>
  <div className="tm-g" key={f}>{cut.map((x,i)=>{const to=link(x);return <article key={x.name} className={'tm-c'+(x.featured&&f<0?' feat':'')} style={{'--i':i}}>
   <div className="tm-top"><Stars n={x.stars}/>{to?<Link className="tm-tag" to={to}>{x.svc||x.cat}</Link>:<span className="tm-tag">{x.svc||x.cat}</span>}</div>
   <Quote q={x.q} hl={x.hl}/>
   <footer className="tm-by">{x.img?<img src={x.img} alt="" loading="lazy"/>:<span className="tm-av" aria-hidden="true">{initials(x.name)}</span>}
    <div><b>{x.name}</b><small>{x.role} · {x.org}</small></div></footer>
  </article>})}</div>
  {!all&&shown.length>6&&<div className="row ctr" style={{marginTop:26}}><button type="button" className="pill ol" onClick={()=>setAll(true)}>{T.more} ↓</button></div>}
  <Reveal className="tm-share"><p>{T.share}</p><Link className="pill" to="/contact" state={{msg:'My review of QYRIXX:\n\n'}}>{T.shareB} →</Link></Reveal>
 </div></section>;
}
