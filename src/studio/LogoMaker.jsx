/* Logo & brand maker (/app/logo). Type a business name -> 12 logo ideas -> customise -> preview brand kit ->
   pay (Razorpay) -> download clean files. Unpaid previews are watermarked canvases (see guard.js). */
import {useEffect,useMemo,useRef,useState} from 'react';
import {useAuth} from '../auth';
import {pay} from '../pay';
import {LOGO_PRICES} from '../config';
import {FONTS,PALETTES,LAYOUTS,INDUSTRIES,ICON_IDS,ALL_FONT_IDS,loadFonts,makeLogo,makeIcon,brandSheet,merch,MERCH,suggest,specKey,svgToPng} from './logogen';
import {useScreenGuard,drawGuarded} from './guard';
import {zip} from './zip';
import './logo.css';

const BUYS='qx-logo-buys';
const getBuys=()=>{try{return JSON.parse(localStorage.getItem(BUYS)||'{}')}catch{return {}}};
const inr=n=>'₹'+n.toLocaleString('en-IN');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'brand';

/* a watermarked preview of any SVG */
function Guarded({svg,className='',bg,mark=true,label}){
 const ref=useRef(null);
 useEffect(()=>{if(!svg||!ref.current)return;let on=true;const draw=()=>on&&drawGuarded(ref.current,svg,{bg,mark});draw();
  const ro=new ResizeObserver(draw);ro.observe(ref.current);return()=>{on=false;ro.disconnect()}},[svg,bg,mark]);
 return <canvas ref={ref} className={'lg-cv '+className} role="img" aria-label={label} draggable={false}/>;
}

