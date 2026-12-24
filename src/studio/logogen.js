/* Logo & brand generator. Everything is drawn as SVG paths (text is turned into outlines with the
   fonts in public/fonts/logo), so downloaded files look the same on every computer.
   spec = {name, tagline, font, pal, icon, layout, kase}  ->  makeLogo(spec, fonts, mode) -> {svg, w, h} */
import opentype from 'opentype.js';

export const FONTS=[
 {id:'poppins-700',label:'Poppins',kase:'title'},{id:'montserrat-800',label:'Montserrat',kase:'upper'},
 {id:'playfair-700',label:'Playfair',kase:'title'},{id:'spacegrotesk-700',label:'Space Grotesk',kase:'title'},
 {id:'bebas-400',label:'Bebas Neue',kase:'upper'},{id:'righteous-400',label:'Righteous',kase:'title'},
 {id:'pacifico-400',label:'Pacifico',kase:'title'},{id:'raleway-600',label:'Raleway',kase:'upper'},
 {id:'dmserif-400',label:'DM Serif',kase:'title'},{id:'archivo-400',label:'Archivo Black',kase:'upper'},
 {id:'outfit-600',label:'Outfit',kase:'lower'},{id:'syne-800',label:'Syne',kase:'upper'}];
export const SUB_FONT='raleway-300';
export const ALL_FONT_IDS=[...FONTS.map(f=>f.id),SUB_FONT];

export const PALETTES=[
 {n:'Ocean',p:'#116dff',s:'#0b1b3f',a:'#38bdf8'},{n:'Saffron',p:'#f97316',s:'#3b1d0a',a:'#facc15'},
 {n:'Forest',p:'#15803d',s:'#0f2a1a',a:'#84cc16'},{n:'Royal',p:'#6d28d9',s:'#1e1037',a:'#f472b6'},
 {n:'Ruby',p:'#be123c',s:'#2a0a14',a:'#fb7185'},{n:'Teal',p:'#0d9488',s:'#062a27',a:'#5eead4'},
 {n:'Gold',p:'#b88a1b',s:'#1c1a17',a:'#e9c46a'},{n:'Midnight',p:'#111827',s:'#111827',a:'#6366f1'},
 {n:'Coral',p:'#ef6f53',s:'#2b1b17',a:'#2a9d8f'},{n:'Sky',p:'#0284c7',s:'#082f49',a:'#f59e0b'},
 {n:'Berry',p:'#9d174d',s:'#2d0a1c',a:'#f9a8d4'},{n:'Mint',p:'#059669',s:'#022c22',a:'#fbbf24'},
 {n:'Indigo',p:'#4338ca',s:'#14123a',a:'#22d3ee'},{n:'Earth',p:'#92400e',s:'#271307',a:'#65a30d'}];

export const LAYOUTS=[['left','Icon left'],['top','Icon on top'],['word','Name only'],['badge','Badge']];

/* industry -> preferred icons and palettes */
export const INDUSTRIES={
 'General':{i:[],p:[]},
 'Food & restaurant':{i:['leaf','petals','drop','sun','mono-circle'],p:[1,2,8,13]},
 'Tech & software':{i:['orbit','blocks','pixel','bolt','arcs','stack'],p:[0,3,7,12]},
 'Shop & fashion':{i:['diamond','petals','mono-ring','spark','cut'],p:[4,6,10,3]},
 'Health & clinic':{i:['leaf','drop','mono-circle','shield','petals'],p:[5,11,0,9]},
 'Education':{i:['arrow','spark','mono-square','sun','stack'],p:[12,0,1,9]},
 'Finance & legal':{i:['shield','mono-hex','arrow','diamond','arcs'],p:[7,6,12,0]},
 'Construction & real estate':{i:['mountain','blocks','arrow','mono-hex','stack'],p:[13,6,9,7]},
 'Beauty & salon':{i:['petals','spark','mono-ring','leaf','drop'],p:[10,4,3,6]},
 'Travel & transport':{i:['orbit','mountain','arrow','waves','sun'],p:[9,0,5,1]}};

/* ---------- helpers ---------- */
const hashStr=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
export const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cache={};
export const loadFont=id=>cache[id]||(cache[id]=fetch(`/fonts/logo/${id}.woff`).then(r=>{if(!r.ok)throw new Error('font '+id);return r.arrayBuffer()}).then(b=>opentype.parse(b)));
export const loadFonts=async ids=>{const fs=await Promise.all(ids.map(loadFont));return Object.fromEntries(ids.map((id,i)=>[id,fs[i]]))};
const n2=v=>Math.round(v*100)/100;
export const applyCase=(t,k)=>k==='upper'?t.toUpperCase():k==='lower'?t.toLowerCase():t.replace(/\b\p{L}/gu,c=>c.toUpperCase());
export const initials=name=>{const w=name.trim().split(/\s+/).filter(Boolean);return (w.length>1?w[0][0]+w[1][0]:(w[0]||'Q').slice(0,1)).toUpperCase()};

