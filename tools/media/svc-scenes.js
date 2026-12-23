/* 27 short product videos for the service pages (3 per category), drawn in HTML and rendered
   frame by frame by tools/media/render-services.cjs. Every scene is a function of time t (0..D seconds),
   so the render is exact and repeatable. Names and figures in the scenes are made-up demo content. */
const D=7;
const S=document.getElementById('stage');
const $=h=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const k=(t,a,b)=>cl((t-a)/(b-a));
const ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const ek=(t,a,b)=>ez(k(t,a,b));
const lerp=(a,b,x)=>a+(b-a)*x;
const IMG=n=>`/assets/img/${n}.jpg`;
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function show(el,t,a,d=.4,dy=14,dx=0){const x=ek(t,a,a+d);el.style.opacity=x;el.style.transform=`translate(${(1-x)*dx}px,${(1-x)*dy}px)`}
function pop(el,t,a,d=.35){const x=ek(t,a,a+d);el.style.opacity=x;el.style.transform=`scale(${.85+.15*x})`}
function typed(el,txt,t,a,b,caret){const n=Math.round(txt.length*k(t,a,b));el.textContent=txt.slice(0,n)+(caret&&t>=a&&t<b+.4&&Math.floor(t*3)%2===0?'|':'')}
function num(el,to,t,a,b,f=n=>Math.round(n).toLocaleString('en-IN')){el.textContent=f(to*ek(t,a,b))}
const q=(r,s)=>r.querySelector(s),qa=(r,s)=>[...r.querySelectorAll(s)];

/* stage with soft colour blobs and a slow camera push-in */
function stage(c1,c2,c3='#f8fafc'){
 S.style.setProperty('--bg',`radial-gradient(110% 90% at 15% 0%,${c1},${c3} 55%),${c3}`);
 const cam=$('<div class="cam"></div>');
 cam.append($(`<div class="blob" style="left:-120px;top:-120px;width:420px;height:420px;background:${c1}"></div>`),$(`<div class="blob" style="right:-140px;bottom:-160px;width:480px;height:480px;background:${c2}"></div>`));
 S.append(cam);
 return {cam,tick:t=>{const x=ek(t,0,D);cam.style.transform=`scale(${1.0+.045*x}) translate(${-6*x}px,${-8*x}px)`}};
}
/* mouse pointer that moves between key points; [time,x,y,'click'] */
function cursor(root){
 const c=$('<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l15 11.2-6.6.9 3.9 7.3-2.7 1.4-3.8-7.4L4 20z" fill="#0f172a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'),r=$('<div class="ripple"></div>');
 root.append(r,c);
 const P=v=>{if(typeof v[1]!=='string')return [v[1],v[2]];const el=S.querySelector(v[1]);if(!el)return [480,360];const r=el.getBoundingClientRect(),c=root.getBoundingClientRect(),sc=c.width/root.offsetWidth;return [(r.x+r.width*.5-c.x)/sc-5,(r.y+r.height*.5-c.y)/sc-3]};
 return (t,keys)=>{let i=0;while(i<keys.length-1&&t>keys[i+1][0])i++;const a=keys[i],b=keys[Math.min(i+1,keys.length-1)];const x=b===a||t<a[0]?(t<a[0]?0:1):ek(t,a[0],b[0]);
  const [ax,ay]=P(a),[bx,by]=P(b),X=lerp(ax,bx,x),Y=lerp(ay,by,x),ck=keys.filter(z=>z[3]&&z[0]<=t).pop(),down=ck&&t-ck[0]<.14;
  c.style.transform=`translate(${X}px,${Y}px) scale(${down?.85:1})`;
  if(ck){const p=k(t,ck[0],ck[0]+.55),[cx,cy]=P(ck);r.style.left=cx+3+'px';r.style.top=cy+3+'px';r.style.opacity=p<1?1-p:0;r.style.transform=`scale(${.3+p})`}else r.style.opacity=0;
  return [X,Y]};
}
const lock='<svg width="12" height="12" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="#16a34a"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#16a34a" stroke-width="2.4"/></svg>';
function browser(cam,url,opts={}){
 const w=$(`<div class="win" style="${opts.style||''}"><div class="chrome"><span class="dots"><i></i><i></i><i></i></span><div class="url">${lock}<span class="u">${url}</span></div></div><div class="view"></div></div>`);
 cam.append(w);return {w,view:q(w,'.view'),url:q(w,'.u')};
}
function phone(cam,x,y,bg='#fff'){
 const p=$(`<div class="phone" style="left:${x}px;top:${y}px"><div class="scr" style="background:${bg}"><div class="notch"></div><div class="status"><span>9:41</span><span>●●● ▮</span></div><div class="app" style="position:absolute;top:44px;left:0;right:0;bottom:0;overflow:hidden"></div></div></div>`);
 cam.append(p);return {p,app:q(p,'.app')};
}
function admin(view,brand,items,on=0){
 view.append($(`<div class="side"><div class="lg"><i></i>${brand}</div>${items.map((x,i)=>`<div class="it${i===on?' on':''}">${x}</div>`).join('')}</div>`));
 const m=$('<div class="main"></div>');view.append(m);return m;
}
const spark=(w,h,pts,col='#116dff',fill=true)=>{const mx=Math.max(...pts),mn=Math.min(...pts),d=pts.map((v,i)=>`${i?'L':'M'}${(i/(pts.length-1)*w).toFixed(1)} ${(h-(v-mn)/(mx-mn||1)*h*.9-h*.05).toFixed(1)}`).join(' ');
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${fill?`<path class="ar" d="${d} L${w} ${h} L0 ${h}Z" fill="${col}" opacity=".12"/>`:''}<path class="ln" d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
function drawPath(svg,t,a,b){const p=q(svg,'.ln');if(!p)return;const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-ek(t,a,b));const ar=q(svg,'.ar');if(ar)ar.style.opacity=.12*ek(t,b-.3,b+.3)}
const check='<svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ======================= scenes ======================= */
const SC={};

/* ---------- Website Development ---------- */
SC['website-development-1']=()=>{ // online store: scroll, add to cart, checkout
 const {cam,tick}=stage('#fde2e4','#e0e7ff','#fff7f7'),{view}=browser(cam,'velvetique.in/shop');
 const pg=$(`<div class="page">
  <div class="ph" style="height:520px;background-image:url(${IMG('velvetique')});background-size:860px auto;background-position:0 0"></div>
  <div style="padding:28px 34px 40px;background:#fff"><div class="row"><div class="h1">Bestsellers</div><span class="sp"></span><span class="pill">Free shipping over ₹999</span></div>
   <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:16px">${[['velvetique','-830px -330px','Radiant Serum','₹1,299'],['mamonde','-660px -220px','Glow Mist','₹849'],['velvetique','-1000px -360px','Night Cream','₹1,099'],['mamonde','-820px -160px','Flora Toner','₹699']].map(([im,pos,n,p],i)=>`
    <div class="card pc" style="padding:10px"><div class="ph" style="height:150px;border-radius:10px;background-image:url(${IMG(im)});background-size:1350px auto;background-position:${pos}"></div>
     <div class="b" style="margin-top:10px">${n}</div><div class="row" style="margin-top:4px"><span class="mut">${p}</span><span class="sp"></span><span class="pill y">★ 4.${8-i}</span></div>
     <div class="btn add" style="width:100%;margin-top:10px;height:32px">Add to cart</div></div>`).join('')}</div></div></div>`);
 const hd=$(`<div style="position:absolute;top:0;left:0;right:0;height:52px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border-bottom:1px solid #f1f5f9;display:flex;align-items:center;padding:0 26px;gap:22px;z-index:5;font-weight:600"><span style="font:700 18px Georgia,serif;letter-spacing:.08em">VELVETIQUE</span><span class="mut sm">Skincare</span><span class="mut sm">Bodycare</span><span class="mut sm">Gifts</span><span class="sp"></span><span class="cart" style="position:relative">🛍<b class="badge" style="position:absolute;top:-8px;right:-12px;background:#e11d48;color:#fff;font-size:10px;width:17px;height:17px;border-radius:50%;display:grid;place-items:center">0</b></span></div>`);
 const drawer=$(`<div class="drw" style="position:absolute;top:0;right:0;bottom:0;width:320px;background:#fff;box-shadow:-20px 0 50px rgba(15,23,42,.18);z-index:9;padding:22px"><div class="h1">Your cart</div><div class="row card" style="margin-top:16px"><div class="ph" style="width:64px;height:64px;border-radius:10px;background-image:url(${IMG('mamonde')});background-size:900px auto;background-position:-440px -150px"></div><div><div class="b">Glow Mist</div><div class="mut sm">Qty 1</div></div><span class="sp"></span><b>₹849</b></div>
  <div class="row" style="margin-top:18px"><span class="mut">Subtotal</span><span class="sp"></span><b>₹849</b></div><div class="row"><span class="mut">Shipping</span><span class="sp"></span><b style="color:#16a34a">Free</b></div><div class="btn" style="width:100%;margin-top:20px;height:44px">Checkout · ₹849</div><div class="mut xs" style="text-align:center;margin-top:10px">UPI · Cards · Net banking</div></div>`);
 const toast=$(`<div class="toast" style="left:50%;bottom:24px;margin-left:-90px">${check} Added to cart</div>`);
 view.append(pg,hd,drawer,toast);const cur=cursor(cam),badge=q(hd,'.badge'),btn=qa(pg,'.add')[1];
 return t=>{tick(t);pg.style.transform=`translateY(${-470*ek(t,1.1,2.5)}px)`;
  btn.style.background=t>3.4?'#16a34a':'';btn.textContent=t>3.4?'✓ Added':'Add to cart';badge.textContent=t>3.45?'1':'0';badge.style.transform=`scale(${1+.5*Math.max(0,1-Math.abs(t-3.55)*6)})`;
  show(toast,t,3.45,.3);if(t>4.6)toast.style.opacity=1-k(t,4.6,4.9);
  drawer.style.transform=`translateX(${(1-ek(t,4.75,5.25))*340}px)`;
  cur(t,[[0,640,560],[1,640,560],[2.7,'.pc:nth-child(2) .add'],[3.35,'.pc:nth-child(2) .add','','click'],[4.2,'.cart'],[4.65,'.cart','','click'],[5.6,'.drw .btn'],[6.1,'.drw .btn','','click'],[7,'.drw .btn']])};
};
SC['website-development-2']=()=>{ // restaurant: menu, booking form
 const {cam,tick}=stage('#ffedd5','#fde68a','#fffaf2'),{view}=browser(cam,'saffronkitchen.in');
 const pg=$(`<div class="page"><div class="ph" style="height:560px;background-image:url(${IMG('bakery')});background-size:860px auto"></div>
  <div style="padding:30px 36px;background:#fffaf2;display:grid;grid-template-columns:1.1fr .9fr;gap:30px">
   <div><div class="h1" style="font-family:Georgia,serif;font-size:26px">Today's menu</div>${[['Butter croissant','Flaky, baked at 6 am','₹120'],['Masala chai','Ginger, cardamom, fresh milk','₹60'],['Almond danish','Toasted almonds, custard','₹160'],['Sourdough loaf','48-hour ferment','₹240']].map(([n,d,p])=>`<div class="row mi" style="padding:14px 0;border-bottom:1px dashed #e7d9c4"><div><div class="b">${n}</div><div class="mut sm">${d}</div></div><span class="sp"></span><b style="color:#9a3412">${p}</b></div>`).join('')}</div>
   <div class="card" style="padding:20px"><div class="b" style="font-size:17px">Book a table</div>
    <div class="mut xs" style="margin-top:12px">Name</div><div class="card f1" style="padding:9px 12px;margin-top:4px;min-height:38px"></div>
    <div class="row" style="margin-top:10px"><div style="flex:1"><div class="mut xs">Date</div><div class="card f2" style="padding:9px 12px;margin-top:4px;min-height:38px"></div></div><div style="width:90px"><div class="mut xs">Guests</div><div class="card f3" style="padding:9px 12px;margin-top:4px;min-height:38px"></div></div></div>
    <div class="btn bk" style="width:100%;margin-top:16px;height:42px;background:#9a3412">Book a table</div>
    <div class="ok row" style="margin-top:12px;color:#15803d;font-weight:600;opacity:0">${check} Table booked · confirmation sent</div></div></div></div>`);
 view.append(pg);const cur=cursor(cam),mi=qa(pg,'.mi');
 return t=>{tick(t);pg.style.transform=`translateY(${-500*ek(t,.9,2.2)}px)`;mi.forEach((m,i)=>show(m,t,1.8+i*.12,.35,0,-20));
  typed(q(pg,'.f1'),'Ananya R',t,2.7,3.3,1);typed(q(pg,'.f2'),'Sat, 14 Dec · 7:30 pm',t,3.5,4.3,1);typed(q(pg,'.f3'),'4',t,4.5,4.6,1);
  q(pg,'.bk').style.background=t>5.2?'#15803d':'#9a3412';q(pg,'.bk').innerHTML=t>5.2?check+' Booked':'Book a table';show(q(pg,'.ok'),t,5.3,.4,6);
  cur(t,[[0,500,600],[2.4,'.f1'],[2.6,'.f1','','click'],[3.3,'.f2'],[3.45,'.f2','','click'],[4.3,'.f3'],[4.45,'.f3','','click'],[4.9,'.bk'],[5.15,'.bk','','click'],[7,'.bk']])};
};
SC['website-development-3']=()=>{ // live coding: editor + preview update
 const {cam,tick}=stage('#dbeafe','#ede9fe','#f5f7ff'),{view}=browser(cam,'localhost:5173');
 const lines=[['<span class="k">export default function</span> <span class="f">Hero</span>() {'],['  <span class="k">return</span> &lt;<span class="t">section</span> className=<span class="s">"hero"</span>&gt;'],['    &lt;<span class="t">h1</span>&gt;Fresh coffee, roasted daily&lt;/<span class="t">h1</span>&gt;'],['    &lt;<span class="t">p</span>&gt;Small-batch beans from Coorg.&lt;/<span class="t">p</span>&gt;'],['    &lt;<span class="t">Button</span> tone=<span class="s">"amber"</span>&gt;Order now&lt;/<span class="t">Button</span>&gt;'],['    &lt;<span class="t">img</span> src=<span class="s">"/beans.jpg"</span> /&gt;'],['  &lt;/<span class="t">section</span>&gt;'],['}'],[''],['<span class="cm">/* hero.css */</span>'],['.hero { <span class="f">background</span>: <span class="s">#1c1917</span>; }']];
 const ed=$(`<div style="position:absolute;left:0;top:0;bottom:0;width:470px" class="code"><div class="row" style="padding:0 14px 10px;gap:16px;color:#94a3b8;font-size:12px;border-bottom:1px solid #1e293b;margin-bottom:8px"><span style="color:#fff">Hero.jsx</span><span>hero.css</span><span>App.jsx</span></div>${lines.map((l,i)=>`<div class="cl" style="white-space:pre"><span class="ln">${i+1}</span><span class="tx">${l[0]}</span></div>`).join('')}</div>`);
 const pv=$(`<div style="position:absolute;left:470px;right:0;top:0;bottom:0;background:#fafaf9;transition:none"><div style="padding:16px 22px" class="row"><b>Kaapi Co.</b><span class="sp"></span><span class="mut sm">Shop</span><span class="mut sm">Visit</span></div>
  <div style="padding:20px 26px"><h1 class="h" style="font:800 34px/1.1 Inter;letter-spacing:-.03em;opacity:0">Fresh coffee, roasted daily</h1><p class="p mut" style="margin-top:10px;opacity:0">Small-batch beans from Coorg.</p><div class="btn bt" style="margin-top:16px;background:#d97706;opacity:0">Order now</div>
  <div class="ph im" style="margin-top:20px;height:190px;border-radius:16px;background-image:url(${IMG('bakery')});background-size:760px auto;background-position:-380px -60px;opacity:0"></div></div>
  <div class="hmr pill g" style="position:absolute;right:14px;bottom:14px;opacity:0">● hot reload · 38 ms</div></div>`);
 view.append(ed,pv);const cl_=qa(ed,'.cl');
 return t=>{tick(t);cl_.forEach((c,i)=>{const a=.2+i*.42;c.style.opacity=t>=a?1:0;const tx=q(c,'.tx');tx.style.clipPath=`inset(0 ${100-100*k(t,a,a+.38)}% 0 0)`});
  const ap=(i)=>.2+i*.42+.4;show(q(pv,'.h'),t,ap(2),.3);show(q(pv,'.p'),t,ap(3),.3);pop(q(pv,'.bt'),t,ap(4),.3);show(q(pv,'.im'),t,ap(5),.4);
  const dark=k(t,ap(10),ap(10)+.3);pv.style.background=`rgb(${lerp(250,28,dark)},${lerp(250,25,dark)},${lerp(249,23,dark)})`;pv.style.color=dark>.5?'#fafaf9':'#0f172a';
  q(pv,'.hmr').style.opacity=(t>ap(4)&&t<ap(4)+.8)||(t>ap(10))?1:0};
};

