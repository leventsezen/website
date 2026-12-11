import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContact, classifyResponse, sendContact } from '../dist/contact.mjs';
const values={name:'Örnek Firma',email:'test@example.com',service:'Plastik akış analizi',message:'İnce duvarlı parça\nMalzeme: ABS'};
test('Tarayıcı yalnız aynı site API adresine gönderir',async()=>{
 let captured;
 const result=await sendContact(values,{fetchImpl:async(url,options)=>{captured={url,...options};return {ok:true,json:async()=>({accepted:true,id:'mail-test'})};}});
 assert.equal(result.id,'mail-test');assert.equal(captured.url,'/api/contact');assert.equal(captured.credentials,'same-origin');
 assert.equal(JSON.parse(captured.body).message,values.message);assert.ok(!captured.body.includes('RESEND_API_KEY'));
});
test('Gönderim onayı olmadan başarı sayılmaz',()=>{
 assert.throws(()=>classifyResponse({ok:true},{accepted:true}),e=>e.code==='invalid-response');
 assert.throws(()=>classifyResponse({ok:false,status:503},{code:'not-configured'}),e=>e.code==='not-configured');
});
test('Doğrulama ve spam tuzağı ağ isteğinden önce engellenir',()=>{
 assert.throws(()=>validateContact({...values,email:'bad\nBcc:foo@bar.com'}),e=>e.code==='validation');
 assert.throws(()=>validateContact({...values,message:' '.repeat(10)}),e=>e.code==='validation');
 assert.throws(()=>validateContact({...values,website:'spam.example'}),e=>e.code==='spam');
 assert.equal(validateContact({...values,message:'ş'.repeat(12000)}).message.length,12000);
});
test('Ağ hatası ve geçersiz cevap başarısız sonuç döndürür',async()=>{
 await assert.rejects(sendContact(values,{fetchImpl:async()=>{throw new TypeError('network');}}),e=>e.code==='network');
 await assert.rejects(sendContact(values,{fetchImpl:async()=>({ok:true,json:async()=>{throw new Error('HTML');}})}),e=>e.code==='invalid-response');
});
test('Zaman aşımı isteği durdurur',async()=>{
 await assert.rejects(sendContact(values,{timeoutMs:5,fetchImpl:async(url,{signal})=>new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(new Error('abort')),{once:true}))}),e=>e.code==='timeout');
});
