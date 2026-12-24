/* Sends website submissions and payments to the QYRIXX CRM (repo: qyrixxcrm, endpoint /api/inbound/website).
   Environment (Vercel > Project > Settings > Environment Variables on the WEBSITE project):
     CRM_URL          address of the CRM, e.g. https://qyrixxcrm.vercel.app
     CRM_INBOUND_KEY  long random secret; put the SAME value in the CRM project as INBOUND_SECRET */
export const crmOn=()=>!!(process.env.CRM_URL&&process.env.CRM_INBOUND_KEY);
export async function sendToCrm(data){
 if(!crmOn())return null;
 const r=await fetch(process.env.CRM_URL.replace(/\/$/,'')+'/api/inbound/website',{method:'POST',
  headers:{'content-type':'application/json','x-qyrixx-key':process.env.CRM_INBOUND_KEY},body:JSON.stringify(data)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error('CRM '+r.status+': '+(j.error||'failed'));
 return j.leadId||'ok';
}