/* ---------- UI/UX & Branding ---------- */
function designTool(cam,file){
 const {view}=browser(cam,'design · '+file);
 view.append($(`<div style="position:absolute;inset:0;background:#e5e7eb"></div>`));
 view.append($(`<div style="position:absolute;left:0;top:0;bottom:0;width:180px;background:#fff;border-right:1px solid #e5e7eb;padding:14px;font-size:12px"><div class="b sm">Layers</div>${['Frame · Logo','Mark','Check','Wordmark','Background'].map((x,i)=>`<div class="row" style="padding:7px 4px;color:${i===1?'#116dff':'#334155'}"><span style="width:10px;height:10px;border:1.5px solid currentColor;border-radius:3px"></span>${x}</div>`).join('')}<div class="b sm" style="margin-top:16px">Assets</div><div class="grid" style="grid-template-columns:1fr 1fr;margin-top:8px;gap:6px">${'<div style="height:40px;border-radius:8px;background:#f1f5f9"></div>'.repeat(6)}</div></div>`));
 const insp=$(`<div style="position:absolute;right:0;top:0;bottom:0;width:190px;background:#fff;border-left:1px solid #e5e7eb;padding:14px;font-size:12px"><div class="b sm">Design</div><div class="row mut" style="margin-top:10px">W <b class="w" style="color:#0f172a">320</b> H <b style="color:#0f172a">320</b></div><div class="b sm" style="margin-top:16px">Fill</div><div class="row" style="margin-top:8px;flex-wrap:wrap;gap:8px" class="sw">${['#116dff','#8b5cf6','#e11d48','#0f766e','#f59e0b','#0f172a'].map(c=>`<i class="swc" style="width:24px;height:24px;border-radius:7px;background:${c};display:inline-block"></i>`).join('')}</div><div class="hex mono" style="margin-top:10px">#116DFF</div><div class="b sm" style="margin-top:16px">Text</div><div class="mut" style="margin-top:6px">Inter · Bold · 44</div></div>`);
 view.append(insp);return {view,insp};
}
SC['ui-ux-and-branding-1']=()=>{ // logo construction
 const {cam,tick}=stage('#ede9fe','#dbeafe','#faf8ff'),{view,insp}=designTool(cam,'Nova brand.fig');
 const art=$(`<div style="position:absolute;left:250px;top:70px;width:380px;height:440px;background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.08)"><div class="mut xs" style="position:absolute;top:-20px;left:0">Logo · 380 × 440</div>
  <svg width="380" height="300" viewBox="0 0 380 300"><circle class="c1" cx="190" cy="150" r="92" fill="none" stroke="#116dff" stroke-width="22" stroke-linecap="round"/><path class="c2" d="M150 152 l30 30 l62 -70" fill="none" stroke="#8b5cf6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
   <g class="guides" stroke="#f472b6" stroke-width="1" stroke-dasharray="4 4"><line x1="0" y1="150" x2="380" y2="150"/><line x1="190" y1="0" x2="190" y2="300"/></g></svg>
  <div class="wm" style="text-align:center;font:800 54px Inter;letter-spacing:.18em;color:#0f172a"></div><div class="tg mut" style="text-align:center;letter-spacing:.3em;font-size:12px;opacity:0">STUDIO</div></div>`);
 view.append(art);const cur=cursor(cam),c1=q(art,'.c1'),c2=q(art,'.c2'),L1=c1.getTotalLength(),L2=c2.getTotalLength();
 return t=>{tick(t);c1.style.strokeDasharray=L1;c1.style.strokeDashoffset=L1*(1-ek(t,.4,1.6));c2.style.strokeDasharray=L2;c2.style.strokeDashoffset=L2*(1-ek(t,1.5,2.3));
  q(art,'.guides').style.opacity=t<2.6?1:1-k(t,2.6,3);typed(q(art,'.wm'),'NOVA',t,2.6,3.4,1);show(q(art,'.tg'),t,3.4,.4);
  const col=t>4.6?'#e11d48':t>3.9?'#0f766e':'#116dff';c1.style.stroke=col;q(insp,'.hex').textContent=col.toUpperCase();
  c2.style.stroke=t>5.4?'#0f172a':'#8b5cf6';
  cur(t,[[0,420,300],[1.6,440,240],[2.5,480,560],[3.6,'.swc:nth-child(4)'],[3.9,'.swc:nth-child(4)','','click'],[4.4,'.swc:nth-child(3)'],[4.6,'.swc:nth-child(3)','','click'],[5.2,'.swc:nth-child(6)'],[5.4,'.swc:nth-child(6)','','click'],[7,700,400]])};
};
SC['ui-ux-and-branding-2']=()=>{ // app screens with components snapping in + prototype links
 const {cam,tick}=stage('#dbeafe','#fce7f3','#f8fafc'),{view}=designTool(cam,'Fitly app · UI.fig');
 const fr=[0,1,2].map(i=>$(`<div class="fr" style="position:absolute;left:${215+i*155}px;top:80px;width:140px;height:290px;background:#fff;border-radius:16px;box-shadow:0 10px 26px rgba(0,0,0,.1);padding:12px;overflow:hidden"><div class="mut xs" style="position:absolute;top:-18px;left:0">${['Home','Workout','Progress'][i]}</div></div>`));
 fr.forEach(f=>view.append(f));
 const parts=[[0,'<div style="height:16px;width:70%;border-radius:5px;background:#0f172a"></div>'],[0,'<div style="height:70px;margin-top:10px;border-radius:12px;background:linear-gradient(135deg,#116dff,#8b5cf6)"></div>'],[0,'<div class="row" style="margin-top:10px;gap:6px"><div style="flex:1;height:44px;border-radius:10px;background:#f1f5f9"></div><div style="flex:1;height:44px;border-radius:10px;background:#f1f5f9"></div></div>'],
  [1,'<div style="height:110px;border-radius:12px;background-image:url(/assets/img/caras.jpg);background-size:500px auto;background-position:-280px -40px"></div>'],[1,'<div style="height:12px;width:80%;border-radius:4px;background:#0f172a;margin-top:10px"></div><div style="height:8px;width:60%;border-radius:4px;background:#cbd5e1;margin-top:6px"></div>'],[1,'<div class="drop" style="height:34px;margin-top:12px;border-radius:10px;background:#116dff"></div>'],
  [2,'<svg width="116" height="116" viewBox="0 0 116 116" style="display:block;margin:6px auto"><circle cx="58" cy="58" r="46" stroke="#eef2f7" stroke-width="12" fill="none"/><circle class="ring" cx="58" cy="58" r="46" stroke="#22c55e" stroke-width="12" fill="none" stroke-linecap="round" transform="rotate(-90 58 58)"/></svg>'],[2,'<div style="height:50px;border-radius:10px;background:#f1f5f9;margin-top:8px"></div>']];
 const els=parts.map(([f,h])=>{const e=$(`<div>${h}</div>`);fr[f].append(e);return e});
 const drag=$('<div style="position:absolute;width:116px;height:34px;border-radius:10px;background:#116dff;box-shadow:0 12px 24px rgba(17,109,255,.4);z-index:30;opacity:0"></div>');view.append(drag);
 const links=$(`<svg style="position:absolute;left:0;top:0;pointer-events:none" width="860" height="580"><path class="l1" d="M355 200 C 365 200, 362 160, 370 160" stroke="#116dff" stroke-width="2" fill="none"/><path class="l2" d="M510 330 C 520 330, 515 200, 525 200" stroke="#116dff" stroke-width="2" fill="none"/></svg>`);view.append(links);
 const cur=cursor(cam),ring=q(view,'.ring'),RL=2*Math.PI*46,drop=q(view,'.drop');
 return t=>{tick(t);els.forEach((e,i)=>{if(i===5)return;show(e,t,.3+i*.35,.35)});
  const dg=ek(t,3.2,4.1);drag.style.opacity=t>3.1&&t<4.15?1:0;drag.style.left=lerp(20,381,dg)+'px';drag.style.top=lerp(330,302,dg)+'px';drop.style.opacity=t>4.1?1:0;
  ring.style.strokeDasharray=RL;ring.style.strokeDashoffset=RL*(1-.78*ek(t,4.3,5.3));
  qa(links,'path').forEach((p,i)=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-ek(t,5.3+i*.5,5.8+i*.5))});
  cur(t,[[0,500,500],[2.9,90,420],[3.15,90,420,'click'],[4.1,450,438],[4.6,560,520],[7,560,520]])};
};
SC['ui-ux-and-branding-3']=()=>{ // brand board
 const {cam,tick}=stage('#fef3c7','#e0e7ff','#fffdf7');
 const board=$(`<div style="position:absolute;left:60px;top:60px;width:840px;height:600px;border-radius:20px;background:#fff;box-shadow:0 40px 90px rgba(15,23,42,.22);padding:28px;display:grid;grid-template-columns:1.1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px">
  <div class="bx" style="grid-row:span 2;border-radius:16px;background:#0f172a;color:#fff;padding:26px;position:relative;overflow:hidden"><div class="xs" style="letter-spacing:.2em;opacity:.6">BRAND GUIDE · 2025</div><div style="font:800 64px/1 Inter;margin-top:120px;letter-spacing:-.03em">Terra<span style="color:#f59e0b">.</span></div><div style="opacity:.7;margin-top:10px">Organic grocery · Chennai</div><div style="position:absolute;right:-60px;bottom:-60px;width:240px;height:240px;border-radius:50%;background:#f59e0b;opacity:.9"></div></div>
  <div class="bx" style="border-radius:16px;border:1px solid #e2e8f0;padding:16px"><div class="b sm">Colour</div><div class="row" style="margin-top:12px;gap:8px">${['#0f172a','#f59e0b','#65a30d','#fef3c7','#ffffff'].map(c=>`<div class="sw" style="flex:1"><div style="height:86px;border-radius:12px;background:${c};border:1px solid #e2e8f0"></div><div class="mono xs mut" style="margin-top:6px">${c.slice(1).toUpperCase()}</div></div>`).join('')}</div></div>
  <div class="bx" style="border-radius:16px;border:1px solid #e2e8f0;padding:16px"><div class="b sm">Type</div><div style="font:800 58px/1 Inter;margin-top:10px">Aa</div><div class="mut sm" style="margin-top:8px">Inter · Display 800<br>Body 400 · 16/24</div></div>
  <div class="bx" style="border-radius:16px;background:#fef3c7;display:grid;place-items:center;position:relative"><div class="bc" style="width:190px;height:110px;border-radius:10px;background:#0f172a;color:#fff;padding:14px;box-shadow:0 20px 40px rgba(0,0,0,.25);transform:rotate(-8deg)"><b>Terra<span style="color:#f59e0b">.</span></b><div class="xs" style="opacity:.6;margin-top:30px">Priya Raman · Founder<br>hello@terra.in</div></div></div>
  <div class="bx" style="border-radius:16px;overflow:hidden;position:relative;background:#65a30d"><div class="ph" style="position:absolute;inset:0;background-image:url(${IMG('bakery')});background-size:600px auto;background-position:-300px -40px;opacity:.85"></div><div style="position:absolute;left:14px;bottom:14px;right:14px;padding:10px 12px;border-radius:10px;background:#fff;font-weight:700">Fresh this week → <span style="color:#65a30d">20% off</span></div></div></div>`);
 cam.append(board);const bx=qa(board,'.bx'),sw=qa(board,'.sw');
 return t=>{tick(t);bx.forEach((b,i)=>pop(b,t,.2+i*.45,.5));sw.forEach((s,i)=>show(s,t,1+i*.15,.3,20));q(board,'.bc').style.transform=`rotate(${lerp(-24,-8,ek(t,2,2.8))}deg) translateY(${(1-ek(t,2,2.8))*40}px)`};
};

