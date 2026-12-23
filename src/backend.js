/* Talking to the backend: leads (enquiries, bookings, domain and publish requests) and studio websites.
   Leads go to POST /api/lead (saved in Firestore + emailed to the team).
   Without Firebase (demo mode) everything is also kept in this browser's localStorage so the CRM and studio still work. */
import {getFirestore,collection,query,orderBy,limit,onSnapshot,doc,updateDoc,deleteDoc,getDoc,getDocs,setDoc,where,serverTimestamp} from 'firebase/firestore';
import {app} from './auth';
import {CFG} from './config';

export const db=app?getFirestore(app):null;
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));dispatchEvent(new CustomEvent('qx-ls',{detail:k}));return true}catch{return false}}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

export const isAdmin=user=>!!user&&(user.demo||CFG.admins.includes(String(user.email||'').toLowerCase()));

/* ---------- leads ---------- */
export async function sendLead(data){
 const body={...data,page:location.pathname};
 let r;
 try{
  const res=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  r=await res.json().catch(()=>({ok:false,error:'Unexpected server reply.'}));
  if(!res.ok&&r.ok!==false)r={ok:false,error:'Server error '+res.status};
 }catch{r={ok:false,error:'Could not reach the server. Check your connection and try again.'}}
 if(r.ok&&!r.stored){const a=LS.get('qx-leads',[]);a.unshift({id:'local-'+uid(),...body,status:'new',createdAt:new Date().toISOString(),local:true});LS.set('qx-leads',a.slice(0,200))}
 return r;
}

const toLead=d=>{const x=d.data();return {id:d.id,...x,createdAt:x.createdAt?.toDate?x.createdAt.toDate().toISOString():x.createdAt}};
/* live list for the CRM; returns an unsubscribe function */
export function watchLeads(cb,onErr){
 if(!db){cb(LS.get('qx-leads',[]));const f=e=>(e.key||e.detail)==='qx-leads'&&cb(LS.get('qx-leads',[]));addEventListener('storage',f);addEventListener('qx-ls',f);return()=>{removeEventListener('storage',f);removeEventListener('qx-ls',f)}}
 return onSnapshot(query(collection(db,'leads'),orderBy('createdAt','desc'),limit(500)),s=>cb(s.docs.map(toLead)),onErr);
}
export async function updateLead(id,patch){
 if(!db||String(id).startsWith('local-')){const a=LS.get('qx-leads',[]).map(l=>l.id===id?{...l,...patch}:l);LS.set('qx-leads',a);return a}
 await updateDoc(doc(db,'leads',id),patch);
}
export async function removeLead(id){
 if(!db||String(id).startsWith('local-')){LS.set('qx-leads',LS.get('qx-leads',[]).filter(l=>l.id!==id));return}
 await deleteDoc(doc(db,'leads',id));
}

/* ---------- studio websites ---------- */
const cloud=user=>db&&user&&!user.demo;
export async function listSites(user){
 if(!cloud(user))return LS.get('qx-sites',[]).sort((a,b)=>(b.updatedAt||'').localeCompare(a.updatedAt||''));
 const s=await getDocs(query(collection(db,'sites'),where('ownerUid','==',user.uid)));
 return s.docs.map(d=>({id:d.id,...d.data(),updatedAt:d.data().updatedAt?.toDate?.().toISOString?.()||''})).sort((a,b)=>(b.updatedAt||'').localeCompare(a.updatedAt||''));
}
export async function loadSite(user,id){
 if(!cloud(user))return LS.get('qx-sites',[]).find(x=>x.id===id)||null;
 const d=await getDoc(doc(db,'sites',id));return d.exists()?{id:d.id,...d.data()}:null;
}
export const newSiteId=uid;
/* returns {ok, error}; Firestore documents are limited to 1 MB, so very large pictures are refused */
export async function saveSite(user,site){
 const data={...site,updatedAt:new Date().toISOString()};delete data.id;
 const size=JSON.stringify(data).length;
 if(size>950000)return {ok:false,error:'This website is too large to save (pictures take too much space). Use fewer or smaller pictures.'};
 if(!cloud(user)){const a=LS.get('qx-sites',[]).filter(x=>x.id!==site.id);a.unshift({...data,id:site.id});return LS.set('qx-sites',a.slice(0,30))?{ok:true}:{ok:false,error:'Browser storage is full. Remove a picture or an old website.'}}
 try{await setDoc(doc(db,'sites',site.id),{...data,ownerUid:user.uid,ownerEmail:user.email||'',updatedAt:serverTimestamp()});return {ok:true}}
 catch(e){return {ok:false,error:'Could not save: '+(e.code||e.message)}}
}
export async function deleteSite(user,id){
 if(!cloud(user)){LS.set('qx-sites',LS.get('qx-sites',[]).filter(x=>x.id!==id));return}
 await deleteDoc(doc(db,'sites',id));
}