/* text -> outline path. Returns {d, x1,y1,x2,y2} (baseline at y=0) */
export function textPath(font,text,size,track=0){
 const p=new opentype.Path(),sc=size/font.unitsPerEm,gl=font.stringToGlyphs(text);let x=0;
 gl.forEach((g,i)=>{p.extend(g.getPath(x,0,size));x+=g.advanceWidth*sc+track*size;if(gl[i+1])x+=font.getKerningValue(g,gl[i+1])*sc});
 const b=p.getBoundingBox();return {d:p.toPathData(2),x1:b.x1,y1:b.y1,x2:b.x2,y2:b.y2,w:b.x2-b.x1,h:b.y2-b.y1};
}
/* place a text path so its box is centred on (cx,cy) or starts at x */
const put=(t,fill,{cx,cy,x,y})=>{const dx=cx!=null?cx-(t.x1+t.w/2):x-t.x1,dy=cy!=null?cy-(t.y1+t.h/2):y-t.y1;return `<path d="${t.d}" fill="${fill}" transform="translate(${n2(dx)} ${n2(dy)})"/>`};
const fitText=(font,text,maxW,maxH,track=0)=>{let t=textPath(font,text,100,track);const k=Math.min(maxW/t.w,maxH/t.h);return textPath(font,text,100*k,track)};