/* ---------- AI & Automation ---------- */
function chatScene(o){
 const {cam,tick}=stage(o.c1,o.c2,o.c3);
 let box,setT;
 if(o.phone){const {app}=phone(cam,330,50,'#efeae2');
  app.append($(`<div style="height:58px;background:#075e54;color:#fff;display:flex;align-items:center;gap:10px;padding:0 12px"><span class="av" style="background:#25d366">${o.ini}</span><div><div class="b">${o.name}</div><div class="xs" style="opacity:.8">Business account</div></div></div>`));
  box=$('<div class="chat" style="position:absolute;top:66px;left:10px;right:10px;bottom:60px;justify-content:flex-end;overflow:hidden"></div>');app.append(box);
  app.append($('<div style="position:absolute;bottom:8px;left:8px;right:8px;height:42px;border-radius:21px;background:#fff;display:flex;align-items:center;padding:0 14px;color:#94a3b8;font-size:13px">Message</div>'));
 }else{const {view}=browser(cam,o.url);
  view.append($(`<div class="ph" style="position:absolute;inset:0;background-image:url(${IMG(o.bg)});background-size:860px auto;filter:saturate(.9)"></div>`));
  const w=$(`<div style="position:absolute;right:22px;bottom:18px;width:330px;height:450px;border-radius:18px;background:#fff;box-shadow:0 30px 70px rgba(15,23,42,.35);overflow:hidden"><div style="height:62px;background:linear-gradient(135deg,#116dff,#8b5cf6);color:#fff;display:flex;align-items:center;gap:10px;padding:0 14px"><span class="av" style="background:rgba(255,255,255,.25)">AI</span><div><div class="b">${o.name}</div><div class="xs" style="opacity:.85">● Online · replies instantly</div></div></div><div class="chat bx" style="position:absolute;top:70px;left:12px;right:12px;bottom:58px;justify-content:flex-end;overflow:hidden"></div><div class="in" style="position:absolute;left:10px;right:10px;bottom:10px;height:40px;border-radius:12px;border:1px solid #e2e8f0;display:flex;align-items:center;padding:0 12px;font-size:13px;color:#0f172a"></div></div>`);
  view.append(w);box=q(w,'.bx');setT=q(w,'.in');}
 const els=o.msgs.map(m=>{const e=m.html?$(m.html):$(`<div class="msg ${m.u?'u':'a'}"${o.phone?` style="background:${m.u?'#d9fdd3':'#fff'};color:#0f172a;box-shadow:0 1px 1px rgba(0,0,0,.08)"`:''}>${m.x}</div>`);e.style.display='none';box.append(e);return e});
 const dots=$('<div class="msg a typing"'+(o.phone?' style="background:#fff"':'')+'><i></i><i></i><i></i></div>');dots.style.display='none';box.append(dots);
 const cur=cursor(cam),extra=o.extra?o.extra(cam):null;
 return t=>{tick(t);let typing=false;
  o.msgs.forEach((m,i)=>{const on=t>=m.t;els[i].style.display=on?'':'none';if(on)show(els[i],t,m.t,.3,10);if(!m.u&&t>=m.t-.8&&t<m.t)typing=true});
  dots.style.display=typing?'':'none';qa(dots,'i').forEach((d,i)=>d.style.transform=`translateY(${Math.sin(t*10-i)*2}px)`);
  if(setT&&o.typeIn)typed(setT,o.typeIn[0],t,o.typeIn[1],o.typeIn[2],1);if(setT&&t>o.typeIn?.[3])setT.textContent='';
  if(o.cur)cur(t,o.cur);if(extra)extra(t)};
}
SC['ai-and-automation-1']=()=>chatScene({c1:'#dbeafe',c2:'#ede9fe',c3:'#f8fafc',url:'carewellclinic.in',bg:'finnegan',name:'CareWell Assistant',
 typeIn:['Can I see a doctor tomorrow evening?',.4,1.6,1.8],
 msgs:[{u:1,t:1.8,x:'Can I see a doctor tomorrow evening?'},{t:2.9,x:'Yes! Dr. Meena has these slots tomorrow:'},{t:3.2,html:'<div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill b">5:00 pm</span><span class="pill b sl">5:30 pm</span><span class="pill b">6:15 pm</span></div>'},{u:1,t:4.4,x:'5:30 pm'},{t:5.4,x:'Booked ✓ Tomorrow, 5:30 pm with Dr. Meena. A reminder will reach you on WhatsApp.'}],
 cur:[[0,500,400],[3.6,'.sl'],[4.05,'.sl','','click'],[7,600,600]]});
SC['ai-and-automation-2']=()=>chatScene({phone:1,c1:'#dcfce7',c2:'#dbeafe',c3:'#f6fef9',name:'Haven Realty',ini:'HR',
 msgs:[{u:1,t:.4,x:'Hi, I saw your ad for 2 BHK flats in Porur'},{t:1.5,x:'Hi Arun 👋 Thanks for your interest! Here is the brochure with floor plans and prices.'},{t:2.3,html:'<div class="msg a" style="background:#fff;display:flex;gap:10px;align-items:center;box-shadow:0 1px 1px rgba(0,0,0,.08)"><span style="width:34px;height:40px;border-radius:6px;background:#ef4444;color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center">PDF</span><div><b class="sm">Haven-Porur-2BHK.pdf</b><div class="xs mut">12 pages · 2.4 MB</div></div></div>'},{t:3,html:'<div class="col" style="gap:5px;align-self:flex-start;width:78%"><div class="bsv" style="background:#fff;border-radius:10px;padding:8px;text-align:center;color:#0a7cff;font-weight:600;font-size:13px">Book a site visit</div><div style="background:#fff;border-radius:10px;padding:8px;text-align:center;color:#0a7cff;font-weight:600;font-size:13px">Talk to an agent</div></div>'},{u:1,t:4.2,x:'Book a site visit'},{t:5.2,x:'Done ✓ Saturday 11 am. Our agent Kavya will meet you at the site.'}],
 cur:[[0,520,560],[3.6,'.bsv'],[3.95,'.bsv','','click'],[7,600,640]],
 extra:cam=>{const n=$(`<div class="card" style="position:absolute;left:672px;top:160px;width:240px;padding:16px;opacity:0"><div class="row"><span class="pill g">New lead</span><span class="sp"></span><span class="xs mut">just now</span></div><div class="b" style="margin-top:10px">Arun K · 2 BHK, Porur</div><div class="mut sm">Source: Instagram ad</div><div class="row" style="margin-top:10px"><span class="pill b">Site visit · Sat 11 am</span></div></div>`),c=$(`<div class="card" style="position:absolute;left:48px;top:420px;width:250px;padding:16px;opacity:0"><div class="mut sm">Replies sent automatically today</div><div class="kpi"><b class="n">0</b><span class="up">↑ 0 missed enquiries</span></div></div>`);cam.append(n,c);return t=>{show(n,t,5.4,.5,0,30);show(c,t,1.2,.5,0,-30);num(q(c,'.n'),146,t,1.2,3)}}});