/* ---------- published websites (public, anyone with the link can open /s/<id>) ----------
   Firestore collection `published`: a copy of the site made when the owner presses Publish.
   Without Firebase (demo mode) the copy is kept in this browser only, so the link works only here. */
const pubCopy=(user,site)=>({name:site.name,brand:site.brand||'',template:site.template||'',theme:site.theme,sections:site.sections.filter(s=>!s.hidden),siteId:site.id,ownerUid:user?.uid||'demo',publishedAt:new Date().toISOString()});
/* Link of a published site. With VITE_SITES_DOMAIN set (e.g. qyrixx.in, with a wildcard *.qyrixx.in domain in Vercel)
   links look like https://saffron.qyrixx.in; otherwise https://<this site>/s/saffron */
export const SITES_DOMAIN=(import.meta.env.VITE_SITES_DOMAIN||'').trim().toLowerCase();
export const siteLink=slug=>SITES_DOMAIN?`https://${slug}.${SITES_DOMAIN}`:`${location.origin}/s/${slug}`;
export const linkPrefix=()=>SITES_DOMAIN?null:`${location.host}/s/`;
export const toSlug=v=>String(v||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
const RESERVED=['www','app','api','admin','studio','login','qyrixx','mail','blog','help','support','s'];
export const slugProblem=v=>!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(v)?'Use 3 to 40 letters, numbers or dashes.':RESERVED.includes(v)?'This name is reserved. Try another.':'';
/* publish under the chosen link name; returns {ok,url,slug} or {ok:false,error} */
export async function publishSite(user,site,slug){
 slug=slug||site.slug||site.id;const bad=slugProblem(slug);if(bad)return {ok:false,error:bad};
 const data=pubCopy(user,site),old=site.slug&&site.slug!==slug?site.slug:null;
 if(JSON.stringify(data).length>950000)return {ok:false,error:'This website is too large to publish (pictures take too much space). Use fewer or smaller pictures.'};
 if(!cloud(user)){const m=LS.get('qx-pub',{});if(m[slug]&&m[slug].siteId!==site.id)return {ok:false,error:`“${slug}” is already used by another website. Try another name.`};
  m[slug]=data;if(old)delete m[old];return LS.set('qx-pub',m)?{ok:true,url:siteLink(slug),slug,local:true}:{ok:false,error:'Browser storage is full.'}}
 try{
  const ex=await getDoc(doc(db,'published',slug)).catch(()=>null);
  if(ex?.exists()&&ex.data().siteId!==site.id)return {ok:false,error:`“${slug}” is already used by another website. Try another name.`};
  await setDoc(doc(db,'published',slug),data);
  if(old)await deleteDoc(doc(db,'published',old)).catch(()=>{});
  return {ok:true,url:siteLink(slug),slug}}
 catch(e){return {ok:false,error:e.code==='permission-denied'?'Could not publish: the Firestore rules on the server are out of date, or this link name belongs to someone else. If you have not done it yet, paste firestore.rules into Firebase console > Firestore > Rules and press Publish.':'Could not publish: '+(e.code||e.message)}}
}
export async function unpublishSite(user,slug){
 if(!cloud(user)){const m=LS.get('qx-pub',{});delete m[slug];LS.set('qx-pub',m);return {ok:true}}
 try{await deleteDoc(doc(db,'published',slug));return {ok:true}}catch(e){return {ok:false,error:'Could not unpublish: '+(e.code||e.message)}}
}
export async function loadPublished(id){
 if(db){try{const d=await getDoc(doc(db,'published',id));if(d.exists())return d.data()}catch{}}
 return LS.get('qx-pub',{})[id]||null;
}
