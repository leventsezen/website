import { services } from './brief.mjs';
export const formEndpoint = '/api/contact';
export class ContactError extends Error {
  constructor(code) { super(code); this.name = 'ContactError'; this.code = code; }
}
export function validateContact(values) {
  const name = String(values.name || '').trim();
  const email = String(values.email || '').trim();
  const message = String(values.message || '').trim();
  if (values.website) throw new ContactError('spam');
  if (!name || name.length > 160 || !message || message.length > 12000 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ContactError('validation');
  return { name, email, message, service: services.includes(values.service) ? values.service : services[0], website:'' };
}
export function classifyResponse(response, data) {
  if (!response.ok) throw new ContactError(data?.code || (response.status === 429 ? 'rate-limit' : 'server'));
  if (data?.accepted !== true || typeof data.id !== 'string' || !data.id) throw new ContactError('invalid-response');
  return { accepted: true, id: data.id };
}
export async function sendContact(values, { fetchImpl = globalThis.fetch, timeoutMs = 25000 } = {}) {
  const payload = validateContact(values);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(formEndpoint, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload), signal: controller.signal,
    });
    let data;
    try { data = await response.json(); } catch { throw new ContactError('invalid-response'); }
    return classifyResponse(response, data);
  } catch (error) {
    if (error instanceof ContactError) throw error;
    throw new ContactError(controller.signal.aborted ? 'timeout' : 'network');
  } finally { clearTimeout(timer); }
}