SC['ai-and-automation-3']=()=>{ // automation workflow
 const {cam,tick}=stage('#c7d2fe','#a5f3fc','#eef2ff'),{view}=browser(cam,'automations · Lead follow-up');
 view.append($('<div style="position:absolute;inset:0;background:#0b1020;background-image:radial-gradient(#1e293b 1px,transparent 1px);background-size:22px 22px"></div>'));
 const N=[[40,70,'New enquiry','Website form','#38bdf8'],[250,70,'AI reads & tags','Budget · intent','#c084fc'],[460,70,'Add to CRM','Deal: New lead','#4ade80'],[250,250,'WhatsApp reply','Brochure + slots','#22c55e'],[460,250,'Email the team','Sales inbox','#fbbf24']];
 const svg=$(`<svg style="position:absolute;inset:0" width="860" height="574">${[[0,1],[1,2],[1,3],[2,4]].map(([a,b])=>{const A=N[a],B=N[b],x1=A[0]+170,y1=A[1]+36,x2=B[0],y2=B[1]+36;return `<path d="M${x1} ${y1} C ${x1+40} ${y1}, ${x2-40} ${y2}, ${x2} ${y2}" stroke="#334155" stroke-width="2.4" fill="none"/>`}).join('')}</svg>`);
 view.append(svg);const nodes=N.map(([x,y,h,s,c])=>{const e=$(`<div style="position:absolute;left:${x}px;top:${y}px;width:170px;height:72px;border-radius:14px;background:#111827;border:1.5px solid #1f2937;color:#e2e8f0;padding:12px 14px"><div class="row"><span style="width:10px;height:10px;border-radius:3px;background:${c}"></span><b class="sm">${h}</b><span class="sp"></span><span class="ok" style="color:#4ade80;opacity:0">${check}</span></div><div class="xs" style="color:#94a3b8;margin-top:6px">${s}</div></div>`);view.append(e);return e});
 const dots=qa(svg,'path').map(()=>{const d=$('<div style="position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#38bdf8;box-shadow:0 0 14px #38bdf8;opacity:0"></div>');view.append(d);return d});
 const log=$(`<div style="position:absolute;left:640px;top:20px;right:16px;bottom:16px;border-radius:14px;background:#111827;border:1px solid #1f2937;padding:14px;color:#cbd5e1;font-size:12px"><div class="row"><b style="color:#fff">Runs</b><span class="sp"></span><span class="pill g">Live</span></div><div class="kpi" style="margin:12px 0"><b class="n" style="color:#fff">1,284</b><span class="xs" style="color:#94a3b8">runs today · 0 errors</span></div>${['Priya S · Website','Rahul M · Instagram','Divya K · Google Ads','Imran A · Website','Leena P · Referral'].map((x,i)=>`<div class="lg row" style="padding:8px 0;border-top:1px solid #1f2937"><span style="color:#4ade80">${check}</span>${x}<span class="sp"></span><span class="mono" style="color:#64748b">0.${4+i}s</span></div>`).join('')}</div>`);
 view.append(log);const lg=qa(log,'.lg'),paths=qa(svg,'path');
 return t=>{tick(t);nodes.forEach((n,i)=>pop(n,t,.1+i*.15,.35));
  const cyc=(t-.9)%2.6,run=t>.9;const seq=[[0,0,.5],[1,.5,1],[2,.5,1],[3,1,1.5]];
  seq.forEach(([pi,a,b],j)=>{const p=paths[pi],L=p.getTotalLength(),x=run?k(cyc,a,b):0,pt=p.getPointAtLength(L*x);dots[j].style.left=pt.x+'px';dots[j].style.top=pt.y+'px';dots[j].style.opacity=run&&cyc>=a&&cyc<=b?1:0});
  const lit=[0,.5,1,1,1.5];nodes.forEach((n,i)=>{const on=run&&cyc>=lit[i];q(n,'.ok').style.opacity=on?1:0;n.style.borderColor=on?'#334155':'#1f2937'});
  lg.forEach((l,i)=>show(l,t,1.2+i*1.05,.35,-8));q(log,'.n').textContent=(1284+Math.floor(k(t,1,7)*5)).toLocaleString('en-IN')};
};

/* ---------- Business Solutions ---------- */
SC['business-solutions-1']=()=>{ // CRM pipeline
 const {cam,tick}=stage('#dbeafe','#dcfce7','#f8fafc'),{view}=browser(cam,'crm.qyrixx.app/pipeline');
 const m=admin(view,'Leadly',['Dashboard','Pipeline','Contacts','Tasks','Reports','Settings'],1);
 m.innerHTML=`<div class="row"><div class="h1">Sales pipeline</div><span class="sp"></span><span class="pill">This month</span><span class="btn blue" style="height:32px">+ New deal</span></div>
  <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:14px">${[['Open deals','42',''],['Pipeline value','2840000','i'],['Won this month','11',''],['Win rate','31','%']].map(([l,v,f])=>`<div class="card kpi" style="padding:12px"><span class="mut xs">${l}</span><b data-v="${v}" data-f="${f}">0</b><span class="up">↑ ${Math.floor(Math.random()*9+4)}%</span></div>`).join('')}</div>
  <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:14px;gap:10px">${[['New',['Nila Foods','Arc Motors']],['Contacted',['Zen Yoga','Brick & Co','Volt EV']],['Proposal',['Saffron Kitchen','Kiko Studio']],['Won',['Terra Organics']]].map(([h,cs],ci)=>`<div class="kc" style="background:#eef2f7;border-radius:12px;padding:10px;min-height:300px"><div class="row sm b">${h}<span class="sp"></span><span class="mut">${cs.length}</span></div>${cs.map((c,i)=>`<div class="card dc" data-c="${ci}" style="padding:10px;margin-top:8px"><div class="b sm">${c}</div><div class="row xs mut" style="margin-top:4px">₹${(1.2+i*.8+ci*.5).toFixed(1)}L<span class="sp"></span><span class="av" style="width:20px;height:20px;font-size:9px;background:${['#116dff','#8b5cf6','#e11d48','#0f766e'][(i+ci)%4]}">${c[0]}</span></div></div>`).join('')}</div>`).join('')}</div>`;
 const ghost=$('<div class="card" style="position:absolute;width:150px;padding:10px;z-index:40;box-shadow:0 24px 50px rgba(15,23,42,.25);transform:rotate(3deg);opacity:0"><div class="b sm">Saffron Kitchen</div><div class="xs mut" style="margin-top:4px">₹2.2L</div></div>');view.append(ghost);
 const toast=$(`<div class="toast" style="right:22px;top:18px;background:#16a34a">${check} Deal won · Saffron Kitchen · ₹2,20,000</div>`);view.append(toast);
 const cur=cursor(cam),src=qa(m,'.dc').find(e=>e.textContent.includes('Saffron')),won=qa(m,'.kc')[3];
 return t=>{tick(t);qa(m,'.kpi b').forEach((b,i)=>{const v=+b.dataset.v,f=b.dataset.f;num(b,v,t,.3+i*.15,1.6,n=>f==='i'?inr(n):Math.round(n)+(f||''))});
  qa(m,'.dc').forEach((c,i)=>show(c,t,.4+i*.08,.3));
  const dg=ek(t,2.6,3.7),vr=view.getBoundingClientRect(),sc=vr.width/view.offsetWidth,sr=src.getBoundingClientRect(),wr=won.getBoundingClientRect(),gx=lerp((sr.x-vr.x)/sc,(wr.x-vr.x)/sc+10,dg),gy=lerp((sr.y-vr.y)/sc,(wr.y-vr.y)/sc+90,dg);src.style.visibility=t>=2.55?'hidden':'visible';ghost.style.opacity=t>2.55&&t<3.75?1:0;ghost.style.left=gx+'px';ghost.style.top=gy+'px';
  let nc=won.querySelector('.nw');if(t>=3.75&&!nc){nc=$('<div class="card nw" style="padding:10px;margin-top:8px;border-color:#86efac;background:#f0fdf4"><div class="b sm">Saffron Kitchen</div><div class="xs mut" style="margin-top:4px">₹2.2L · won today</div></div>');won.append(nc)}if(t<3.75&&nc)nc.remove();
  show(toast,t,3.9,.35,-10);
  cur(t,[[0,500,500],[2.3,'.dc[data-c="2"]'],[2.55,'.dc[data-c="2"]','','click'],[3.7,'.kc:nth-child(4)'],[4.3,720,420],[7,720,420]])};
};
SC['business-solutions-2']=()=>{ // invoice builder → sent → paid
 const {cam,tick}=stage('#e0e7ff','#fde68a','#f8fafc'),{view}=browser(cam,'billing.app/invoices/INV-2041');
 const m=admin(view,'Billbook',['Dashboard','Invoices','Customers','Items','Payments','GST reports'],1);
 const items=[['Website design & build','1','45000'],['Hosting setup (1 year)','1','4500'],['Logo refresh','1','6500']];
 m.innerHTML=`<div class="row"><div class="h1">Invoice INV-2041</div><span class="pill st">Draft</span><span class="sp"></span><span class="btn ghost" style="height:32px">Preview</span><span class="btn blue sd" style="height:32px">Send invoice</span></div>
  <div class="card" style="margin-top:14px;padding:22px;position:relative;overflow:hidden"><div class="row"><div><div class="b">Billed to</div><div class="mut sm">Saffron Kitchen<br>GSTIN 33ABCDE1234F1Z5</div></div><span class="sp"></span><div style="text-align:right"><div class="mut sm">Issue date 12 Dec<br>Due 26 Dec</div></div></div>
  <table style="margin-top:16px"><tr><th>Item</th><th>Qty</th><th style="text-align:right">Amount</th></tr>${items.map(([a,b,c])=>`<tr class="it"><td>${a}</td><td>${b}</td><td style="text-align:right">${inr(+c)}</td></tr>`).join('')}</table>
  <div style="margin-left:auto;width:250px;margin-top:12px" class="col sm"><div class="row"><span class="mut">Subtotal</span><span class="sp"></span><b class="sub">₹0</b></div><div class="row"><span class="mut">GST 18%</span><span class="sp"></span><b class="gst">₹0</b></div><div class="row" style="font-size:18px;border-top:1px solid #e2e8f0;padding-top:8px"><b>Total</b><span class="sp"></span><b class="tot">₹0</b></div></div>
  <div class="stamp" style="position:absolute;left:300px;top:110px;border:4px solid #16a34a;color:#16a34a;font:800 38px Inter;letter-spacing:.1em;padding:4px 18px;border-radius:10px;opacity:0">PAID</div></div>`;
 const toast=$(`<div class="toast" style="right:22px;bottom:18px;background:#0f172a"><span class="pill g">UPI</span> Payment received · ₹66,670</div>`);view.append(toast);
 const cur=cursor(cam),its=qa(m,'.it'),sub=56000;
 return t=>{tick(t);its.forEach((r,i)=>show(r,t,.4+i*.45,.3,0,-20));const x=k(t,.4,1.9);
  q(m,'.sub').textContent=inr(sub*x);q(m,'.gst').textContent=inr(sub*.18*x);q(m,'.tot').textContent=inr(sub*1.18*x);
  const st=q(m,'.st');st.textContent=t>5?'Paid':t>3.1?'Sent':'Draft';st.className='pill st '+(t>5?'g':t>3.1?'b':'');
  const s=q(m,'.stamp');s.style.opacity=ek(t,5,5.3);s.style.transform=`rotate(-12deg) scale(${lerp(1.8,1,ek(t,5,5.3))})`;show(toast,t,4.8,.35,12);
  cur(t,[[0,500,500],[2.7,'.sd'],[3,'.sd','','click'],[4,700,350],[7,700,350]])};
};
SC['business-solutions-3']=()=>{ // inventory + reorder
 const {cam,tick}=stage('#dcfce7','#dbeafe','#f7fdf9'),{view}=browser(cam,'stock.app/inventory');
 const m=admin(view,'Stockly',['Overview','Inventory','Purchase orders','Suppliers','Sales'],1);
 const rows=[['Basmati rice 5 kg','SKU-1021',82,'#16a34a'],['Cold-pressed oil 1 L','SKU-2210',64,'#16a34a'],['Organic jaggery 500 g','SKU-3301',9,'#e11d48'],['Filter coffee 250 g','SKU-4110',47,'#f59e0b'],['Millet flakes 400 g','SKU-5150',71,'#16a34a']];
 m.innerHTML=`<div class="row"><div class="h1">Inventory</div><span class="sp"></span><span class="pill r al" style="opacity:0">1 item low on stock</span></div>
 <div class="grid" style="grid-template-columns:1.6fr 1fr;margin-top:14px"><div class="card" style="padding:6px 4px"><table><tr><th>Product</th><th>Stock</th><th></th></tr>${rows.map(([n,s,v,c],i)=>`<tr class="r${i}"><td><b class="sm">${n}</b><div class="xs mut">${s}</div></td><td style="width:160px"><div class="bar"><i style="width:0;background:${c}" data-w="${v}"></i></div><div class="xs mut cnt" style="margin-top:4px">0 units</div></td><td>${i===2?'<span class="btn ro" style="height:28px;font-size:12px;padding:0 10px">Reorder</span>':''}</td></tr>`).join('')}</table></div>
 <div class="card"><div class="b sm">Sales this week</div><div class="row" style="align-items:flex-end;height:200px;gap:10px;margin-top:10px">${[42,58,51,77,69,88,95].map((h,i)=>`<div style="flex:1;text-align:center"><div class="sb" data-h="${h}" style="height:0;border-radius:6px 6px 2px 2px;background:linear-gradient(#116dff,#8b5cf6)"></div><div class="xs mut" style="margin-top:4px">${'MTWTFSS'[i]}</div></div>`).join('')}</div></div></div>`;
 const modal=$(`<div style="position:absolute;inset:0;background:rgba(15,23,42,.35);display:grid;place-items:center;z-index:30;opacity:0"><div class="card mc" style="width:330px;padding:22px"><div class="row"><span class="av" style="background:#16a34a">${check}</span><div><div class="b">Purchase order created</div><div class="mut sm">PO-1042 · Organic jaggery × 200</div></div></div><div class="row" style="margin-top:14px"><span class="mut sm">Supplier</span><span class="sp"></span><b class="sm">Green Farms Co-op</b></div><div class="row"><span class="mut sm">Expected</span><span class="sp"></span><b class="sm">Mon, 16 Dec</b></div></div></div>`);view.append(modal);
 const cur=cursor(cam);
 return t=>{tick(t);qa(m,'.bar i').forEach((b,i)=>{const w=+b.dataset.w*ek(t,.3+i*.1,1.5);b.style.width=w+'%';qa(m,'.cnt')[i].textContent=Math.round(w*4.2)+' units'});
  qa(m,'.sb').forEach((b,i)=>b.style.height=+b.dataset.h*1.7*ek(t,.6+i*.1,1.8)+'px');
  const r2=q(m,'.r2');r2.style.background=t>2&&t<4.5?`rgba(254,226,226,${.5+.5*Math.sin(t*8)})`:'';show(q(m,'.al'),t,2,.3);
  modal.style.opacity=ek(t,4.1,4.4)*(1-k(t,6.3,6.6));q(modal,'.mc').style.transform=`scale(${lerp(.9,1,ek(t,4.1,4.4))})`;
  cur(t,[[0,500,500],[3.4,'.ro'],[3.8,'.ro','','click'],[7,620,420]])};
};

