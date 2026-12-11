export const recipient = 'info@lsezen.com';
export const services = ['Birlikte belirleyelim', 'Plastik enjeksiyon kalıbı', 'Progresif metal kesme kalıbı', 'Plastik akış analizi', 'Tasarım ve analiz birlikte'];
export function buildBrief(values) {
  const name = String(values.name || '').trim();
  const email = String(values.email || '').trim();
  const service = services.includes(values.service) ? values.service : services[0];
  const message = String(values.message || '').trim();
  return {
    subject: `Proje talebi | ${service}`,
    body: `Merhaba Levent Bey,\n\nAd / Firma: ${name}\nE-posta: ${email}\nHizmet: ${service}\n\nProje açıklaması:\n${message}\n`,
  };
}
export function emailDraft(brief) {
  const url = `mailto:${recipient}?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
  return { url: url.length <= 1800 ? url : `mailto:${recipient}`, containsBody: url.length <= 1800 };
}
export function exportBrief(brief) {
  return `Alıcı: ${recipient}\nKonu: ${brief.subject}\n\n${brief.body}`;
}