/* ---------- icons: drawn in a 100x100 box centred on 0,0. c = colours, I = initials outline maker ---------- */
const poly=(n,r,rot=-90)=>Array.from({length:n},(_,i)=>{const a=(rot+i*360/n)*Math.PI/180;return n2(Math.cos(a)*r)+','+n2(Math.sin(a)*r)}).join(' ');
export const ICONS={
 'mono-circle':(c,I)=>`<circle r="50" fill="${c.p}"/>`+I(c.on,56,46),
 'mono-square':(c,I)=>`<rect x="-50" y="-50" width="100" height="100" rx="24" fill="${c.p}"/>`+I(c.on,58,48),
 'mono-hex':(c,I)=>`<polygon points="${poly(6,52,-90)}" fill="${c.p}"/>`+I(c.on,52,42),
 'mono-ring':(c,I)=>`<circle r="45" fill="none" stroke="${c.p}" stroke-width="8"/>`+I(c.p,48,40),
 'shield':(c,I)=>`<path d="M0-50 44-36V2C44 28 24 44 0 52-24 44-44 28-44 2V-36Z" fill="${c.p}"/>`+I(c.on,46,38,-2),
 'diamond':(c,I)=>`<rect x="-36" y="-36" width="72" height="72" rx="10" transform="rotate(45)" fill="${c.p}"/>`+I(c.on,42,34),
 'cut':(c,I)=>I(c.p,96,96)+`<path d="M-60 26 60-30" stroke="${c.bg}" stroke-width="7"/><circle cx="34" cy="-34" r="9" fill="${c.a}"/>`,
 'leaf':c=>`<path d="M-6 46C-40 30-44-14-8-48 12-20 20 20-6 46Z" fill="${c.p}"/><path d="M4 46C38 40 50 4 34-30 10-10 0 20 4 46Z" fill="${c.a}"/>`,
 'spark':c=>`<path d="M0-50C6-12 12-6 50 0 12 6 6 12 0 50-6 12-12 6-50 0-12-6-6-12 0-50Z" fill="${c.p}"/><circle cx="32" cy="-32" r="8" fill="${c.a}"/>`,
 'orbit':c=>`<circle r="20" fill="${c.p}"/><ellipse rx="48" ry="18" fill="none" stroke="${c.s}" stroke-width="5" transform="rotate(-28)"/><circle cx="38" cy="-25" r="7" fill="${c.a}"/>`,
 'waves':c=>`<circle r="50" fill="${c.p}"/>`+[-16,0,16].map((y,i)=>`<path d="M-34 ${y}q8.5-10 17 0t17 0 17 0 17 0" fill="none" stroke="${i===1?c.a:c.on}" stroke-width="6" stroke-linecap="round"/>`).join(''),
 'blocks':c=>`<rect x="-48" y="-48" width="44" height="44" rx="10" fill="${c.p}"/><rect x="4" y="-48" width="44" height="44" rx="22" fill="${c.a}"/><rect x="-48" y="4" width="44" height="44" rx="22" fill="${c.s}"/><rect x="4" y="4" width="44" height="44" rx="10" fill="${c.p}"/>`,
 'arrow':c=>`<path d="M-40 34 0-6 40 34" fill="none" stroke="${c.p}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M-40 2 0-38 40 2" fill="none" stroke="${c.a}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`,
 'bolt':c=>`<circle r="50" fill="${c.s}"/><path d="M8-40-22 6H0L-8 40 24-8H2Z" fill="${c.a}"/>`,
 'mountain':c=>`<circle cx="22" cy="-26" r="12" fill="${c.a}"/><path d="M-50 40-14-22 8 14 22-6 50 40Z" fill="${c.p}"/><path d="M-14-22-4-5-14-9-24-5Z" fill="${c.bg}"/>`,
 'petals':c=>Array.from({length:6},(_,i)=>`<ellipse cy="-26" rx="13" ry="24" fill="${i%2?c.a:c.p}" transform="rotate(${i*60})"/>`).join('')+`<circle r="10" fill="${c.s}"/>`,
 'drop':c=>`<path d="M0-50C22-20 36 0 36 16A36 36 0 0 1-36 16C-36 0-22-20 0-50Z" fill="${c.p}"/><path d="M-16 14A16 16 0 0 0 0 30" fill="none" stroke="${c.on}" stroke-width="6" stroke-linecap="round"/>`,
 'sun':c=>Array.from({length:12},(_,i)=>`<rect x="-3.5" y="-50" width="7" height="16" rx="3.5" fill="${c.a}" transform="rotate(${i*30})"/>`).join('')+`<circle r="26" fill="${c.p}"/>`,
 'arcs':c=>[44,30,16].map((r,i)=>`<path d="M${-r} 40A${r} ${r} 0 0 1 ${r} 40" fill="none" stroke="${[c.p,c.a,c.s][i]}" stroke-width="10" stroke-linecap="round" transform="translate(0 -14)"/>`).join(''),
 'stack':c=>[[-30,c.p],[-4,c.a],[22,c.s]].map(([y,f])=>`<rect x="-44" y="${y}" width="88" height="20" rx="10" fill="${f}" transform="skewX(-18)"/>`).join(''),
 'pixel':(c,I,r)=>{let o='';for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(r()>.45){const f=r()>.75?c.a:c.p;o+=`<rect x="${-48+x*20}" y="${-48+y*20}" width="16" height="16" rx="4" fill="${f}"/>`;if(x<2)o+=`<rect x="${-48+(4-x)*20}" y="${-48+y*20}" width="16" height="16" rx="4" fill="${f}"/>`}return o||`<rect x="-8" y="-8" width="16" height="16" rx="4" fill="${c.p}"/>`}};
export const ICON_IDS=Object.keys(ICONS);
export const MONO_ICONS=['mono-circle','mono-square','mono-hex','mono-ring','shield','diamond','cut'];

/* colours for a drawing mode: colour on light, all-black, all-white (for dark backgrounds) */
function colours(pal,mode){
 if(mode==='black')return {p:'#000',s:'#000',a:'#000',on:'#fff',bg:'#fff',tx:'#000',sub:'#000'};
 if(mode==='white')return {p:'#fff',s:'#fff',a:'#fff',on:pal.p,bg:pal.p,tx:'#fff',sub:'#fff'};
 return {p:pal.p,s:pal.s,a:pal.a,on:'#fff',bg:'#fff',tx:pal.s,sub:pal.p};
}
/* icon group string at (cx,cy) with size sz */
export function iconSvg(spec,fonts,c,cx,cy,sz){
 const f=fonts[spec.font],ini=initials(spec.name),r=rng(hashStr(spec.name+spec.icon));
 const I=(fill,mw,mh,oy=0)=>{const t=fitText(f,ini.length>1&&mw<60?ini:ini,mw,mh);return put(t,fill,{cx:0,cy:oy})};
 return `<g transform="translate(${n2(cx)} ${n2(cy)}) scale(${n2(sz/100)})">${ICONS[spec.icon](c,I,r)}</g>`;
}

