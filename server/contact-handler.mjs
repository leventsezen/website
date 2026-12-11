import { validateContact } from '../dist/contact.mjs';
import { buildBrief, recipient } from '../dist/brief.mjs';
const attempts = new Map();
const headers = { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
const json = (body, status=200) => new Response(JSON.stringify(body), { status, headers });
export function contactConfigured(env) {
  const from = env.CONTACT_FROM || '';
  const email = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;
  const match = from.match(/^[^<>\r\n]+<([^<>\r\n]+)>$/);
  return Boolean(env.RESEND_API_KEY && !/[\r\n]/.test(env.RESEND_API_KEY) && (email.test(from) || (match && email.test(match[1]))));
}
async function readJson(request) {
  if (!request.body) throw new Error('body');
  const reader = request.body.getReader();
  const chunks = []; let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 65536) { await reader.cancel(); throw new Error('large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size); let offset=0;
  for (const chunk of chunks) { bytes.set(chunk,offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function limited(ip) {
  const now = Date.now();
  for (const [key,value] of attempts) if (value.until <= now) attempts.delete(key);
  const state = attempts.get(ip) || { count:0, until:now+60000 };
  if (state.count >= 5) return true;
  if (attempts.size > 10000 && !attempts.has(ip)) return true;
  state.count++; attempts.set(ip,state); return false;
}
export async function handleContact(request, env, { fetchImpl=globalThis.fetch, timeoutMs=15000, rateLimit=true } = {}) {
  const url = new URL(request.url);
  if (url.pathname === '/api/contact/status') {
    if (request.method !== 'GET') return json({code:'method'},405);
    return json({ ready:contactConfigured(env), recipient });
  }
  if (url.pathname !== '/api/contact') return json({code:'not-found'},404);
  if (request.method !== 'POST') return json({code:'method'},405);
  if (request.headers.get('Origin') !== url.origin) return json({code:'origin'},403);
  if (!(request.headers.get('Content-Type') || '').toLowerCase().startsWith('application/json')) return json({code:'content-type'},415);
  if (!contactConfigured(env)) return json({code:'not-configured'},503);
  if (rateLimit && limited(request.headers.get('CF-Connecting-IP') || 'unknown')) return json({code:'rate-limit'},429);
  let values;
  try { values = validateContact(await readJson(request)); } catch { return json({code:'validation'},422); }
  const brief = buildBrief(values);
  const email = { from:env.CONTACT_FROM, to:[recipient], reply_to:values.email, subject:brief.subject, text:brief.body };
  const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(email)));
  const idempotency = 'contact/'+Array.from(new Uint8Array(hash), b=>b.toString(16).padStart(2,'0')).join('');
  const controller = new AbortController(); const timer=setTimeout(()=>controller.abort(),timeoutMs);
  try {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method:'POST', headers:{ Authorization:`Bearer ${env.RESEND_API_KEY}`, 'Content-Type':'application/json', 'Idempotency-Key':idempotency },
      body:JSON.stringify(email), signal:controller.signal,
    });
    if (!response.ok) return json({code:response.status===429?'rate-limit':'delivery-unavailable'},response.status===429?429:502);
    let result;
    try { result=await response.json(); } catch { return json({code:'delivery-unavailable'},502); }
    if (typeof result?.id !== 'string' || !result.id) return json({code:'delivery-unavailable'},502);
    return json({accepted:true,id:result.id});
  } catch { return json({code:controller.signal.aborted?'timeout':'delivery-unavailable'},502); }
  finally { clearTimeout(timer); }
}
