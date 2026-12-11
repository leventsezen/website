import { createServer } from 'node:http';
const {default:worker}=await import('../dist/server/index.js');
const env={ RESEND_API_KEY:process.env.RESEND_API_KEY, CONTACT_FROM:process.env.CONTACT_FROM };
createServer(async(req,res)=>{
 try {
  const origin=`http://${req.headers.host}`;
  const request=new Request(origin+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:req,duplex:'half'}:{})});
  const response=await worker.fetch(request,env);
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 } catch {res.writeHead(500);res.end('Preview error');}
}).listen(8081,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:8081'));
