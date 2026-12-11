import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact,contactConfigured } from '../server/contact-handler.mjs';
const env={RESEND_API_KEY:'unit-test-key-not-real',CONTACT_FROM:'Levent SEZEN <form@example.test>'};
const values={name:'Firma',email:'buyer@example.test',service:'Plastik akış analizi',message:'Test açıklaması'};
const req=(body=values,origin='https://example.test')=>new Request('https://example.test/api/contact',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(body)});
test('Yapılandırma yoksa gönderim kapalıdır ve API çağrılmaz',async()=>{
 assert.equal(contactConfigured({}),false);
 const status=await handleContact(new Request('https://example.test/api/contact/status'),{});
 assert.deepEqual(await status.json(),{ready:false,recipient:'info@lsezen.com'});
 const response=await handleContact(req(),{}, {fetchImpl:()=>{throw new Error('must not call');}});
 assert.equal(response.status,503);
});
test('Sunucu alıcıyı sabitler ve yanıt adresini doğrulanmış ziyaretçiye ayarlar',async()=>{
 const seen=[];
 const fetchImpl=async(url,options)=>{seen.push({url,...options});return new Response(JSON.stringify({id:'mail-123'}),{status:200});};
 for(let i=0;i<2;i++){
  const response=await handleContact(req({...values,to:'attacker@example.test'}),env,{fetchImpl,rateLimit:false});
  assert.deepEqual(await response.json(),{accepted:true,id:'mail-123'});
 }
 assert.equal(seen[0].url,'https://api.resend.com/emails');
 const payload=JSON.parse(seen[0].body);
 assert.deepEqual(payload.to,['info@lsezen.com']);assert.equal(payload.reply_to,'buyer@example.test');assert.equal(payload.from,env.CONTACT_FROM);
 assert.ok(payload.text.includes('Test açıklaması'));
 assert.equal(seen[0].headers['Idempotency-Key'],seen[1].headers['Idempotency-Key']);
 assert.equal(seen[0].headers.Authorization,'Bearer '+env.RESEND_API_KEY);
});
test('Başka köken, spam ve aşırı büyük istekler reddedilir',async()=>{
 assert.equal((await handleContact(req(values,'https://bad.example'),env)).status,403);
 assert.equal((await handleContact(req({...values,website:'spam'}),env,{rateLimit:false})).status,422);
 assert.equal((await handleContact(req({...values,message:'a'.repeat(70000)}),env,{rateLimit:false})).status,422);
});
test('Sağlayıcı hatası ve geçersiz yanıt ayrıntıları ziyaretçiye sızmaz',async()=>{
 const bad=await handleContact(req(),env,{rateLimit:false,fetchImpl:async()=>new Response(JSON.stringify({message:'SECRET internal info'}),{status:401})});
 assert.equal(bad.status,502);assert.equal(await bad.text(),'{"code":"delivery-unavailable"}');
 const missing=await handleContact(req(),env,{rateLimit:false,fetchImpl:async()=>new Response('{}')});
 assert.equal(missing.status,502);
});
test('Sık gönderim sınırlandırılır',async()=>{
 const fetchImpl=async()=>new Response(JSON.stringify({id:'test'}));
 const build=()=>new Request('https://example.test/api/contact',{method:'POST',headers:{Origin:'https://example.test','Content-Type':'application/json','CF-Connecting-IP':'192.0.2.99'},body:JSON.stringify(values)});
 for(let i=0;i<5;i++)assert.equal((await handleContact(build(),env,{fetchImpl})).status,200);
 assert.equal((await handleContact(build(),env,{fetchImpl})).status,429);
});
