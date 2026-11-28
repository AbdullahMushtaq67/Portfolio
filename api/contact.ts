/** Vercel serverless contact endpoint. Requires verified Resend sender domain. */
export default async function handler(req:any,res:any){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'})}
 if(!String(req.headers['content-type']||'').includes('application/json'))return res.status(415).json({error:'JSON request required'});
 if(Number(req.headers['content-length']||0)>12000)return res.status(413).json({error:'Message too large'});
 const b=req.body||{};const clean=(s:unknown,max:number)=>typeof s==='string'?s.trim().slice(0,max):'';
 if(b.website)return res.status(200).json({ok:true});
 const name=clean(b.name,90),email=clean(b.email,200),company=clean(b.company,140),message=clean(b.message,5000);
 if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<10||String(b.message||'').length>5000)
  return res.status(400).json({error:'Please enter valid contact details'});
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM_EMAIL;
 if(!key||!from)return res.status(503).json({error:'Email delivery has not been configured yet'});
 const text=['Portfolio enquiry','Name: '+name,'Email: '+email,'Company: '+(company||'Not supplied'),'','Message:',message].join('\n');
 try{
  const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:'abdullah.mushtaq6876@gmail.com',reply_to:email,subject:'Portfolio enquiry from '+name,text})});
  if(!result.ok){console.error('Resend rejected',result.status);return res.status(502).json({error:'Unable to deliver email'})}
  return res.status(200).json({ok:true})
 }catch(e){console.error('Email transport unavailable');return res.status(502).json({error:'Email delivery temporarily unavailable'})}
}
