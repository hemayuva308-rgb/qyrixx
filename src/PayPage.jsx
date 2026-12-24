/* /pay : customer pays the 50% project advance online. The CRM's "Copy payment link" fills the form:
   /pay?total=40000&ref=<crm lead id>&name=…&phone=…&email=… */
import {useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {pay} from './pay';
import {CFG} from './config';
import {useTitle} from './Pages';

const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
export default function PayPage(){
 useTitle('Pay project advance | QYRIXX','Pay the 50% project advance to QYRIXX securely with UPI, card or net banking.');
 const [q]=useSearchParams();
 const [v,setV]=useState({name:q.get('name')||'',phone:q.get('phone')||'',email:q.get('email')||'',total:q.get('total')||'',note:''});
 const [st,setSt]=useState({}),[er,setEr]=useState({});
 const set=k=>e=>setV(o=>({...o,[k]:k==='total'?e.target.value.replace(/[^0-9]/g,''):e.target.value}));
 const total=+v.total||0,adv=Math.round(total/2),fixed=!!q.get('total');
 const go=async e=>{e.preventDefault();const E={};
  if(!v.name.trim())E.name='Enter your name.';
  if(!/^\+?[0-9 ]{10,15}$/.test(v.phone.trim()))E.phone='Enter a valid phone number.';
  if(v.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))E.email='Enter a valid email or leave it empty.';
  if(!(total>=1000&&total<=1000000))E.total='Enter the total from your quote (₹1,000 or more).';
  setEr(E);if(Object.keys(E).length)return;
  setSt({busy:true});
  try{const r=await pay({item:'advance',total,name:v.name.trim(),phone:v.phone.trim(),email:v.email.trim(),note:v.note.trim(),ref:q.get('ref')||''});setSt({done:r});scrollTo({top:0,behavior:'smooth'})}
  catch(x){setSt({er:x.message})}};
 if(st.done)return <div className="w ph1 pay"><div className="pay-ok" role="status"><span className="pay-tick" aria-hidden="true">✓</span>
  <h1>Payment received</h1><p className="lead">Thank you, {v.name.split(' ')[0]}. We have received <b>{inr(st.done.amount/100)}</b> as the 50% advance. Our team will contact you within one working day to start your project.</p>
  <p className="pay-id">Payment ID: <code>{st.done.paymentId}</code> · keep this for your records. Razorpay also sends a receipt to your email/phone.</p>
  <Link className="pill" to="/">Back to home</Link></div></div>;
 return <div className="w ph1 pay">
  <div className="pay-grid">
   <div className="pay-info">
    <span className="badge"><i/>Secure payment</span>
    <h1>Pay 50% advance</h1>
    <p className="lead">Pay half of your quoted project amount to book your slot. The remaining 50% is paid only after you approve the finished work.</p>
    <ul className="pay-steps">
     <li><b>1</b><span>We agree the scope and the total price with you.</span></li>
     <li><b>2</b><span>You pay 50% here. Work starts within one working day.</span></li>
     <li><b>3</b><span>You review, we revise, you approve — then you pay the balance.</span></li></ul>
    <div className="pay-trust"><span>UPI</span><span>Cards</span><span>Net banking</span><span>Wallets</span></div>
    <p className="pay-small">Payments are processed by Razorpay (RBI-authorised payment aggregator). QYRIXX never sees your card or UPI PIN. Questions: <a href={'mailto:'+CFG.email}>{CFG.email}</a></p>
   </div>
   <form className="pay-card" onSubmit={go} noValidate>
    <label>Quoted project total *<div className="pay-amt"><span>₹</span><input inputMode="numeric" value={v.total} onChange={set('total')} readOnly={fixed} placeholder="40000" aria-invalid={!!er.total}/></div><em className="er">{er.total}</em></label>
    <div className="pay-due"><span>Advance to pay now (50%)</span><b>{total>=1000?inr(adv):'—'}</b></div>
    <label>Full name *<input value={v.name} onChange={set('name')} autoComplete="name"/><em className="er">{er.name}</em></label>
    <label>Phone number *<input type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel"/><em className="er">{er.phone}</em></label>
    <label>Email (for the receipt)<input type="email" value={v.email} onChange={set('email')} autoComplete="email"/><em className="er">{er.email}</em></label>
    <label>Project / quote reference<input value={v.note} onChange={set('note')} placeholder="e.g. Restaurant website"/></label>
    <p className="er" role="alert">{st.er}</p>
    <button className="pill pay-btn" disabled={st.busy}>{st.busy?'Opening payment…':total>=1000?`Pay ${inr(adv)} securely`:'Pay securely'}</button>
    <p className="pay-small">By paying you agree to our <Link to="/terms">Terms</Link>. Need a quote first? <Link to="/contact">Start a project</Link>.</p>
   </form>
  </div></div>;
}