/* ---------- Mobile App Development ---------- */
function slideScreens(app,screens,t,times){let cur=0;times.forEach((x,i)=>{if(t>=x)cur=i+1});screens.forEach((s,i)=>{const enter=i===0?1:ek(t,times[i-1],times[i-1]+.45),leave=i<screens.length-1?ek(t,times[i],times[i]+.45):0;s.style.transform=`translateX(${(1-enter)*100-leave*30}%)`;s.style.zIndex=i;s.style.filter=leave?`brightness(${1-leave*.15})`:''})}
const scrDiv=h=>$(`<div style="position:absolute;inset:0;background:#fff;overflow:hidden">${h}</div>`);
SC['mobile-app-development-1']=()=>{ // food delivery: menu → cart → live tracking
 const {cam,tick}=stage('#ffedd5','#fecdd3','#fff7f3'),{app}=phone(cam,330,50);
 const s1=scrDiv(`<div style="padding:12px 16px"><div class="xs mut">Deliver to</div><div class="b">Home · Anna Nagar ▾</div><div style="margin-top:10px;height:36px;border-radius:10px;background:#f1f5f9;display:flex;align-items:center;padding:0 12px;color:#94a3b8;font-size:12px">Search for biryani, dosa…</div>
  ${[['molina','-520px -150px','The Pasta Room','Italian · 25 min','4.5'],['bakery','-430px -60px','Saffron Bakery','Bakes · 18 min','4.7'],['mamonde','-50px -60px','Juice Lab','Healthy · 15 min','4.4']].map(([im,p,n,d,r])=>`<div style="margin-top:12px"><div class="ph" style="height:110px;border-radius:14px;background-image:url(${IMG(im)});background-size:800px auto;background-position:${p}"></div><div class="row" style="margin-top:6px"><b class="sm">${n}</b><span class="sp"></span><span class="pill g">★ ${r}</span></div><div class="xs mut">${d}</div></div>`).join('')}</div>`);
 const s2=scrDiv(`<div class="ph" style="height:170px;background-image:url(${IMG('bakery')});background-size:700px auto;background-position:-330px -40px"></div><div style="padding:14px 16px"><div class="b" style="font-size:18px">Saffron Bakery</div><div class="xs mut">Bakes · 18 min · ₹200 for two</div>${[['Butter croissant','₹120'],['Almond danish','₹160'],['Masala chai','₹60']].map(([n,p],i)=>`<div class="row" style="padding:12px 0;border-bottom:1px solid #f1f5f9"><div><b class="sm">${n}</b><div class="xs mut">${p}</div></div><span class="sp"></span><span class="ad${i}" style="border:1.5px solid #16a34a;color:#16a34a;border-radius:8px;padding:4px 12px;font-weight:700;font-size:12px">ADD</span></div>`).join('')}</div>
  <div class="cb" style="position:absolute;left:12px;right:12px;bottom:12px;height:50px;border-radius:14px;background:#16a34a;color:#fff;display:flex;align-items:center;padding:0 16px;font-weight:600;transform:translateY(80px)"><span class="ci">1 item · ₹120</span><span class="sp"></span>Place order →</div>`);
 const s3=scrDiv(`<svg width="276" height="330" style="display:block;background:#eef2e8"><g stroke="#fff" stroke-width="14" fill="none"><path d="M-10 80 H300"/><path d="M-10 220 H300"/><path d="M60 -10 V340"/><path d="M200 -10 V340"/><path d="M0 330 L280 120"/></g><path class="rt" d="M60 300 V220 H200 V80 H240" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/><circle cx="240" cy="80" r="10" fill="#e11d48"/></svg>
  <div class="rider" style="position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#0f172a;color:#fff;display:grid;place-items:center;font-size:14px;box-shadow:0 6px 14px rgba(0,0,0,.3)">🛵</div>
  <div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:20px 20px 0 0;padding:16px;box-shadow:0 -8px 24px rgba(0,0,0,.08)"><div class="xs mut">Arriving in</div><div class="b eta" style="font-size:26px">12 min</div><div class="bar" style="margin-top:8px"><i class="pb" style="width:30%;background:#16a34a"></i></div><div class="row" style="margin-top:12px"><span class="av" style="background:#f59e0b">R</span><div><b class="sm">Ravi is on the way</b><div class="xs mut">Order #5821 · 3 items</div></div></div></div>`);
 [s1,s2,s3].forEach(s=>app.append(s));const cur=cursor(cam),rt=q(s3,'.rt'),L=rt.getTotalLength();
 return t=>{tick(t);s1.firstElementChild.style.transform=`translateY(${-60*ek(t,.3,1)}px)`;slideScreens(app,[s1,s2,s3],t,[1.5,4.3]);
  const n=t>3.6?3:t>3.1?2:t>2.5?1:0;['.ad0','.ad1','.ad2'].forEach((c,i)=>{const e=q(s2,c);e.textContent=i<n?'1 ✓':'ADD';e.style.background=i<n?'#16a34a':'';e.style.color=i<n?'#fff':'#16a34a'});
  q(s2,'.cb').style.transform=`translateY(${(1-ek(t,2.5,2.8))*80}px)`;q(s2,'.ci').textContent=`${n||1} item${n>1?'s':''} · ₹${[120,120,280,340][n]}`;
  const p=ek(t,4.8,7),pt=rt.getPointAtLength(L*p),r=q(s3,'.rider');r.style.left=pt.x+'px';r.style.top=pt.y+'px';q(s3,'.eta').textContent=Math.max(4,Math.round(12-8*p))+' min';q(s3,'.pb').style.width=30+60*p+'%';
  cur(t,[[0,520,400],[1.2,470,330],[1.4,470,330,'click'],[2.3,'.ad0'],[2.5,'.ad0','','click'],[2.9,'.ad1'],[3.1,'.ad1','','click'],[3.4,'.ad2'],[3.6,'.ad2','','click'],[4.05,'.cb'],[4.25,'.cb','','click'],[7,700,620]])};
};
SC['mobile-app-development-2']=()=>{ // fitness: rings, steps, heart rate
 const {cam,tick}=stage('#bbf7d0','#c7d2fe','#f0fdf4'),{app}=phone(cam,330,50,'#0b0b0f');app.style.color='#fff';
 app.innerHTML=`<div style="padding:12px 18px"><div class="xs" style="opacity:.6">Thursday, 12 Dec</div><div class="b" style="font-size:22px">Today</div>
  <svg width="240" height="200" viewBox="0 0 200 200" style="display:block;margin:6px auto">${[[80,'#fb7185',.86],[62,'#a3e635',.72],[44,'#22d3ee',.94]].map(([r,c,v],i)=>`<circle cx="100" cy="100" r="${r}" stroke="${c}" stroke-opacity=".18" stroke-width="15" fill="none"/><circle class="rg" data-v="${v}" cx="100" cy="100" r="${r}" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round" transform="rotate(-90 100 100)"/>`).join('')}</svg>
  <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">${[['Steps','8432','#a3e635'],['kcal','612','#fb7185'],['Active min','48','#22d3ee'],['km','6.1','#fbbf24']].map(([l,v,c])=>`<div style="background:#18181b;border-radius:14px;padding:12px"><div class="xs" style="opacity:.6">${l}</div><b class="nv" data-v="${v}" style="font-size:22px;color:${c}">0</b></div>`).join('')}</div>
  <div style="background:#18181b;border-radius:14px;padding:12px;margin-top:10px"><div class="row xs"><span style="opacity:.6">Heart rate</span><span class="sp"></span><b style="color:#fb7185" class="hr">72 bpm</b></div><div class="hrw" style="margin-top:6px"></div></div></div>`;
 const pts=[...Array(60)].map((_,i)=>70+Math.sin(i*.5)*6+(i%12===0?25:0));q(app,'.hrw').innerHTML=spark(236,50,pts,'#fb7185',false);
 const note=$(`<div class="card" style="position:absolute;left:670px;top:180px;width:230px;opacity:0"><div class="row"><span class="av" style="background:#16a34a">${check}</span><div><b class="sm">Goal reached</b><div class="xs mut">8,000 steps · 3-day streak</div></div></div></div>`),
 w=$(`<div class="card" style="position:absolute;left:60px;top:330px;width:230px;opacity:0"><div class="mut xs">Weekly active minutes</div><div class="row" style="align-items:flex-end;height:90px;gap:8px;margin-top:8px">${[30,45,38,52,48,61,48].map(h=>`<div class="wb" data-h="${h}" style="flex:1;border-radius:5px;background:#22d3ee;height:0"></div>`).join('')}</div></div>`);cam.append(note,w);
 const RL=r=>2*Math.PI*r;
 return t=>{tick(t);qa(app,'.rg').forEach((c,i)=>{const L=RL(+c.getAttribute('r'));c.style.strokeDasharray=L;c.style.strokeDashoffset=L*(1-c.dataset.v*ek(t,.3+i*.25,2.2+i*.25))});
  qa(app,'.nv').forEach((b,i)=>{const v=+b.dataset.v;num(b,v,t,.5,2.4,n=>v%1?n.toFixed(1):Math.round(n).toLocaleString('en-IN'))});
  drawPath(q(app,'.hrw'),t,1,6.5);q(app,'.hr').textContent=Math.round(72+8*Math.sin(t*2))+' bpm';show(note,t,3,.4,0,30);show(w,t,1.4,.4,0,-30);qa(w,'.wb').forEach((b,i)=>b.style.height=+b.dataset.h*1.4*ek(t,1.6+i*.08,2.6)+'px')};
};
SC['mobile-app-development-3']=()=>{ // booking: date → slot → confirm
 const {cam,tick}=stage('#fce7f3','#e0e7ff','#fff7fb'),{app}=phone(cam,330,50);
 app.innerHTML=`<div style="padding:12px 16px"><div class="row"><span class="av" style="background:#db2777">LS</span><div><b>Luna Salon</b><div class="xs mut">Haircut & styling · 45 min</div></div></div>
  <div class="b" style="margin-top:16px">December</div><div class="grid" style="grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;text-align:center;font-size:12px">${'MTWTFSS'.split('').map(d=>`<span class="mut xs">${d}</span>`).join('')}${[...Array(31)].map((_,i)=>`<span class="dd d${i+1}" style="padding:7px 0;border-radius:9px;${i<11?'color:#cbd5e1':''}">${i+1}</span>`).join('')}</div>
  <div class="b" style="margin-top:14px">Available times</div><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">${['10:00','11:30','1:00','3:30','5:00','6:30'].map((x,i)=>`<span class="tm tm${i}" style="text-align:center;padding:9px 0;border-radius:10px;border:1px solid #e2e8f0;font-size:12px;font-weight:600">${x}</span>`).join('')}</div></div>
  <div class="sh" style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:22px 22px 0 0;padding:18px;box-shadow:0 -14px 40px rgba(0,0,0,.15);transform:translateY(100%)"><b>Confirm booking</b><div class="row sm" style="margin-top:10px"><span class="mut">Fri, 13 Dec</span><span class="sp"></span><b>5:00 pm</b></div><div class="row sm"><span class="mut">Stylist</span><span class="sp"></span><b>Any available</b></div><div class="btn cf" style="width:100%;margin-top:14px;height:44px;background:#db2777">Confirm · ₹650</div></div>
  <div class="ok" style="position:absolute;inset:0;background:#fff;display:grid;place-items:center;text-align:center;opacity:0"><div><div class="okc" style="width:84px;height:84px;margin:0 auto;border-radius:50%;background:#16a34a;color:#fff;display:grid;place-items:center"><svg width="44" height="44" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="b" style="font-size:20px;margin-top:16px">You're booked!</div><div class="mut sm">Fri, 13 Dec · 5:00 pm<br>Reminder 1 hour before</div></div></div>`;
 const cur=cursor(cam);
 return t=>{tick(t);const d=q(app,'.d13');d.style.background=t>1.1?'#db2777':'';d.style.color=t>1.1?'#fff':'';
  const s=q(app,'.tm4');s.style.background=t>2.3?'#db2777':'';s.style.color=t>2.3?'#fff':'';s.style.borderColor=t>2.3?'#db2777':'#e2e8f0';
  qa(app,'.tm').forEach((e,i)=>show(e,t,1.3+i*.06,.25,8));q(app,'.sh').style.transform=`translateY(${(1-ek(t,2.6,3.1))*100}%)`;
  const ok=q(app,'.ok');ok.style.opacity=ek(t,4.2,4.5);q(app,'.okc').style.transform=`scale(${ek(t,4.3,4.8)})`;
  cur(t,[[0,560,300],[.9,'.d13'],[1.1,'.d13','','click'],[2.1,'.tm4'],[2.3,'.tm4','','click'],[3.5,'.cf'],[3.9,'.cf','','click'],[7,700,600]])};
};