/* ---------- the logo ---------- */
export function makeLogo(spec,fonts,mode='color'){
 const pal=PALETTES[spec.pal%PALETTES.length],c=colours(pal,mode),f=fonts[spec.font],sf=fonts[SUB_FONT];
 const kase=spec.kase||FONTS.find(x=>x.id===spec.font)?.kase||'title',name=applyCase(spec.name.trim()||'Brand',kase);
 const track=kase==='upper'?.06:0,nt=textPath(f,name,100,track),tag=spec.tagline?.trim()?textPath(sf,spec.tagline.trim().toUpperCase(),26,.22):null;
 const PAD=24;let body='',W,H;
 if(spec.layout==='left'){
  const isz=Math.max(110,nt.h*1.35+(tag?40:0)),tx=PAD+isz+34,blockH=nt.h+(tag?tag.h+18:0),top=PAD+(isz-blockH)/2;
  body=iconSvg(spec,fonts,c,PAD+isz/2,PAD+isz/2,isz)+put(nt,c.tx,{x:tx,y:top})+(tag?put(tag,c.sub,{x:tx+2,y:top+nt.h+18}):'');
  W=tx+Math.max(nt.w,tag?tag.w:0)+PAD;H=PAD*2+isz;
 }else if(spec.layout==='top'){
  const isz=130,w=Math.max(nt.w,tag?tag.w:0,isz);W=w+PAD*2;
  body=iconSvg(spec,fonts,c,W/2,PAD+isz/2,isz)+put(nt,c.tx,{cx:W/2,cy:PAD+isz+30+nt.h/2})+(tag?put(tag,c.sub,{cx:W/2,cy:PAD+isz+30+nt.h+20+tag.h/2}):'');
  H=PAD+isz+30+nt.h+(tag?20+tag.h:0)+PAD;
 }else if(spec.layout==='badge'){
  const R=Math.max(150,nt.w/2+40);W=H=R*2+PAD*2;const cx=W/2,cy=H/2,fit=fitText(f,name,R*1.62,R*.5,track);
  body=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${mode==='white'?'none':c.p}" stroke="${mode==='white'?'#fff':'none'}" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${R-14}" fill="none" stroke="${mode==='color'?c.a:c.on}" stroke-width="3" opacity=".9"/>`
   +iconSvg({...spec,icon:MONO_ICONS.includes(spec.icon)?'spark':spec.icon},fonts,{...c,p:c.on,s:c.on,a:mode==='color'?c.a:c.on,on:c.p},cx,cy-R*.42,R*.42)
   +put(fit,c.on,{cx,cy:cy+R*.08})+(tag?put(fitText(sf,spec.tagline.trim().toUpperCase(),R*1.1,R*.1,.22),c.on,{cx,cy:cy+R*.5}):'');
 }else{/* word */
  const bar=`<rect x="${PAD}" y="${PAD+nt.h+16}" width="${n2(Math.min(nt.w,120))}" height="10" rx="5" fill="${mode==='color'?c.a:c.tx}"/>`;
  body=put(nt,c.tx,{x:PAD,y:PAD})+`<circle cx="${n2(PAD+nt.w+18)}" cy="${n2(PAD+nt.h-9)}" r="9" fill="${mode==='color'?c.p:c.tx}"/>`+bar+(tag?put(tag,c.sub,{x:PAD+2,y:PAD+nt.h+42}):'');
  W=PAD*2+nt.w+30;H=PAD+nt.h+(tag?42+tag.h:26)+PAD;
 }
 W=Math.ceil(W);H=Math.ceil(H);
 return {w:W,h:H,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`};
}
/* square icon only (app icon / social avatar) */
export function makeIcon(spec,fonts,size=512,round=false){
 const pal=PALETTES[spec.pal%PALETTES.length],c=colours(pal,'color');
 const inner=iconSvg(spec,fonts,MONO_ICONS.includes(spec.icon)?c:{...c},size/2,size/2,size*.62);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${round?`<circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="#fff"/>`:`<rect width="${size}" height="${size}" fill="#fff"/>`}${inner}</svg>`;
}
const embed=(l,x,y,w,h)=>{const k=Math.min(w/l.w,h/l.h),dw=l.w*k,dh=l.h*k;return `<g transform="translate(${n2(x+(w-dw)/2)} ${n2(y+(h-dh)/2)}) scale(${n2(k)})">${l.svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`};

/* brand sheet: logo versions, colours, fonts, business card, social avatar (one 1600x1000 picture) */
export function brandSheet(spec,fonts){
 const pal=PALETTES[spec.pal%PALETTES.length],f=fonts[spec.font],sf=fonts[SUB_FONT];
 const L=makeLogo(spec,fonts,'color'),Wh=makeLogo(spec,fonts,'white'),Bk=makeLogo(spec,fonts,'black');
 const T=(font,t,size,fill,x,y,track=0)=>put(textPath(font,t,size,track),fill,{x,y});
 const sw=[[pal.p,'Primary'],[pal.s,'Dark'],[pal.a,'Accent'],['#ffffff','White']];
 const iconOnly={...spec};
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
<rect width="1600" height="1000" fill="#f6f7fb"/>
${T(sf,'BRAND GUIDE',22,'#64748b',60,52,.3)}${T(f,applyCase(spec.name,FONTS.find(x=>x.id===spec.font)?.kase),44,pal.s,60,90)}
<rect x="60" y="170" width="700" height="380" rx="28" fill="#fff"/>${embed(L,100,210,620,300)}
<rect x="790" y="170" width="360" height="180" rx="24" fill="${pal.p}"/>${embed(Wh,820,195,300,130)}
<rect x="1180" y="170" width="360" height="180" rx="24" fill="#fff"/>${embed(Bk,1210,195,300,130)}
<rect x="790" y="370" width="180" height="180" rx="24" fill="${pal.s}"/>${iconSvg(spec,fonts,{p:'#fff',s:'#fff',a:pal.a,on:pal.s,bg:pal.s},880,460,110)}
<circle cx="1080" cy="460" r="90" fill="#fff"/>${iconSvg(iconOnly,fonts,{p:pal.p,s:pal.s,a:pal.a,on:'#fff',bg:'#fff'},1080,460,110)}
<rect x="1190" y="370" width="350" height="180" rx="24" fill="#fff"/>${T(f,'Aa',80,pal.s,1215,400)}${put(fitText(sf,(FONTS.find(x=>x.id===spec.font)?.label||'').toUpperCase(),170,15,.2),'#64748b',{x:1345,y:425})}${put(fitText(sf,'RALEWAY LIGHT',170,15,.2),'#64748b',{x:1345,y:465})}
${sw.map(([hx,n],i)=>`<rect x="${60+i*175}" y="590" width="155" height="155" rx="22" fill="${hx}" stroke="#e2e8f0"/>`+T(sf,n.toUpperCase(),17,'#334155',60+i*175,760,.2)+T(sf,hx.toUpperCase(),17,'#64748b',60+i*175,786,.1)).join('')}
<g transform="translate(790 590)"><rect width="370" height="215" rx="18" fill="#fff" stroke="#e2e8f0"/>${embed(L,30,30,230,90)}${T(sf,'YOUR NAME',18,pal.s,30,150,.2)}${T(sf,'+91 00000 00000  ·  HELLO@BRAND.COM',13,'#64748b',30,180,.1)}</g>
<g transform="translate(1180 590)"><rect width="360" height="215" rx="18" fill="${pal.p}"/>${embed(Wh,40,40,280,135)}</g>
${T(sf,'MADE WITH QYRIXX LOGO & BRAND STUDIO',15,'#94a3b8',60,940,.25)}
</svg>`;
}

/* 12 suggestions for a name. page = "More ideas" counter */
export function suggest(name,industry='General',page=0,n=12){
 const r=rng(hashStr(name.toLowerCase()+'|'+industry)+page*7919),pref=INDUSTRIES[industry]||INDUSTRIES.General;
 const pick=a=>a[Math.floor(r()*a.length)],out=[],seen=new Set();
 for(let k=0;out.length<n&&k<n*6;k++){
  const icon=pref.i.length&&r()<.55?pick(pref.i):pick(ICON_IDS),font=pick(FONTS).id,pal=pref.p.length&&r()<.6?pick(pref.p):Math.floor(r()*PALETTES.length);
  const layout=LAYOUTS[(out.length+page)%LAYOUTS.length][0],key=icon+font+pal+layout;
  if(seen.has(key))continue;seen.add(key);out.push({icon,font,pal,layout});
 }
 return out;
}
export const specKey=s=>[s.name.trim().toLowerCase(),s.tagline?.trim().toLowerCase()||'',s.font,s.pal,s.icon,s.layout].join('|');

/* SVG string -> PNG Blob (transparent unless bg) */
export async function svgToPng(svg,width,bg){
 const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),w=+m[1],h=+m[2],k=width/w;
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();
 const cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);const x=cv.getContext('2d');
 if(bg){x.fillStyle=bg;x.fillRect(0,0,cv.width,cv.height)}x.drawImage(img,0,0,cv.width,cv.height);
 return new Promise(ok=>cv.toBlob(ok,'image/png'));
}
