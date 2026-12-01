// Netlify function. Env vars: MAILCHIMP_API_KEY, MAILCHIMP_SERVER_PREFIX, MAILCHIMP_LIST_ID
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function subscribe(email,hp){
  if(hp)return{status:200,body:{ok:true}};
  if(!email||email.length>254||!EMAIL.test(email))return{status:400,body:{ok:false,error:"Invalid email"}};
  const{MAILCHIMP_API_KEY:k,MAILCHIMP_SERVER_PREFIX:dc,MAILCHIMP_LIST_ID:id}=process.env;
  if(!k||!dc||!id)return{status:500,body:{ok:false,error:"Not configured"}};
  const r=await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${id}/members`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Basic "+Buffer.from("x:"+k).toString("base64")},body:JSON.stringify({email_address:email.toLowerCase(),status:"pending"})});
  if(r.ok)return{status:200,body:{ok:true}};
  const d=await r.json().catch(()=>({}));
  if(d.title==="Member Exists")return{status:200,body:{ok:true,duplicate:true}};
  return{status:400,body:{ok:false,error:"Could not subscribe"}};
}
exports.handler=async(e)=>{
  if(e.httpMethod!=="POST")return{statusCode:405,body:"{}"};
  let b={};try{b=JSON.parse(e.body||"{}")}catch(x){}
  const o=await subscribe((b.email||"").trim(),b.website);
  return{statusCode:o.status,headers:{"Content-Type":"application/json"},body:JSON.stringify(o.body)};
};