/* ---------- Digital Marketing ---------- */
SC['digital-marketing-1']=()=>{ // analytics
 const {cam,tick}=stage('#dbeafe','#fae8ff','#f8fafc'),{view}=browser(cam,'analytics · Last 30 days');
 const m=admin(view,'Insightly',['Overview','Acquisition','Campaigns','Leads','Reports'],0);
 const pts=[30,34,31,38,42,40,47,52,49,58,63,61,70,74,72,81,86,84,93,98];
 m.innerHTML=`<div class="row"><div class="h1">Overview</div><span class="sp"></span><span class="pill">Last 30 days</span></div>
  <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:14px">${[['Visitors','48210'],['Leads','1386'],['Cost per lead','212'],['Conversion','2.9']].map(([l,v],i)=>`<div class="card kpi" style="padding:12px"><span class="mut xs">${l}</span><b data-v="${v}" data-i="${i}">0</b><span class="up">${i===2?'↓ 18%':'↑ '+[34,41,0,22][i]+'%'}</span></div>`).join('')}</div>
  <div class="grid" style="grid-template-columns:1.6fr 1fr;margin-top:14px"><div class="card"><div class="row"><b class="sm">Visitors</b><span class="sp"></span><span class="pill b">+34%</span></div><div class="ch" style="margin-top:10px"></div></div>
  <div class="card"><b class="sm">Top channels</b>${[['Organic search',78,'#116dff'],['Instagram',61,'#db2777'],['Google Ads',47,'#f59e0b'],['Email',29,'#16a34a']].map(([n,v,c])=>`<div style="margin-top:12px"><div class="row xs"><span>${n}</span><span class="sp"></span><b>${v}%</b></div><div class="bar" style="margin-top:4px"><i data-w="${v}" style="width:0;background:${c}"></i></div></div>`).join('')}</div></div>`;
 q(m,'.ch').innerHTML=spark(370,190,pts);const cur=cursor(cam);
 return t=>{tick(t);qa(m,'.kpi b').forEach(b=>{const v=+b.dataset.v,i=+b.dataset.i;num(b,v,t,.3,1.8,n=>i===2?inr(n):i===3?n.toFixed(1)+'%':Math.round(n).toLocaleString('en-IN'))});
  drawPath(q(m,'.ch'),t,.8,3.4);qa(m,'.bar i').forEach((b,i)=>b.style.width=+b.dataset.w*ek(t,1.4+i*.15,2.6+i*.15)+'%');
  cur(t,[[0,500,520],[3.6,560,330],[5,700,280],[7,720,300]])};
};
SC['digital-marketing-2']=()=>{ // content calendar + post engagement
 const {cam,tick}=stage('#fce7f3','#fef3c7','#fffaf7'),{view}=browser(cam,'planner · Week 50');
 const m=admin(view,'Postwise',['Calendar','Drafts','Analytics','Inbox','Brand kit'],0);
 const posts=[[0,'Reel · New menu','#db2777'],[1,'Carousel · 5 tips','#116dff'],[2,'Story · Poll','#f59e0b'],[3,'Reel · Behind the scenes','#db2777'],[4,'Post · Offer','#16a34a'],[5,'Story · Reviews','#8b5cf6']];
 m.innerHTML=`<div class="row"><div class="h1">Content calendar</div><span class="sp"></span><span class="btn blue" style="height:32px">+ Schedule post</span></div>
  <div class="grid" style="grid-template-columns:repeat(7,1fr);gap:6px;margin-top:14px">${'Mon Tue Wed Thu Fri Sat Sun'.split(' ').map((d,i)=>`<div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;height:180px;padding:6px" class="day"><div class="xs mut">${d} ${9+i}</div></div>`).join('')}</div>
  <div class="card pv" style="position:absolute;right:22px;bottom:18px;width:250px;padding:0;overflow:hidden"><div class="row" style="padding:10px"><span class="av" style="background:#db2777">S</span><b class="sm">saffronkitchen</b></div><div class="ph" style="height:170px;background-image:url(${IMG('bakery')});background-size:620px auto;background-position:-300px -30px"></div><div style="padding:10px" class="sm"><div class="row"><b>♥ <span class="lk">0</span></b><span class="mut">💬 <span class="cm">0</span></span><span class="sp"></span><span class="pill g">Reach <span class="rc">0</span></span></div></div></div>`;
 const days=qa(m,'.day'),pe=posts.map(([d,n,c])=>{const e=$(`<div style="margin-top:6px;border-radius:7px;padding:6px;background:${c}18;border-left:3px solid ${c};font-size:10px;font-weight:600">${n}<div class="xs mut" style="font-weight:400">${['10:00','12:30','6:00','7:30'][d%4]} pm</div></div>`);days[d].append(e);return e});
 return t=>{tick(t);pe.forEach((e,i)=>show(e,t,.4+i*.32,.35,-10));show(q(m,'.pv'),t,2.6,.45,30);num(q(m,'.lk'),1284,t,3,6.5);num(q(m,'.cm'),96,t,3.2,6.5);num(q(m,'.rc'),18400,t,3,6.8,n=>(n/1000).toFixed(1)+'k')};
};
SC['digital-marketing-3']=()=>{ // SEO keyword ranks climbing
 const {cam,tick}=stage('#dcfce7','#dbeafe','#f7fdf9'),{view}=browser(cam,'seo · Rank tracker');
 const m=admin(view,'Rankly',['Rank tracker','Site audit','Backlinks','Pages','Reports'],0);
 const kw=[['bakery near me chennai',14,3],['best croissant chennai',22,5],['birthday cake order online',31,8],['eggless cake anna nagar',9,1],['bakery home delivery',27,6]];
 m.innerHTML=`<div class="row"><div class="h1">Keyword rankings</div><span class="sp"></span><span class="pill">Google · Chennai</span></div>
  <div class="grid" style="grid-template-columns:1.5fr 1fr;margin-top:14px"><div class="card" style="padding:6px 4px"><table><tr><th>Keyword</th><th>Position</th><th>Change</th></tr>${kw.map(([w,a,b])=>`<tr><td class="sm">${w}</td><td><b class="ps" data-a="${a}" data-b="${b}" style="font-size:16px">${a}</b></td><td><span class="pill g ch" style="opacity:0">↑ ${a-b}</span></td></tr>`).join('')}</table></div>
  <div class="card"><b class="sm">Visibility score</b><svg width="200" height="120" viewBox="0 0 200 120" style="display:block;margin:10px auto 0"><path d="M20 110 A80 80 0 0 1 180 110" stroke="#eef2f7" stroke-width="16" fill="none" stroke-linecap="round"/><path class="gg" d="M20 110 A80 80 0 0 1 180 110" stroke="#16a34a" stroke-width="16" fill="none" stroke-linecap="round"/></svg><div style="text-align:center;margin-top:-30px"><b class="vs" style="font-size:30px">31</b><div class="xs mut">out of 100</div></div></div></div>
  <div class="card" style="margin-top:14px"><div class="xs mut">Search preview</div><div style="color:#1a0dab;font-size:16px;margin-top:6px">Saffron Bakery · Fresh bakes in Anna Nagar, Chennai</div><div class="xs" style="color:#16a34a">saffronbakery.in</div><div class="sm mut">Croissants, cakes and sourdough baked every morning. Order online or visit us…</div></div>`;
 const gg=q(m,'.gg'),L=gg.getTotalLength();
 return t=>{tick(t);qa(m,'.ps').forEach((p,i)=>{const a=+p.dataset.a,b=+p.dataset.b,x=ek(t,.6+i*.3,2.4+i*.3);p.textContent=Math.round(lerp(a,b,x));p.style.color=x>.99?'#16a34a':''});
  qa(m,'.ch').forEach((c,i)=>c.style.opacity=ek(t,2.4+i*.3,2.7+i*.3));const v=lerp(31,74,ek(t,1,4.5));q(m,'.vs').textContent=Math.round(v);gg.style.strokeDasharray=L;gg.style.strokeDashoffset=L*(1-v/100)};
};

/* ---------- Hosting & Cloud ---------- */
SC['hosting-and-cloud-1']=()=>{ // git push → build → live
 const {cam,tick}=stage('#c7d2fe','#bae6fd','#eef2ff'),{w,view}=browser(cam,'Terminal — saffron-site',{style:'left:40px;top:60px;width:600px;height:420px'});
 const lines=[['<span class="g">➜</span> <span class="c">saffron-site</span> git push origin main',.3,1.2],['<span class="d">Enumerating objects: 38, done.</span>',1.4],['<span class="m">▲</span> Build started · Node 20',1.8],['<span class="d">vite v5.4 building for production…</span>',2.2],['<span class="g">✓</span> 124 modules transformed',2.6],['<span class="g">✓</span> Optimised 18 images (−3.1 MB)',3],['<span class="g">✓</span> Uploaded 38 files to edge network',3.4],['<span class="g">✓</span> SSL certificate active',3.8],['<span class="y">★</span> Live at <span class="c">https://saffronkitchen.in</span>  (2.9s)',4.2]];
 const tm=$(`<div class="term" style="position:absolute;inset:0">${lines.map(()=>'<div class="tl" style="white-space:pre"></div>').join('')}</div>`);view.append(tm);
 const b=browser(cam,'saffronkitchen.in',{style:'left:330px;top:230px;width:580px;height:420px'});b.view.append($(`<div class="ph" style="position:absolute;inset:0;background-image:url(${IMG('bakery')});background-size:580px auto"></div>`));
 const tl=qa(tm,'.tl');
 return t=>{tick(t);lines.forEach(([h,a,b2],i)=>{const e=tl[i];if(b2){e.innerHTML=t>=a?h:'';e.style.clipPath=`inset(0 ${100-100*k(t,a,b2)}% 0 0)`}else e.innerHTML=t>=a?h:''});
  const x=ek(t,4.6,5.2);b.w.style.opacity=x;b.w.style.transform=`translateY(${(1-x)*60}px) scale(${.94+.06*x})`};
};
SC['hosting-and-cloud-2']=()=>{ // cloud console
 const {cam,tick}=stage('#bae6fd','#c7d2fe','#f0f9ff'),{view}=browser(cam,'console · production');
 const m=admin(view,'CloudDesk',['Overview','Servers','Databases','Storage','Backups','Alerts'],0);
 m.innerHTML=`<div class="row"><div class="h1">Production</div><span class="pill g">● All systems normal</span><span class="sp"></span><span class="pill">ap-south-1 · Mumbai</span></div>
  <div class="grid" style="grid-template-columns:repeat(3,1fr);margin-top:14px">${['web-01','web-02','db-primary'].map((n,i)=>`<div class="card"><div class="row"><span style="width:8px;height:8px;border-radius:50%;background:#16a34a"></span><b class="sm">${n}</b><span class="sp"></span><span class="xs mut">${['2 vCPU','2 vCPU','4 vCPU'][i]}</span></div><div class="xs mut" style="margin-top:8px">CPU <b class="cpu" style="color:#0f172a">0%</b></div><div class="sv${i}" style="margin-top:6px;height:50px"></div></div>`).join('')}</div>
  <div class="grid" style="grid-template-columns:1.4fr 1fr;margin-top:14px"><div class="card"><div class="row"><b class="sm">Requests / sec</b><span class="sp"></span><b class="rps">0</b></div><div class="rq" style="margin-top:8px;height:120px"></div></div>
  <div class="card"><b class="sm">Backups</b>${['Daily snapshot · 02:00','Database · every 6 h','Off-site copy · weekly'].map((x,i)=>`<div class="row bk" style="margin-top:12px;font-size:12px"><span style="color:#16a34a">${check}</span>${x}</div>`).join('')}<div class="pill b" style="margin-top:14px">Next backup in 3 h 12 min</div></div></div>`;
 const series=i=>[...Array(40)].map((_,j)=>30+20*Math.sin(j*.35+i)+10*Math.sin(j*1.3+i*2));
 return t=>{tick(t);[0,1,2].forEach(i=>{const sh=Math.floor(t*6),d=series(i).slice(0).map((_,j,a)=>a[(j+sh)%a.length]);q(m,'.sv'+i).innerHTML=spark(200,50,d,['#116dff','#8b5cf6','#0f766e'][i]);qa(m,'.cpu')[i].textContent=Math.round(d[d.length-1])+'%'});
  const rq=[...Array(50)].map((_,j)=>200+80*Math.sin((j+t*8)*.25)+40*Math.sin((j+t*8)*.9));q(m,'.rq').innerHTML=spark(340,120,rq,'#116dff');q(m,'.rps').textContent=Math.round(rq[49]);
  qa(m,'.bk').forEach((b,i)=>show(b,t,.6+i*.3,.3,0,-10))};
};
SC['hosting-and-cloud-3']=()=>{ // domain DNS + SSL
 const {cam,tick}=stage('#dcfce7','#e0e7ff','#f7fdf9'),{view,url}=browser(cam,'domains · terrafoods.in');
 const m=admin(view,'Domainly',['Domains','DNS records','SSL','Email','Transfers'],1);
 const recs=[['A','@','76.76.21.21'],['CNAME','www','cname.edge.net'],['MX','@','mx1.mailhost.in'],['TXT','@','v=spf1 include:mail…']];
 m.innerHTML=`<div class="row"><div class="h1">terrafoods.in</div><span class="pill vf">Verifying…</span><span class="sp"></span><span class="btn blue" style="height:32px">+ Add record</span></div>
  <div class="card" style="margin-top:14px;padding:6px 4px"><table><tr><th>Type</th><th>Name</th><th>Value</th><th>Status</th></tr>${recs.map(([a,b,c])=>`<tr class="rc"><td><span class="pill b">${a}</span></td><td class="mono sm">${b}</td><td class="mono sm">${c}</td><td><span class="pill y s">Pending</span></td></tr>`).join('')}</table></div>
  <div class="card" style="margin-top:14px"><div class="row"><b class="sm">SSL certificate</b><span class="sp"></span><span class="pill sl">Issuing…</span></div><div class="bar" style="margin-top:12px;height:10px"><i class="sb" style="width:0;background:#16a34a"></i></div><div class="row xs mut" style="margin-top:8px">Let's Encrypt · auto-renews every 90 days<span class="sp"></span><span class="pc">0%</span></div></div>`;
 const big=$(`<div class="card" style="position:absolute;left:640px;top:470px;width:250px;opacity:0"><div class="row"><span class="av" style="background:#16a34a">${lock.replace(/#16a34a/g,'#fff')}</span><div><b class="sm">Secure connection</b><div class="xs mut">https://terrafoods.in</div></div></div></div>`);cam.append(big);
 return t=>{tick(t);qa(m,'.rc').forEach((r,i)=>show(r,t,.3+i*.35,.3,0,-16));qa(m,'.s').forEach((s,i)=>{const ok=t>2.4+i*.25;s.textContent=ok?'✓ Active':'Pending';s.className='pill s '+(ok?'g':'y')});
  const vf=q(m,'.vf');vf.textContent=t>3.4?'✓ Verified':'Verifying…';vf.className='pill vf '+(t>3.4?'g':'y');
  const p=ek(t,3.4,5.4);q(m,'.sb').style.width=p*100+'%';q(m,'.pc').textContent=Math.round(p*100)+'%';const sl=q(m,'.sl');sl.textContent=p>=1?'✓ Issued':'Issuing…';sl.className='pill sl '+(p>=1?'g':'y');
  url.textContent=t>5.4?'https://terrafoods.in':'domains · terrafoods.in';show(big,t,5.5,.4,20)};
};

