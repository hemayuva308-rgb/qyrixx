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

export const LAYOUTS=[['left','Icon left'],['top','Icon on top'],['word','Name only'],['badge','Badge'],['stack','Stacked'],['ring','Seal']];

/* industry -> preferred icons and palettes */
export const INDUSTRIES={
 'General':{i:[],p:[]},
 'Food & restaurant':{i:['leaf','petals','drop','sun','mono-circle','cup','flame','mono-arch'],p:[1,2,8,13]},
 'Tech & software':{i:['orbit','blocks','pixel','bolt','arcs','stack','rocket','gear','cube','chat','infinity'],p:[0,3,7,12]},
 'Shop & fashion':{i:['diamond','petals','mono-ring','spark','cut','cart','crown','mono-tilt'],p:[4,6,10,3]},
 'Health & clinic':{i:['leaf','drop','mono-circle','shield','petals','heart','tooth','lotus'],p:[5,11,0,9]},
 'Education':{i:['arrow','spark','mono-square','sun','stack','cap','compass','tree','star'],p:[12,0,1,9]},
 'Finance & legal':{i:['shield','mono-hex','arrow','diamond','arcs','key','crown','mono-split'],p:[7,6,12,0]},
 'Construction & real estate':{i:['mountain','blocks','arrow','mono-hex','stack','home','cube','key'],p:[13,6,9,7]},
 'Beauty & salon':{i:['petals','spark','mono-ring','leaf','drop','scissors','lotus','eye','heart'],p:[10,4,3,6]},
 'Travel & transport':{i:['orbit','mountain','arrow','waves','sun','plane','globe','compass','anchor'],p:[9,0,5,1]},
 'Photography & media':{i:['aperture','eye','note','star','spark','mono-tilt'],p:[7,4,3,12]},
 'Pets & animals':{i:['paw','heart','leaf','home','mono-circle'],p:[1,5,9,11]}};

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
 'crown':c=>`<path d="M-46 30-40-26-16 2 0-36 16 2 40-26 46 30Z" fill="${c.p}"/><rect x="-46" y="34" width="92" height="12" rx="6" fill="${c.a}"/>`,
 'heart':c=>`<path d="M0 44C-60 4-40-44 0-18 40-44 60 4 0 44Z" fill="${c.p}"/><circle cx="20" cy="-20" r="7" fill="${c.on}" opacity=".8"/>`,
 'star':c=>`<polygon points="${poly(5,50)}" fill="${c.p}" stroke="${c.p}" stroke-width="6" stroke-linejoin="round" transform="scale(1 1)"/><polygon points="${poly(5,20,-54)}" fill="${c.a}"/>`,
 'infinity':c=>`<path d="M0 0C-16-24-48-24-48 0S-16 24 0 0 16-24 48 0 16 24 0 0Z" fill="none" stroke="${c.p}" stroke-width="12" stroke-linejoin="round"/><circle cx="34" cy="0" r="6" fill="${c.a}"/>`,
 'cube':c=>`<path d="M0-50 44-26 0-2-44-26Z" fill="${c.a}"/><path d="M-44-26 0-2V50L-44 26Z" fill="${c.p}"/><path d="M44-26 0-2V50L44 26Z" fill="${c.s}"/>`,
 'compass':c=>`<circle r="46" fill="none" stroke="${c.p}" stroke-width="7"/><path d="M0-34 10 0 0 34-10 0Z" fill="${c.p}"/><path d="M0-34 10 0H-10Z" fill="${c.a}"/>`,
 'globe':c=>`<circle r="46" fill="${c.p}"/><g fill="none" stroke="${c.on}" stroke-width="4"><ellipse rx="20" ry="46"/><path d="M-46 0H46M-40-22H40M-40 22H40"/></g>`,
 'rocket':c=>`<path d="M0-50C22-30 24 0 16 26H-16C-24 0-22-30 0-50Z" fill="${c.p}"/><circle cy="-14" r="9" fill="${c.on}"/><path d="M-16 8-34 34-14 30ZM16 8 34 34 14 30Z" fill="${c.s}"/><path d="M-9 30 0 50 9 30Z" fill="${c.a}"/>`,
 'gear':c=>Array.from({length:8},(_,i)=>`<rect x="-8" y="-50" width="16" height="20" rx="4" fill="${c.p}" transform="rotate(${i*45})"/>`).join('')+`<circle r="34" fill="${c.p}"/><circle r="14" fill="${c.bg}"/>`,
 'chat':c=>`<path d="M-44-34H44A8 8 0 0 1 52-26V18A8 8 0 0 1 44 26H-10L-30 44V26H-44A8 8 0 0 1-52 18V-26A8 8 0 0 1-44-34Z" fill="${c.p}"/>`+[-22,0,22].map(x=>`<circle cx="${x}" cy="-4" r="6" fill="${c.on}"/>`).join(''),
 'home':c=>`<path d="M-46-2 0-44 46-2V46H-46Z" fill="${c.p}"/><rect x="-12" y="14" width="24" height="32" rx="4" fill="${c.a}"/>`,
 'aperture':c=>`<circle r="48" fill="${c.p}"/>`+Array.from({length:6},(_,i)=>`<path d="M0-40 14-8-6-2Z" fill="${i%2?c.a:c.on}" opacity=".95" transform="rotate(${i*60})"/>`).join('')+`<circle r="10" fill="${c.s}"/>`,
 'note':c=>`<path d="M-10-44 34-52V18" fill="none" stroke="${c.p}" stroke-width="9" stroke-linejoin="round"/><path d="M-10-44V30" stroke="${c.p}" stroke-width="9"/><ellipse cx="-24" cy="32" rx="16" ry="12" fill="${c.p}"/><ellipse cx="20" cy="20" rx="16" ry="12" fill="${c.a}"/>`,
 'plane':c=>`<path d="M-50 4 50-40 20 44 4 14-50 4Z" fill="${c.p}"/><path d="M4 14 50-40-14 10Z" fill="${c.a}"/>`,
 'anchor':c=>`<g fill="none" stroke="${c.p}" stroke-width="9" stroke-linecap="round"><circle cy="-36" r="10"/><path d="M0-26V46M-22-10H22M-40 18C-36 40-14 46 0 46S36 40 40 18"/></g>`,
 'tree':c=>`<circle cy="-14" r="34" fill="${c.p}"/><circle cx="-20" cy="2" r="18" fill="${c.a}"/><rect x="-6" y="12" width="12" height="38" rx="5" fill="${c.s}"/>`,
 'lotus':c=>`<path d="M0-40C16-20 16 10 0 30-16 10-16-20 0-40Z" fill="${c.p}"/><path d="M-6 30C-36 26-48 0-44-20-24-14-10 4-6 30ZM6 30C36 26 48 0 44-20 24-14 10 4 6 30Z" fill="${c.a}"/><rect x="-40" y="36" width="80" height="8" rx="4" fill="${c.s}"/>`,
 'cap':c=>`<path d="M-50-8 0-32 50-8 0 16Z" fill="${c.p}"/><path d="M-28 4V24C-12 36 12 36 28 24V4L0 16Z" fill="${c.s}"/><path d="M44-6V24" stroke="${c.a}" stroke-width="5"/><circle cx="44" cy="28" r="6" fill="${c.a}"/>`,
 'cart':c=>`<path d="M-50-36H-34L-22 18H32L44-20H-28" fill="none" stroke="${c.p}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-14" cy="36" r="9" fill="${c.a}"/><circle cx="26" cy="36" r="9" fill="${c.a}"/>`,
 'flame':c=>`<path d="M0-50C30-18 40 6 30 26A32 32 0 0 1-30 26C-38 6-24-10-10-24-8-6 0 0 6 4 10-12 6-30 0-50Z" fill="${c.p}"/><path d="M0 4C14 16 16 28 8 38A12 12 0 0 1-12 32C-12 20-4 14 0 4Z" fill="${c.a}"/>`,
 'key':c=>`<circle cx="-22" cy="-14" r="24" fill="none" stroke="${c.p}" stroke-width="10"/><path d="M-4 4 40 48M24 32 34 22M34 42 44 32" stroke="${c.p}" stroke-width="10" stroke-linecap="round"/>`,
 'paw':c=>`<ellipse cy="20" rx="24" ry="20" fill="${c.p}"/>`+[[-34,-8],[-14,-30],[14,-30],[34,-8]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="13" fill="${c.a}"/>`).join(''),
 'cup':c=>`<path d="M-38-16H26V14A30 30 0 0 1-38 14Z" fill="${c.p}"/><path d="M26-6H34A12 12 0 0 1 34 18H24" fill="none" stroke="${c.p}" stroke-width="7"/><path d="M-20-30C-24-38-14-42-18-50M0-30C-4-38 6-42 2-50" fill="none" stroke="${c.a}" stroke-width="5" stroke-linecap="round"/><rect x="-46" y="40" width="80" height="7" rx="3.5" fill="${c.s}"/>`,
 'tooth':c=>`<path d="M-30-40C-10-48 10-48 30-40 46-30 40 0 30 20 24 44 14 48 10 30 6 14-6 14-10 30-14 48-24 44-30 20-40 0-46-30-30-40Z" fill="${c.p}"/>`,
 'scissors':c=>`<circle cx="-24" cy="30" r="14" fill="none" stroke="${c.p}" stroke-width="8"/><circle cx="24" cy="30" r="14" fill="none" stroke="${c.p}" stroke-width="8"/><path d="M-14 20 30-46M14 20-30-46" stroke="${c.a}" stroke-width="8" stroke-linecap="round"/>`,
 'eye':c=>`<path d="M-50 0C-24-36 24-36 50 0 24 36-24 36-50 0Z" fill="${c.p}"/><circle r="17" fill="${c.on}"/><circle r="8" fill="${c.s}"/>`,
 'mono-split':(c,I)=>`<circle r="50" fill="${c.p}"/><path d="M-50 0A50 50 0 0 0 50 0Z" fill="${c.s}"/>`+I(c.on,56,46),
 'mono-arch':(c,I)=>`<path d="M-44 50V-4A44 44 0 0 1 44-4V50Z" fill="${c.p}"/>`+I(c.on,50,40,10),
 'mono-tilt':(c,I)=>`<rect x="-40" y="-40" width="80" height="80" rx="18" fill="${c.a}" transform="rotate(12) translate(8 6)"/><rect x="-40" y="-40" width="80" height="80" rx="18" fill="${c.p}" transform="rotate(-6)"/>`+I(c.on,48,40),
 'pixel':(c,I,r)=>{let o='';for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(r()>.45){const f=r()>.75?c.a:c.p;o+=`<rect x="${-48+x*20}" y="${-48+y*20}" width="16" height="16" rx="4" fill="${f}"/>`;if(x<2)o+=`<rect x="${-48+(4-x)*20}" y="${-48+y*20}" width="16" height="16" rx="4" fill="${f}"/>`}return o||`<rect x="-8" y="-8" width="16" height="16" rx="4" fill="${c.p}"/>`}};
export const ICON_IDS=Object.keys(ICONS);
export const MONO_ICONS=['mono-circle','mono-square','mono-hex','mono-ring','shield','diamond','cut','mono-split','mono-arch','mono-tilt'];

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
 }else if(spec.layout==='stack'){
  const words=name.split(/\s+/),l1=words.length>1?words.slice(0,Math.ceil(words.length/2)).join(' '):name,l2=words.length>1?words.slice(Math.ceil(words.length/2)).join(' '):'';
  const a=textPath(f,l1,100,track),b=l2?textPath(f,l2,100,track):null,isz=Math.max(120,a.h+(b?b.h+14:0)),tx=PAD+isz+30;
  body=iconSvg(spec,fonts,c,PAD+isz/2,PAD+isz/2,isz)+put(a,c.tx,{x:tx,y:PAD+(isz-(a.h+(b?b.h+14:0)))/2})+(b?put(b,mode==='color'?c.p:c.tx,{x:tx,y:PAD+(isz-(a.h+b.h+14))/2+a.h+14}):'');
  const lineW=Math.max(a.w,b?b.w:0);W=tx+lineW+PAD;H=PAD*2+isz+(tag?tag.h+22:0);
  if(tag)body+=put(tag,c.sub,{x:PAD,y:PAD*1+isz+22});W=Math.max(W,PAD*2+(tag?tag.w:0));
 }else if(spec.layout==='ring'){
  const R=200;W=H=R*2+PAD*2;const cx=W/2,cy=H/2,txt=(name+(spec.tagline?.trim()?'  •  '+spec.tagline.trim():'')+'  •  ').toUpperCase();
  body=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${mode==='color'?c.p:c.tx}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="${R-70}" fill="none" stroke="${mode==='color'?c.a:c.tx}" stroke-width="3"/>`;
  const gl=sf.stringToGlyphs(txt),size=34,sc=size/sf.unitsPerEm,total=gl.reduce((t,g)=>t+g.advanceWidth*sc+size*.12,0),rr=R-36,k=(2*Math.PI*rr)/total;let a=-Math.PI/2;
  for(const g of gl){const adv=(g.advanceWidth*sc+size*.12)*k,mid=a+adv/rr/2,gp=g.getPath(-g.advanceWidth*sc/2,size*.35,size).toPathData(2);
   body+=`<path d="${gp}" fill="${mode==='color'?c.s:c.tx}" transform="translate(${n2(cx+Math.cos(mid)*rr)} ${n2(cy+Math.sin(mid)*rr)}) rotate(${n2(mid*180/Math.PI+90)}) scale(${n2(k)} 1)"/>`;a+=adv/rr}
  body+=iconSvg(spec,fonts,c,cx,cy,R*.9);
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

/* ---------- merchandise mockups (ambassador / campus kits): the brand on everyday things ---------- */
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
export const MERCH=[['tshirt','T-shirt'],['tote','Tote bag'],['mug','Coffee mug'],['idcard','ID card & lanyard'],['cap','Cap'],['laptop','Laptop sticker'],['phone','Phone case'],['notebook','Notebook & pen'],['bottle','Water bottle']];
export function merch(id,spec,fonts){
 const pal=PALETTES[spec.pal%PALETTES.length],ms=['badge','ring','top'].includes(spec.layout)?spec:{...spec,layout:'top'},C=makeLogo(ms,fonts,'color'),Wt=makeLogo(ms,fonts,'white');
 const ic=(cx,cy,sz,dark)=>iconSvg(spec,fonts,dark?{p:'#fff',s:'#fff',a:pal.a,on:pal.p,bg:pal.p}:colours(pal,'color'),cx,cy,sz);
 const shadow=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.09}" fill="#0f172a" opacity=".12"/>`;
 const bg=`<rect width="800" height="800" fill="#eef1f6"/><circle cx="640" cy="140" r="220" fill="${pal.a}" opacity=".14"/><circle cx="120" cy="700" r="200" fill="${pal.p}" opacity=".08"/>`;
 let b='';
 if(id==='tshirt'){const t=pal.s;b=shadow(400,740,250)+`<path d="M270 120 330 100Q400 140 470 100L530 120 660 200 610 300 560 270V710H240V270L190 300 140 200Z" fill="${t}"/><path d="M330 100Q400 160 470 100" fill="none" stroke="${shade(t,.7)}" stroke-width="10"/><path d="M240 270V710" stroke="${shade(t,.8)}" stroke-width="3"/>`+embed(Wt,300,250,200,150)}
 else if(id==='tote'){b=shadow(400,745,230)+`<path d="M320 250V170A80 80 0 0 1 480 170V250" fill="none" stroke="#d6c7a1" stroke-width="18"/><path d="M200 250H600L630 720H170Z" fill="#efe4c6"/><path d="M200 250H600L604 300H196Z" fill="#e5d7b2"/>`+embed(C,250,380,300,220)}
 else if(id==='mug'){b=shadow(380,700,200)+`<path d="M520 330H560A70 70 0 0 1 560 500H515" fill="none" stroke="#fff" stroke-width="34"/><path d="M220 260H540V620Q540 690 470 690H290Q220 690 220 620Z" fill="#fff"/><ellipse cx="380" cy="260" rx="160" ry="26" fill="#e2e8f0"/><ellipse cx="380" cy="262" rx="140" ry="18" fill="#3f2a1d"/><path d="M220 300V620Q220 690 290 690" fill="none" stroke="#e2e8f0" stroke-width="10"/>`+embed(C,255,380,250,200)}
 else if(id==='idcard'){b=`<path d="M330 0 380 220M470 0 420 220" stroke="${pal.p}" stroke-width="26"/><rect x="370" y="210" width="60" height="40" rx="8" fill="#94a3b8"/>`+shadow(400,760,180)+`<rect x="250" y="240" width="300" height="460" rx="26" fill="#fff"/><rect x="250" y="240" width="300" height="150" rx="26" fill="${pal.p}"/><rect x="250" y="340" width="300" height="50" fill="${pal.p}"/><rect x="370" y="268" width="60" height="12" rx="6" fill="#fff" opacity=".6"/>`+embed(Wt,280,295,240,80)+`<circle cx="400" cy="470" r="62" fill="#e2e8f0"/><circle cx="400" cy="452" r="24" fill="#cbd5e1"/><path d="M356 512A44 44 0 0 1 444 512" fill="#cbd5e1"/><rect x="300" y="560" width="200" height="18" rx="9" fill="${pal.s}"/><rect x="330" y="592" width="140" height="12" rx="6" fill="#94a3b8"/><rect x="290" y="636" width="220" height="34" rx="10" fill="${pal.a}" opacity=".35"/>`}
 else if(id==='cap'){b=shadow(400,640,240)+`<path d="M180 480Q180 260 400 250Q620 260 620 480Z" fill="${pal.p}"/><path d="M180 480Q400 440 620 480Q700 500 720 560Q560 520 400 530Q240 520 120 560Q120 500 180 480Z" fill="${shade(pal.p,.75)}"/><circle cx="400" cy="250" r="12" fill="${shade(pal.p,.7)}"/><path d="M400 252V470" stroke="${shade(pal.p,.85)}" stroke-width="4"/>`+ic(400,380,120,true)}
 else if(id==='laptop'){b=shadow(400,700,320)+`<rect x="140" y="170" width="520" height="350" rx="24" fill="#cbd5e1"/><rect x="150" y="180" width="500" height="330" rx="18" fill="#d9dee6"/><path d="M80 540H720L690 640H110Z" fill="#b6bfcc"/><rect x="330" y="560" width="140" height="10" rx="5" fill="#94a3b8"/><circle cx="400" cy="345" r="96" fill="#fff"/>`+ic(400,345,120)+`<rect x="500" y="420" width="120" height="60" rx="14" fill="${pal.s}"/>`+embed(Wt,510,428,100,44)}
 else if(id==='phone'){b=shadow(400,750,160)+`<rect x="270" y="90" width="260" height="620" rx="54" fill="${pal.p}"/><rect x="292" y="112" width="110" height="130" rx="34" fill="${shade(pal.p,.7)}"/><circle cx="330" cy="152" r="22" fill="#0f172a"/><circle cx="370" cy="200" r="22" fill="#0f172a"/>`+ic(400,450,140,true)+embed(Wt,310,600,180,60)}
 else if(id==='notebook'){b=shadow(380,720,250)+`<rect x="180" y="140" width="400" height="560" rx="22" fill="${pal.s}"/><rect x="180" y="140" width="34" height="560" rx="12" fill="${shade(pal.s,.7)}"/><rect x="540" y="140" width="16" height="560" fill="${pal.a}"/>`+embed(Wt,250,330,260,170)+`<g transform="rotate(-28 640 420)"><rect x="620" y="200" width="26" height="420" rx="13" fill="${pal.p}"/><path d="M620 620 633 670 646 620Z" fill="#475569"/><rect x="618" y="230" width="30" height="40" rx="6" fill="${pal.a}"/></g>`}
 else if(id==='bottle'){b=shadow(400,760,120)+`<rect x="350" y="70" width="100" height="70" rx="16" fill="#334155"/><path d="M340 140H460Q480 140 490 180L510 240V700Q510 740 470 740H330Q290 740 290 700V240L310 180Q320 140 340 140Z" fill="${pal.p}"/><rect x="300" y="250" width="16" height="420" rx="8" fill="#fff" opacity=".25"/>`+ic(400,420,120,true)+embed(Wt,320,560,160,70)}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">${bg}${b}</svg>`;
}
