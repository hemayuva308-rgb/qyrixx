/* Browser side of online payments (see server/pay.js). pay({item,total,name,email,phone,brand,ref,note})
   resolves with {ok,item,paymentId,amount} after the server has verified the payment, or throws. */
const post=async body=>{const r=await fetch('/api/pay',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({ok:false,error:'Payment service is not reachable.'}));if(!r.ok||!j.ok)throw new Error(j.error||'Payment failed.');return j};
let script;
const loadCheckout=()=>script||(script=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';
 s.onload=ok;s.onerror=()=>{script=null;no(new Error('Could not load the payment window. Check your internet and try again.'))};document.head.appendChild(s)}));
export const rupees=paise=>'₹'+(paise/100).toLocaleString('en-IN');

export async function pay(d){
 const o=await post({action:'order',...d});
 if(o.demo){
  if(!window.confirm(`Demo payment (Razorpay keys are not set yet).\n\n${o.label}: ${rupees(o.amount)}\n\nPress OK to pretend the payment succeeded.`))throw new Error('Payment cancelled.');
  return post({action:'verify',...d});
 }
 await loadCheckout();
 return new Promise((resolve,reject)=>{
  const rz=new window.Razorpay({key:o.key,order_id:o.order,amount:o.amount,currency:o.currency,name:'QYRIXX',description:o.label+(d.brand?' · '+d.brand:''),
   image:location.origin+'/assets/logo.svg',prefill:{name:d.name||'',email:d.email||'',contact:d.phone||''},theme:{color:'#116dff'},
   handler:r=>post({action:'verify',...r}).then(resolve,reject),
   modal:{ondismiss:()=>reject(new Error('Payment cancelled.'))}});
  rz.on('payment.failed',e=>reject(new Error(e?.error?.description||'Payment failed.')));
  rz.open();
 });
}