/* ---------- Support & Maintenance ---------- */
SC['support-and-maintenance-1']=()=>{ // helpdesk board
 const {cam,tick}=stage('#e0e7ff','#fef3c7','#f8fafc'),{view}=browser(cam,'helpdesk · Tickets');
 const m=admin(view,'Fixdesk',['Tickets','Customers','Knowledge base','SLA','Reports'],0);
 const T=[['#1204','Checkout button not working','High','r'],['#1205','Update opening hours','Low',''],['#1206','Slow product pages','Medium','y'],['#1207','Add new staff login','Low','']];
 m.innerHTML=`<div class="row"><div class="h1">Tickets</div><span class="sp"></span><div class="card kpi" style="padding:8px 12px"><span class="xs mut">Avg first reply</span><b style="font-size:18px" class="fr">0 min</b></div></div>
  <div class="grid" style="grid-template-columns:repeat(3,1fr);margin-top:14px">${['Open','In progress','Resolved'].map((h,i)=>`<div class="kc" style="background:#eef2f7;border-radius:12px;padding:10px;height:420px;position:relative"><div class="row sm b">${h}<span class="sp"></span><span class="mut c${i}"></span></div></div>`).join('')}</div>`;
 const cols=qa(m,'.kc'),cards=T.map(([id,n,p,c])=>{const e=$(`<div class="card" style="position:absolute;left:10px;right:10px;padding:10px"><div class="row xs"><span class="mut mono">${id}</span><span class="sp"></span><span class="pill ${c}">${p}</span></div><div class="b sm" style="margin-top:6px">${n}</div><div class="row xs mut" style="margin-top:6px"><span class="sla">SLA 4h</span><span class="sp"></span><span class="av" style="width:20px;height:20px;font-size:9px;background:#116dff">K</span></div></div>`);m.append(e);return e});
 const plan=[[0,0,1.4,1,3.6,2],[1,0,2.2,1,4.4,2],[2,0,3,1,5.6,2],[3,0,9,0,9,0]];
 const stOf=(p,t)=>t>=p[4]?p[5]:t>=p[2]?p[3]:p[1],changes=[1.4,2.2,3,3.6,4.4,5.6];
 const target=(i,t)=>{const p=plan[i],st=stOf(p,t),slot=plan.filter(o=>stOf(o,t)===st&&o[0]<i).length,col=cols[st];return [col.offsetLeft+10,col.offsetTop+34+slot*104,st]};
 return t=>{tick(t);const cnt=[0,0,0],tc=changes.filter(c=>c<=t).pop(),x=tc==null?1:ek(t,tc,tc+.5);
  plan.forEach((p,i)=>{const [tx,ty,st]=target(i,t),[fx,fy]=tc==null?[tx,ty]:target(i,tc-.001),e=cards[i];cnt[st]++;
   e.style.left=lerp(fx,tx,x)+'px';e.style.top=lerp(fy,ty,x)+'px';e.style.width=(cols[0].offsetWidth-20)+'px';e.style.right='auto';
   q(e,'.sla').textContent=st===2?'✓ Solved':'SLA 4h';q(e,'.sla').style.color=st===2?'#16a34a':''});
  [0,1,2].forEach(i=>q(m,'.c'+i).textContent=cnt[i]);q(m,'.fr').textContent=Math.round(lerp(0,12,ek(t,.3,1.5)))+' min'};
};
SC['support-and-maintenance-2']=()=>{ // uptime monitor
 const {cam,tick}=stage('#dcfce7','#fee2e2','#f7fdf9'),{view}=browser(cam,'status · Monitors');
 const m=admin(view,'Uptimely',['Monitors','Incidents','Status page','Alerts'],0);
 const mons=[['saffronkitchen.in','Website'],['api.saffronkitchen.in','API'],['shop.saffronkitchen.in','Store'],['mail.saffronkitchen.in','Email']];
 m.innerHTML=`<div class="row"><div class="h1">Monitors</div><span class="sp"></span><span class="pill g">99.98% uptime · 90 days</span></div>
  <div class="ban card" style="margin-top:12px;padding:10px 14px;border-color:#fecaca;background:#fef2f2;opacity:0"><b class="sm bt" style="color:#b91c1c">● api.saffronkitchen.in is down · alert sent to on-call</b></div>
  <div class="card" style="margin-top:12px;padding:4px 14px">${mons.map(([n,ty],i)=>`<div style="padding:12px 0;border-bottom:1px solid #f1f5f9"><div class="row sm"><span class="dot${i}" style="width:9px;height:9px;border-radius:50%;background:#16a34a"></span><b>${n}</b><span class="mut xs">${ty}</span><span class="sp"></span><span class="mono xs mut ms${i}">120 ms</span></div><div class="row" style="gap:2px;margin-top:8px">${[...Array(60)].map((_,j)=>`<i class="tk" style="flex:1;height:22px;border-radius:2px;background:${(i===2&&j===23)?'#f59e0b':'#22c55e'}"></i>`).join('')}</div></div>`).join('')}</div>
  <div class="card" style="margin-top:12px"><b class="sm">Response time</b><div class="rt" style="height:70px;margin-top:6px"></div></div>`;
 const tk=qa(m,'.tk');
 return t=>{tick(t);tk.forEach((e,i)=>e.style.opacity=k(t,.1+i%60*.02,.3+i%60*.02));const down=t>3&&t<5;q(m,'.dot1').style.background=down?'#e11d48':'#16a34a';
  const last=tk[60*1+59];last.style.background=t>3?(t<5?'#e11d48':'#22c55e'):'#22c55e';
  const ban=q(m,'.ban');ban.style.opacity=ek(t,3,3.3);ban.style.borderColor=t>5?'#bbf7d0':'#fecaca';ban.style.background=t>5?'#f0fdf4':'#fef2f2';q(m,'.bt').textContent=t>5?'✓ Resolved in 3 min · api.saffronkitchen.in is back up':'● api.saffronkitchen.in is down · alert sent to on-call';q(m,'.bt').style.color=t>5?'#15803d':'#b91c1c';
  [0,1,2,3].forEach(i=>q(m,'.ms'+i).textContent=(i===1&&down?'timeout':Math.round(110+i*30+12*Math.sin(t*3+i))+' ms'));
  const rt=[...Array(50)].map((_,j)=>{const x=(j+t*7);return 140+20*Math.sin(x*.4)+(down&&j>40?160:0)});q(m,'.rt').innerHTML=spark(560,70,rt,down?'#e11d48':'#16a34a')};
};
SC['support-and-maintenance-3']=()=>{ // performance audit
 const {cam,tick}=stage('#fef3c7','#dcfce7','#fffdf5'),{view}=browser(cam,'audit · saffronkitchen.in');
 view.append($(`<div style="position:absolute;inset:0;background:#fff;padding:26px 30px"><div class="row"><div class="h1">Performance report</div><span class="sp"></span><span class="pill">Mobile · 4G</span></div>
  <div class="grid" style="grid-template-columns:240px 1fr;gap:30px;margin-top:20px;align-items:center"><div style="text-align:center"><svg width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="82" stroke="#f1f5f9" stroke-width="16" fill="none"/><circle class="g" cx="100" cy="100" r="82" stroke-width="16" fill="none" stroke-linecap="round" transform="rotate(-90 100 100)"/></svg><div class="sc" style="margin-top:-128px;font:800 52px Inter">42</div><div class="mut sm" style="margin-top:44px">Performance</div></div>
  <div>${[['Largest contentful paint','4.8 s','1.2 s',4.8,1.2,'s'],['Total blocking time','890 ms','60 ms',890,60,'ms'],['Layout shift','0.31','0.02',.31,.02,''],['Page weight','6.2 MB','1.1 MB',6.2,1.1,'MB']].map(([n,a,b,x,y,u])=>`<div class="mt" data-a="${x}" data-b="${y}" data-u="${u}" style="padding:12px 0;border-bottom:1px solid #f1f5f9"><div class="row"><span class="d" style="width:10px;height:10px;border-radius:50%"></span><b class="sm">${n}</b><span class="sp"></span><b class="v mono">${a}</b></div><div class="bar" style="margin-top:8px"><i style="width:100%"></i></div></div>`).join('')}</div></div>
  <div class="row" style="margin-top:20px;gap:10px">${['Images compressed','Unused JS removed','Fonts preloaded','Caching enabled'].map(x=>`<span class="pill g fx" style="opacity:0">${check} ${x}</span>`).join('')}</div></div>`));
 const g=q(view,'.g'),L=2*Math.PI*82;
 return t=>{tick(t);const x=ek(t,1,4.6),sc=Math.round(lerp(42,97,x)),col=sc<50?'#e11d48':sc<90?'#f59e0b':'#16a34a';g.style.stroke=col;g.style.strokeDasharray=L;g.style.strokeDashoffset=L*(1-sc/100);const s=q(view,'.sc');s.textContent=sc;s.style.color=col;
  qa(view,'.mt').forEach((m,i)=>{const a=+m.dataset.a,b=+m.dataset.b,u=m.dataset.u,y=ek(t,1.2+i*.3,4.4+i*.2),v=lerp(a,b,y);q(m,'.v').textContent=(u==='ms'?Math.round(v):v.toFixed(u===''?2:1))+(u?' '+u:'');const c=y>.8?'#16a34a':y>.4?'#f59e0b':'#e11d48';q(m,'.d').style.background=c;const bi=q(m,'.bar i');bi.style.width=lerp(100,b/a*100,y)+'%';bi.style.background=c});
  qa(view,'.fx').forEach((f,i)=>show(f,t,4.4+i*.3,.3,8))};
};

