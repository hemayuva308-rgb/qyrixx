/* Online payments with Razorpay (UPI, cards, net banking, wallets). Used by api/pay.js and the Vite dev server.
   POST /api/pay {action:'order', item, ...}  -> creates a Razorpay order (amount is decided HERE, never by the browser)
   POST /api/pay {action:'verify', razorpay_order_id, razorpay_payment_id, razorpay_signature}
        -> checks the signature, reads the payment from Razorpay and records it in the CRM.
   Environment (Vercel > Settings > Environment Variables):
     RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET   from Razorpay Dashboard > Account & Settings > API keys
     PRICE_LOGO, PRICE_BRANDKIT            optional, rupees (default 499 and 1499)
   Without Razorpay keys, a "demo" payment is used on localhost and preview deployments only. */
import crypto from 'node:crypto';
import {sendToCrm} from './crm.js';

const ITEMS={
 logo:{label:'Logo',price:()=>+process.env.PRICE_LOGO||499},
 brandkit:{label:'Brand kit',price:()=>+process.env.PRICE_BRANDKIT||1499},
 upgrade:{label:'Brand kit upgrade',price:()=>(+process.env.PRICE_BRANDKIT||1499)-(+process.env.PRICE_LOGO||499)},
 advance:{label:'50% project advance'}};
const keys=()=>({id:process.env.RAZORPAY_KEY_ID,secret:process.env.RAZORPAY_KEY_SECRET});
const live=()=>process.env.VERCEL_ENV==='production';
const str=(v,n)=>v==null?'':String(v).replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n);
const rzp=async(path,body)=>{const k=keys();const r=await fetch('https://api.razorpay.com/v1'+path,{method:body?'POST':'GET',
 headers:{'content-type':'application/json',authorization:'Basic '+Buffer.from(k.id+':'+k.secret).toString('base64')},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j?.error?.description||'Razorpay '+r.status);return j};

/* Amount in rupees for an item. For the advance it is half of the quoted total (₹1,000 to ₹10,00,000). */
export function amountFor(item,total){
 if(item==='advance'){const t=Math.round(+total);if(!(t>=1000&&t<=1000000))return {error:'Enter the quoted total (between ₹1,000 and ₹10,00,000).'};return {rupees:Math.round(t/2)}}
 const it=ITEMS[item];return it?{rupees:it.price()}:{error:'Unknown item.'};
}
const customer=b=>({name:str(b.name,120),email:str(b.email,160),phone:str(b.phone,20),brand:str(b.brand,80),ref:str(b.ref,40),note:str(b.note,300),total:str(b.total,12)});

async function record(item,cust,pay){
 /* never fail the customer's payment because the CRM is down: log and carry on */
 try{await sendToCrm({type:'payment',name:cust.name||'Website customer',email:cust.email||undefined,phone:cust.phone||undefined,ref:cust.ref||undefined,
  service:ITEMS[item].label,company:cust.brand||undefined,
  message:[cust.brand&&'Brand name: '+cust.brand,item==='advance'&&cust.total&&'Quoted total: ₹'+cust.total,cust.note].filter(Boolean).join('\n')||undefined,
  payment:{id:pay.id,orderId:pay.order_id,amount:pay.amount/100,currency:pay.currency||'INR',purpose:ITEMS[item].label,status:pay.status==='captured'?'PAID':pay.status==='authorized'?'AUTHORIZED':'FAILED'}})}
 catch(e){console.error('payment not sent to CRM',pay.id,e.message)}
}

export default async function handler(req,res){
 const send=(c,o)=>{res.statusCode=c;res.setHeader('content-type','application/json');res.end(JSON.stringify(o))};
 if(req.method!=='POST')return send(405,{ok:false,error:'Use POST.'});
 let b=req.body;
 if(b===undefined){let raw='';for await(const c of req){raw+=c;if(raw.length>1e4)return send(413,{ok:false})}try{b=JSON.parse(raw||'{}')}catch{return send(400,{ok:false,error:'Invalid JSON.'})}}
 else if(typeof b==='string'){try{b=JSON.parse(b)}catch{return send(400,{ok:false,error:'Invalid JSON.'})}}
 const k=keys(),hasKeys=!!(k.id&&k.secret);

 if(b.action==='order'){
  const item=ITEMS[b.item]?b.item:null;if(!item)return send(400,{ok:false,error:'Unknown item.'});
  const a=amountFor(item,b.total);if(a.error)return send(400,{ok:false,error:a.error});
  const cust=customer(b);
  if(item==='advance'&&(!cust.name||!/^\+?[0-9 ]{10,15}$/.test(cust.phone)))return send(400,{ok:false,error:'Enter your name and phone number.'});
  if(!hasKeys){if(live())return send(503,{ok:false,error:'Online payment is being set up. Please contact us to pay.'});
   return send(200,{ok:true,demo:true,amount:a.rupees*100,currency:'INR',label:ITEMS[item].label})}
  try{const o=await rzp('/orders',{amount:a.rupees*100,currency:'INR',receipt:'qx_'+Date.now().toString(36),
    notes:{item,...Object.fromEntries(Object.entries(cust).filter(([,v])=>v))}});
   return send(200,{ok:true,key:k.id,order:o.id,amount:o.amount,currency:o.currency,label:ITEMS[item].label})}
  catch(e){console.error('order',e.message);return send(502,{ok:false,error:'Could not start the payment. Please try again.'})}
 }

 if(b.action==='verify'){
  if(!hasKeys){
   if(live())return send(503,{ok:false,error:'Online payment is not set up.'});
   const item=ITEMS[b.item]?b.item:null,a=item&&amountFor(item,b.total);if(!item||a.error)return send(400,{ok:false});
   const pay={id:'demo_'+crypto.randomBytes(6).toString('hex'),order_id:'demo',amount:a.rupees*100,currency:'INR',status:'captured'};
   await record(item,customer(b),pay);return send(200,{ok:true,demo:true,item,paymentId:pay.id,amount:pay.amount})}
  const oid=str(b.razorpay_order_id,60),pid=str(b.razorpay_payment_id,60),sig=str(b.razorpay_signature,200);
  const want=crypto.createHmac('sha256',k.secret).update(oid+'|'+pid).digest('hex');
  if(!sig||sig.length!==want.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(want)))return send(400,{ok:false,error:'Payment could not be verified.'});
  try{
   const [o,p]=await Promise.all([rzp('/orders/'+oid),rzp('/payments/'+pid)]);
   if(p.order_id!==oid||!['captured','authorized'].includes(p.status))return send(400,{ok:false,error:'Payment not completed.'});
   const n=o.notes||{},item=ITEMS[n.item]?n.item:'advance';
   await record(item,{...customer(n)},p);
   return send(200,{ok:true,item,paymentId:p.id,amount:p.amount,brand:n.brand||''});
  }catch(e){console.error('verify',e.message);return send(502,{ok:false,error:'Payment received but we could not confirm it yet. Please contact us with ID '+pid})}
 }
 send(400,{ok:false,error:'Unknown action.'});
}
