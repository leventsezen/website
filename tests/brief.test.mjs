import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBrief, emailDraft, exportBrief } from '../dist/brief.mjs';

test('Proje özeti gerçek satır sonlarını ve Türkçe karakterleri korur', () => {
  const brief = buildBrief({ name:' Örnek Firma ', email:'ornek@example.com', service:'Plastik akış analizi', message:'İnce duvarlı parça\nMalzeme: ABS' });
  assert.ok(brief.body.includes('Merhaba Levent Bey,\n\nAd / Firma: Örnek Firma'));
  assert.ok(brief.body.includes('İnce duvarlı parça\nMalzeme: ABS'));
  assert.ok(!brief.body.includes('\\n'));
  const draft = emailDraft(brief);
  assert.equal(draft.containsBody, true);
  const query = new URLSearchParams(draft.url.split('?')[1]);
  assert.equal(query.get('body'), brief.body);
  assert.equal(query.get('subject'), brief.subject);
});
test('Uzun açıklamalar kesilmeden kopyalama ve indirme için korunur', () => {
  const message = 'Çok detaylı geometri açıklaması. '.repeat(300);
  const brief = buildBrief({ name:'Firma', email:'f@example.com', service:'Progresif metal kesme kalıbı', message });
  assert.equal(emailDraft(brief).containsBody, false);
  assert.equal(emailDraft(brief).url, 'mailto:info@lsezen.com');
  assert.ok(exportBrief(brief).includes(message.trim()));
  assert.ok(exportBrief(brief).startsWith('Alıcı: info@lsezen.com\nKonu:'));
});
test('Bilinmeyen hizmet güvenli yönlendirmeye dönüşür', () => {
  const brief = buildBrief({ service:'başka\r\nBcc: adres', message:'Modelim henüz yok' });
  assert.equal(brief.subject, 'Proje talebi | Birlikte belirleyelim');
});