/* ---------- Career Services ---------- */
SC['career-services-1']=()=>{ // resume builder
 const {cam,tick}=stage('#e0e7ff','#fce7f3','#f8f9ff'),{view}=browser(cam,'resume builder');
 const F=[['Full name','Kavin Prakash'],['Role','Frontend Developer'],['Summary','React developer with 2 years of experience building fast, accessible web apps for startups.'],['Skills','React · TypeScript · Tailwind · Node.js']];
 view.append($(`<div style="position:absolute;inset:0;background:#f1f5f9"></div>`));
 const left=$(`<div style="position:absolute;left:20px;top:20px;bottom:20px;width:330px" class="card">${F.map(([l])=>`<div class="mut xs" style="margin-top:10px">${l}</div><div class="card fv" style="padding:9px 12px;margin-top:4px;min-height:38px;font-size:13px;box-shadow:none"></div>`).join('')}<div class="btn blue dl" style="width:100%;margin-top:20px;height:42px">Download PDF</div></div>`);
 const a4=$(`<div style="position:absolute;left:380px;top:20px;width:440px;bottom:-200px;background:#fff;box-shadow:0 20px 50px rgba(15,23,42,.15);padding:32px 34px"><div class="pn" style="font:800 28px Inter;letter-spacing:-.02em"></div><div class="pr" style="color:#116dff;font-weight:600;margin-top:2px"></div><div class="xs mut" style="margin-top:6px">Chennai · kavin@mail.com · +91 98xxxxxx10</div>
  <div class="b xs" style="margin-top:18px;letter-spacing:.12em;color:#64748b">SUMMARY</div><div class="ps sm" style="margin-top:4px"></div><div class="b xs" style="margin-top:16px;letter-spacing:.12em;color:#64748b">SKILLS</div><div class="pk sm" style="margin-top:4px"></div>
  <div class="b xs ex" style="margin-top:16px;letter-spacing:.12em;color:#64748b;opacity:0">EXPERIENCE</div>${[['Frontend Developer · Brick Labs','2023 – now','Built a booking app used by 40+ salons.'],['Web Intern · Pixelwave','2022 – 2023','Shipped 12 landing pages for clients.']].map(([a,b,c])=>`<div class="exi" style="margin-top:8px;opacity:0"><div class="row sm"><b>${a}</b><span class="sp"></span><span class="mut xs">${b}</span></div><div class="sm mut">${c}</div></div>`).join('')}</div>`);
 const toast=$(`<div class="toast" style="right:24px;bottom:22px">${check} Kavin-Prakash-Resume.pdf downloaded</div>`);
 view.append(left,a4,toast);const fv=qa(left,'.fv'),cur=cursor(cam),tgt=[q(a4,'.pn'),q(a4,'.pr'),q(a4,'.ps'),q(a4,'.pk')],w=[[.3,.9],[1.1,1.7],[1.9,3.4],[3.6,4.4]];
 return t=>{tick(t);F.forEach(([,v],i)=>{typed(fv[i],v,t,w[i][0],w[i][1],1);typed(tgt[i],v,t,w[i][0],w[i][1])});show(q(a4,'.ex'),t,4.5,.3);qa(a4,'.exi').forEach((e,i)=>show(e,t,4.7+i*.25,.3));
  const dl=q(left,'.dl');dl.style.background=t>5.85?'#16a34a':'';show(toast,t,5.9,.3,12);
  cur(t,[[0,300,200],[.2,'.fv:nth-of-type(2)','','click'],[1,'.fv:nth-of-type(4)'],[1.05,'.fv:nth-of-type(4)','','click'],[1.8,'.fv:nth-of-type(6)'],[1.85,'.fv:nth-of-type(6)','','click'],[3.5,'.fv:nth-of-type(8)'],[3.55,'.fv:nth-of-type(8)','','click'],[5.5,'.dl'],[5.8,'.dl','','click'],[7,600,500]])};
};
SC['career-services-2']=()=>{ // professional profile optimisation
 const {cam,tick}=stage('#dbeafe','#e0f2fe','#f5f9ff'),{view}=browser(cam,'profile · Divya Raman');
 view.append($('<div style="position:absolute;inset:0;background:#f3f2ef"></div>'));
 const c=$(`<div class="card" style="position:absolute;left:40px;top:24px;width:500px;padding:0;overflow:hidden"><div style="height:110px;background:linear-gradient(135deg,#116dff,#8b5cf6)"></div><div style="padding:0 22px 20px"><div class="av" style="width:96px;height:96px;font-size:34px;margin-top:-48px;border:4px solid #fff;background:#0f766e">DR</div>
  <div class="b" style="font-size:22px;margin-top:8px">Divya Raman</div><div class="hl sm" style="min-height:40px"></div><div class="xs mut">Chennai, India · 500+ connections</div>
  <div class="b sm" style="margin-top:16px">Skills</div><div class="row sk" style="flex-wrap:wrap;gap:6px;margin-top:8px">${['Data analysis','SQL','Power BI','Python','Excel','Stakeholder reporting'].map(s=>`<span class="pill b">${s}</span>`).join('')}</div>
  <div class="b sm" style="margin-top:16px">About</div><div class="ab sm mut" style="margin-top:4px"></div></div></div>`);
 const side=$(`<div style="position:absolute;left:570px;top:24px;width:260px" class="col"><div class="card"><div class="b sm">Profile strength</div><div class="bar" style="margin-top:10px;height:10px"><i class="ps" style="width:35%;background:#16a34a"></i></div><div class="row xs" style="margin-top:6px"><span class="pl">Intermediate</span><span class="sp"></span><b class="pp">35%</b></div></div>
  <div class="card"><div class="mut xs">Recruiter searches you appeared in</div><div class="kpi"><b class="rs">0</b><span class="up">↑ <span class="rp">0</span>% this month</span></div></div>
  <div class="card ms" style="opacity:0"><div class="row"><span class="av" style="background:#116dff">HR</span><div><b class="sm">New message</b><div class="xs mut">“Hi Divya, are you open to a Data Analyst role?”</div></div></div></div></div>`);
 view.append(c,side);const old='Looking for opportunities',nw='Data Analyst · SQL, Power BI & Python · I turn sales data into weekly decisions';
 return t=>{tick(t);const hl=q(c,'.hl');hl.textContent=t<1.2?old:'';if(t>=1.2)typed(hl,nw,t,1.4,3,1);hl.style.color=t<1.2?'#94a3b8':'#0f172a';hl.style.textDecoration=t>.6&&t<1.2?'line-through':'';
  qa(c,'.sk .pill').forEach((p,i)=>pop(p,t,2.9+i*.18,.3));typed(q(c,'.ab'),'I help retail and D2C teams find what is driving sales. Recently built a Power BI dashboard that cut weekly reporting from 6 hours to 30 minutes.',t,3.6,5.2);
  const p=lerp(35,100,ek(t,1.4,5.4));q(side,'.ps').style.width=p+'%';q(side,'.pp').textContent=Math.round(p)+'%';q(side,'.pl').textContent=p>95?'All-star':p>60?'Advanced':'Intermediate';
  num(q(side,'.rs'),214,t,2.5,6);num(q(side,'.rp'),134,t,2.5,6);show(q(side,'.ms'),t,5.6,.4,16)};
};
SC['career-services-3']=()=>{ // portfolio website scroll
 const {cam,tick}=stage('#fef9c3','#dcfce7','#fffef5'),{view}=browser(cam,'kiko.design');
 const pg=$(`<div class="page"><div class="ph" style="height:540px;background-image:url(${IMG('kiko')});background-size:860px auto"></div>
  <div style="padding:30px 34px;background:#fff"><div class="row"><div class="h1" style="font-size:26px">Selected work</div><span class="sp"></span><span class="pill">2022 – 2025</span></div>
  <div class="grid" style="grid-template-columns:1fr 1fr;gap:18px;margin-top:16px">${[['luna','Luna Linger · Brand site'],['elite','Elite Architecture · Web'],['caras','Caras Solas · Store'],['springdale','Springdale · Real estate']].map(([im,n])=>`<div class="pj"><div class="ph" style="height:220px;border-radius:14px;background-image:url(${IMG(im)});background-size:cover;background-position:top"></div><div class="row" style="margin-top:8px"><b>${n}</b><span class="sp"></span><span class="mut">↗</span></div></div>`).join('')}</div></div></div>`);
 view.append(pg);const cur=cursor(cam),pj=qa(pg,'.pj');
 return t=>{tick(t);pg.style.transform=`translateY(${-lerp(0,520,ek(t,.8,2.2))-lerp(0,330,ek(t,4,5.4))}px)`;pj.forEach((p,i)=>show(p,t,1.6+i*.2,.4,30));
  const hov=t>2.8&&t<4?1:0;pj[0].style.transform=hov?'translateY(-6px)':'';pj[0].firstElementChild.style.boxShadow=hov?'0 20px 40px rgba(15,23,42,.2)':'';
  cur(t,[[0,600,600],[2.6,280,420],[4,280,420],[5,640,500],[7,640,500]])};
};

/* ======================= runner ======================= */
const ps=new URLSearchParams(location.search);
window.SCENES=Object.keys(SC);window.DUR=D;
window.load=async name=>{S.innerHTML='';S.style.removeProperty('--bg');window.render=SC[name]();
 await Promise.all([...document.images].map(i=>i.complete||new Promise(r=>{i.onload=i.onerror=r})));
 const urls=[...S.querySelectorAll('[style*="url("]')].map(e=>(e.style.backgroundImage.match(/url\("?([^")]+)/)||[])[1]).filter(Boolean);
 await Promise.all([...new Set(urls)].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u})));await document.fonts.ready;return true};
if(ps.get('s')){window.load(ps.get('s')).then(()=>window.render(+ps.get('t')||3))}