export default function LogoMaker(){
 const {user}=useAuth();
 const [fonts,setFonts]=useState(null),[fontErr,setFontErr]=useState('');
 const [form,setForm]=useState({name:'',tagline:'',industry:'General'});
 const [base,setBase]=useState(null),[page,setPage]=useState(0),[sel,setSel]=useState(null),[view,setView]=useState('logo');
 const [buys,setBuys]=useState(getBuys),[st,setSt]=useState({}),[phone,setPhone]=useState('');
 const hidden=useScreenGuard(true);
 useEffect(()=>{loadFonts(ALL_FONT_IDS).then(setFonts,()=>setFontErr('Could not load the logo fonts. Please refresh the page.'))},[]);

 const ideas=useMemo(()=>base?suggest(base.name,base.industry,page).map(s=>({...s,name:base.name,tagline:base.tagline})):[],[base,page]);
 const svgOf=s=>{try{return makeLogo(s,fonts,'color').svg}catch(e){console.error(e);return ''}};
 const go=e=>{e.preventDefault();if(!form.name.trim())return;setBase({...form,name:form.name.trim().slice(0,28),tagline:form.tagline.trim().slice(0,40)});setPage(0);setSel(null)};
 const bought=sel&&buys[specKey(sel)];
 const upd=p=>setSel(s=>({...s,...p}));

 const buy=async item=>{
  setSt({busy:item});
  try{const r=await pay({item,brand:sel.name,name:user?.displayName||'',email:user?.email&&!user.demo?user.email:'',phone,note:`${FONTS.find(f=>f.id===sel.font)?.label} · ${PALETTES[sel.pal].n} · ${sel.icon} · ${sel.layout}`});
   const next={...getBuys(),[specKey(sel)]:{tier:item==='logo'&&bought?.tier!=='brandkit'?'logo':'brandkit',paymentId:r.paymentId,at:Date.now(),spec:sel}};
   localStorage.setItem(BUYS,JSON.stringify(next));setBuys(next);setSt({ok:'Payment received. Your files are ready to download.'});
  }catch(x){setSt({er:x.message})}};

 const download=async()=>{
  setSt({busy:'dl'});
  try{
   const s=sel,n=slug(s.name),files=[],add=async(name,svg,w,bg)=>{files.push({name:`${n}/${name}.svg`,data:svg});files.push({name:`${n}/${name}.png`,data:new Uint8Array(await (await svgToPng(svg,w,bg)).arrayBuffer())})};
   await add('logo-color',makeLogo(s,fonts,'color').svg,2400);
   await add('logo-black',makeLogo(s,fonts,'black').svg,2400);
   await add('logo-white',makeLogo(s,fonts,'white').svg,2400);
   await add('icon',makeIcon(s,fonts,1024),1024);
   const pal=PALETTES[s.pal],font=FONTS.find(f=>f.id===s.font);
   const info=`${s.name} — logo files\n\nColours\n  Primary ${pal.p}\n  Dark    ${pal.s}\n  Accent  ${pal.a}\n\nFonts (free for commercial use, SIL Open Font License)\n  Logo:    ${font.label} (fonts.google.com)\n  Tagline: Raleway Light\n\nFiles\n  logo-color: on white or light backgrounds\n  logo-black: one-colour printing, stamps\n  logo-white: on dark or photo backgrounds (transparent)\n  icon:       app icon, favicon, profile picture\n  .svg files scale to any size; .png files are 2400px wide.\n\nPayment ID: ${bought?.paymentId}\nMade with QYRIXX Logo & Brand Studio\n`;
   files.push({name:`${n}/README.txt`,data:info});
   if(bought?.tier==='brandkit'){
    const sheet=brandSheet(s,fonts);await add('brand-guide',sheet,3200);
    files.push({name:`${n}/social-profile.png`,data:new Uint8Array(await (await svgToPng(makeIcon(s,fonts,1080),1080)).arrayBuffer())});
    const cover=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 500" width="1500" height="500"><rect width="1500" height="500" fill="${pal.p}"/><circle cx="1300" cy="80" r="260" fill="${pal.a}" opacity=".25"/>${(()=>{const l=makeLogo(s,fonts,'white');const k=Math.min(900/l.w,300/l.h);return `<g transform="translate(${(1500-l.w*k)/2} ${(500-l.h*k)/2}) scale(${k})">${l.svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`})()}</svg>`;
    await add('social-cover',cover,1500);
    const card=(dark)=>{const l=makeLogo(s,fonts,dark?'white':'color');const k=Math.min(dark?640/l.w:420/l.w,dark?300/l.h:170/l.h);
     return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 600" width="1050" height="600"><rect width="1050" height="600" fill="${dark?pal.p:'#fff'}"/><g transform="translate(${dark?(1050-l.w*k)/2:80} ${dark?(600-l.h*k)/2:80}) scale(${k})">${l.svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${dark?'':`<rect x="80" y="420" width="120" height="8" rx="4" fill="${pal.a}"/>`}</svg>`};
    await add('business-card-front',card(true),2100);await add('business-card-back',card(false),2100);
    for(const [id] of MERCH)files.push({name:`${n}/merch/${id}.png`,data:new Uint8Array(await (await svgToPng(merch(id,s,fonts),1600)).arrayBuffer())});
    files.push({name:`${n}/colours.txt`,data:`Primary ${pal.p}\nDark ${pal.s}\nAccent ${pal.a}\nWhite #FFFFFF\n`});
   }
   const a=document.createElement('a');a.href=URL.createObjectURL(zip(files));a.download=`${n}-${bought?.tier==='brandkit'?'brand-kit':'logo'}.zip`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
   setSt({ok:'Downloaded. Check your Downloads folder.'});
  }catch(e){console.error(e);setSt({er:'Could not prepare the files. Please try again.'})}};

 if(fontErr)return <div className="lg"><p className="er">{fontErr}</p></div>;
 return <div className={'lg lg-guard'+(hidden?' hid':'')} onDragStart={e=>e.preventDefault()}>
  {hidden&&<div className="lg-shield" aria-hidden="true"><b>Preview hidden</b><span>Logo previews are protected. Buy the logo to download clean files.</span></div>}
  <header className="lg-hd">
   <span className="lg-k">Logo &amp; Brand Studio</span>
   <h1>Make a logo for your business</h1>
   <p>Type your business name. We design logo ideas instantly. Customise colours, fonts and icon, then buy the files you like.</p>
   <form className="lg-form" onSubmit={go}>
    <input aria-label="Business name" placeholder="Business name, e.g. Saffron Kitchen" maxLength={28} value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
    <input aria-label="Tagline (optional)" placeholder="Tagline (optional)" maxLength={40} value={form.tagline} onChange={e=>setForm(f=>({...f,tagline:e.target.value}))}/>
    <select aria-label="Industry" value={form.industry} onChange={e=>setForm(f=>({...f,industry:e.target.value}))}>{Object.keys(INDUSTRIES).map(k=><option key={k}>{k}</option>)}</select>
    <button className="pill" disabled={!fonts||!form.name.trim()}>{fonts?'Generate logos':'Loading…'}</button>
   </form>
  </header>

  {!sel&&Object.values(buys).some(b=>b.spec)&&<section className="lg-mine"><h2>My logos</h2><div className="lg-grid">{Object.values(buys).filter(b=>b.spec).sort((a,b)=>b.at-a.at).map(b=><button type="button" key={b.paymentId} className="lg-card" onClick={()=>{setSel(b.spec);setView('logo');setSt({})}}>
   <Guarded svg={svgOf(b.spec)} mark={false} label={b.spec.name}/><span>✓ {b.tier==='brandkit'?'Brand kit':'Logo'} · {b.spec.name}</span></button>)}</div></section>}

  {base&&!sel&&<section>
   <div className="lg-grid">{ideas.map((s,i)=><button type="button" key={specKey(s)+i} className="lg-card" style={{'--i':i}} onClick={()=>{setSel(s);setView('logo');setSt({});scrollTo({top:0,behavior:'smooth'})}}>
    <Guarded svg={svgOf(s)} label={'Logo idea '+(i+1)}/><span>{FONTS.find(f=>f.id===s.font)?.label} · {PALETTES[s.pal].n}</span></button>)}</div>
   <div className="lg-more"><button type="button" className="pill ol" onClick={()=>setPage(p=>p+1)}>More ideas ↻</button></div>
  </section>}

  {sel&&<section className="lg-ed">
   <div className="lg-stage">
    <div className="lg-tabs" role="tablist">{[['logo','Logo'],['dark','On dark'],['merch','Merch'],['kit','Brand kit preview']].map(([k,l])=><button type="button" role="tab" key={k} aria-selected={view===k} className={view===k?'on':''} onClick={()=>setView(k)}>{l}</button>)}</div>
    {view==='merch'?<div className="lg-merch">{MERCH.map(([id,l])=><figure key={id}><Guarded svg={merch(id,sel,fonts)} bg="#eef1f6" mark={bought?.tier!=='brandkit'} label={l}/><figcaption>{l}</figcaption></figure>)}</div>:
    <div className={'lg-big'+(view==='kit'?' kit':'')}>
     {view==='logo'&&<Guarded svg={svgOf(sel)} mark={!bought} label="Selected logo"/>}
     {view==='dark'&&<Guarded svg={makeLogo(sel,fonts,'white').svg} bg={PALETTES[sel.pal].p} mark={!bought} label="Logo on dark background"/>}
     {view==='kit'&&<Guarded svg={brandSheet(sel,fonts)} bg="#f6f7fb" mark={bought?.tier!=='brandkit'} label="Brand kit preview"/>}
    </div>}
    <button type="button" className="lg-back" onClick={()=>setSel(null)}>← All ideas</button>
   </div>

   <aside className="lg-side">
    <label className="lg-l">Name<input value={sel.name} maxLength={28} onChange={e=>upd({name:e.target.value})}/></label>
    <label className="lg-l">Tagline<input value={sel.tagline} maxLength={40} onChange={e=>upd({tagline:e.target.value})}/></label>
    <div className="lg-l">Layout<div className="lg-chips">{LAYOUTS.map(([k,l])=><button type="button" key={k} className={sel.layout===k?'on':''} onClick={()=>upd({layout:k})}>{l}</button>)}</div></div>
    <div className="lg-l">Font<div className="lg-chips">{FONTS.map(f=><button type="button" key={f.id} className={sel.font===f.id?'on':''} onClick={()=>upd({font:f.id,kase:undefined})}>{f.label}</button>)}</div></div>
    <div className="lg-l">Colours<div className="lg-pals">{PALETTES.map((p,i)=><button type="button" key={p.n} title={p.n} aria-label={p.n} aria-pressed={sel.pal===i} className={sel.pal===i?'on':''} onClick={()=>upd({pal:i})}><i style={{background:p.p}}/><i style={{background:p.a}}/><i style={{background:p.s}}/></button>)}</div></div>
    {sel.layout!=='word'&&<div className="lg-l">Icon<div className="lg-icons">{ICON_IDS.map(k=><button type="button" key={k} aria-label={k} aria-pressed={sel.icon===k} className={sel.icon===k?'on':''} onClick={()=>upd({icon:k})}><Guarded svg={makeIcon({...sel,icon:k},fonts,120)} mark={false} label={k}/></button>)}</div></div>}

    <div className="lg-buy">
     {bought?<>
      <p className="lg-paid">✓ Paid · {bought.tier==='brandkit'?'Brand kit':'Logo'} · {bought.paymentId}</p>
      <button type="button" className="pill lg-dl" onClick={download} disabled={st.busy==='dl'}>{st.busy==='dl'?'Preparing files…':'Download files (.zip)'}</button>
      {bought.tier!=='brandkit'&&<button type="button" className="pill ol" onClick={()=>buy('upgrade')} disabled={!!st.busy}>{st.busy==='upgrade'?'Opening…':`Upgrade to brand kit · ${inr(LOGO_PRICES.brandkit-LOGO_PRICES.logo)}`}</button>}
      <p className="lg-note">Changing the design makes a new logo; you only own the version you paid for.</p>
     </>:<>
      <label className="lg-l">Phone (for the receipt)<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/></label>
      <div className="lg-plans">
       <div className="lg-plan"><b>Logo</b><strong>{inr(LOGO_PRICES.logo)}</strong><ul><li>Colour, black &amp; white versions</li><li>SVG (any size) + PNG</li><li>App / profile icon</li><li>Full commercial rights</li></ul>
        <button type="button" className="pill" onClick={()=>buy('logo')} disabled={!!st.busy}>{st.busy==='logo'?'Opening…':'Buy logo'}</button></div>
       <div className="lg-plan pop"><em>Best value</em><b>Brand kit</b><strong>{inr(LOGO_PRICES.brandkit)}</strong><ul><li>Everything in Logo</li><li>Brand guide sheet</li><li>Business card front &amp; back</li><li>Social profile + cover</li><li>Merch mockups: T-shirt, bag, mug, ID card, cap, laptop, phone, notebook, bottle</li><li>Colour codes &amp; fonts</li></ul>
        <button type="button" className="pill" onClick={()=>buy('brandkit')} disabled={!!st.busy}>{st.busy==='brandkit'?'Opening…':'Buy brand kit'}</button></div>
      </div>
      <p className="lg-note">Secure payment by Razorpay: UPI, cards, net banking. Previews are watermarked; clean files unlock after payment.</p>
     </>}
     {st.er&&<p className="er" role="alert">{st.er}</p>}{st.ok&&<p className="lg-ok" role="status">{st.ok}</p>}
    </div>
   </aside>
  </section>}
 </div>;
}
