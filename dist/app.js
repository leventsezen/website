import { buildBrief, emailDraft, exportBrief, services } from './brief.mjs';

const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-nav');
function setMenu(open, returnFocus = false) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Ana menüyü kapat' : 'Ana menüyü aç');
  menu.textContent = open ? 'Kapat' : 'Menü';
  nav.classList.toggle('open', open);
  if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('header') && menu.getAttribute('aria-expanded') === 'true') setMenu(false);
});
const mobile = matchMedia('(max-width: 760px)');
mobile.addEventListener('change', () => setMenu(false));

const navLinks = [...nav.querySelectorAll('a')];
const trackedSections = navLinks.map(link => document.querySelector(link.hash));
let scrollPending = false;
function updateLocation() {
  let current = null;
  for (const section of trackedSections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 160) current = section;
  }
  navLinks.forEach(link => {
    if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollPending = false;
}
addEventListener('scroll', () => {
  if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateLocation); }
}, { passive: true });
addEventListener('resize', updateLocation);
updateLocation();

const copy = {
  fill: ['Akış yolunu anlamak', 'Dolum dengesi, birleşme izleri ve hava kapanı olasılıkları incelenir. Alternatif giriş konumları ve geometri düzenlemeleri değerlendirilir.'],
  cool: ['Sıcaklık dağılımını değerlendirmek', 'Soğutma kanalı yerleşimi ve sıcaklık farklılıkları incelenir. Çevrim süresini ve parça kalitesini etkileyebilecek bölgeler değerlendirilir.'],
  warp: ['Boyutsal davranışı incelemek', 'Farklı soğuma ve çekme davranışlarının parça üzerindeki etkisi değerlendirilir. Malzeme, geometri ve proses değişkenleri birlikte ele alınır.'],
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activate(tab) {
  tabs.forEach(button => {
    button.setAttribute('aria-selected', String(button === tab));
    button.tabIndex = button === tab ? 0 : -1;
  });
  const panel = document.querySelector('#tab-content');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.querySelector('h3').textContent = copy[tab.dataset.tab][0];
  panel.querySelector('p').textContent = copy[tab.dataset.tab][1];
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', event => {
    const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next !== undefined) { event.preventDefault(); activate(tabs[next]); tabs[next].focus(); }
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#brief');
const fields = ['name', 'email', 'service', 'message'];
const draftState = document.querySelector('#draft-state');
const status = document.querySelector('#form-status');
const preview = document.querySelector('#brief-preview');
const previewBody = document.querySelector('#preview-body');
const copyStatus = document.querySelector('#copy-status');
const storageKey = 'lsezen-project-draft-v1';
const draftLifetime = 24 * 60 * 60 * 1000;
let storageAvailable = true;
let currentBrief = null;
function values() { return Object.fromEntries(fields.map(key => [key, form.elements.namedItem(key).value])); }
function hidePreview() {
  preview.hidden = true;
  currentBrief = null;
  copyStatus.textContent = '';
}
function saveDraft() {
  if (!storageAvailable) return;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ savedAt: Date.now(), values: values() }));
    draftState.textContent = 'Taslak bu sekmede korunuyor.';
  } catch {
    storageAvailable = false;
    draftState.textContent = 'Tarayıcı taslak saklamaya izin vermiyor. Özeti hazırlayıp indirebilirsiniz.';
  }
}
try {
  const raw = sessionStorage.getItem(storageKey);
  if (raw) {
    const saved = JSON.parse(raw);
    if (Date.now() - saved.savedAt < draftLifetime && saved.values && typeof saved.savedAt === 'number') {
      fields.forEach(key => {
        const field = form.elements.namedItem(key);
        const value = saved.values[key];
        if (typeof value === 'string' && (key !== 'service' || services.includes(value))) field.value = value.slice(0, field.maxLength > 0 ? field.maxLength : 200);
      });
      draftState.textContent = 'Bu sekmedeki taslağınız geri yüklendi.';
    } else { sessionStorage.removeItem(storageKey); draftState.textContent = 'Yeni bir proje özeti hazırlayabilirsiniz.'; }
  } else draftState.textContent = 'Taslağınız yalnızca bu sekmede tutulur.';
} catch {
  storageAvailable = false;
  draftState.textContent = 'Taslak geri yüklenemedi. Hazırladığınız özeti indirerek koruyabilirsiniz.';
}
form.addEventListener('input', event => {
  if (event.target.matches('input, textarea')) event.target.setCustomValidity('');
  hidePreview(); status.textContent = ''; saveDraft();
});
form.addEventListener('change', () => { hidePreview(); saveDraft(); });
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  form.elements.namedItem('service').value = link.dataset.service;
  hidePreview(); saveDraft();
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  for (const key of ['name', 'message']) {
    const field = form.elements.namedItem(key);
    field.setCustomValidity(field.value.trim() ? '' : (key === 'name' ? 'Lütfen adınızı veya firma adınızı yazın.' : 'Lütfen projenizi kısaca anlatın.'));
  }
  if (!form.reportValidity()) return;
  saveDraft();
  currentBrief = buildBrief(values());
  previewBody.value = currentBrief.body;
  document.querySelector('#preview-subject').textContent = currentBrief.subject;
  const email = emailDraft(currentBrief);
  document.querySelector('#open-email').href = email.url;
  document.querySelector('#email-guidance').textContent = email.containsBody
    ? 'E-posta uygulaması açılmazsa özeti kopyalayın veya metin dosyasını indirip info@lsezen.com adresine gönderin.'
    : 'Özetiniz e-posta bağlantısına sığmayacak kadar uzun. Metni kopyalayıp e-postanıza yapıştırın veya indirdiğiniz dosyayı ekleyin. E-posta bağlantısı yalnızca alıcıyı açar.';
  status.textContent = 'Özet hazırlandı; henüz e-posta gönderilmedi.';
  preview.hidden = false;
  document.querySelector('#preview-title').focus();
});
document.querySelector('#copy-brief').addEventListener('click', async () => {
  if (!currentBrief) return;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(exportBrief(currentBrief));
    copyStatus.textContent = 'Alıcı, konu ve proje özeti kopyalandı. E-postanıza yapıştırıp gönderebilirsiniz.';
  } catch {
    previewBody.focus(); previewBody.select();
    copyStatus.textContent = 'Otomatik kopyalama engellendi. Seçili metni Ctrl+C veya ⌘C ile kopyalayın; metin olarak da indirebilirsiniz.';
  }
});
document.querySelector('#download-brief').addEventListener('click', () => {
  if (!currentBrief) return;
  const url = URL.createObjectURL(new Blob(['\ufeff', exportBrief(currentBrief)], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'levent-sezen-proje-ozeti.txt';
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  copyStatus.textContent = 'İndirme başlatıldı. Dosyayı info@lsezen.com adresine e-postayla iletebilirsiniz.';
});
document.querySelector('#open-email').addEventListener('click', () => {
  copyStatus.textContent = 'E-posta uygulamanızda içeriği kontrol edip gönderimi tamamlayın. Açılmazsa kopyalama veya indirme seçeneğini kullanın.';
});
document.querySelector('#clear-draft').addEventListener('click', () => {
  form.reset(); fields.forEach(key => { const field = form.elements.namedItem(key); if (field.setCustomValidity) field.setCustomValidity(''); });
  hidePreview(); status.textContent = 'Form ve bu sekmedeki taslak temizlendi.';
  try { sessionStorage.removeItem(storageKey); } catch { /* Storage may be blocked. */ }
  draftState.textContent = 'Taslak temizlendi.';
});

for (const shell of document.querySelectorAll('.video-shell')) {
  const wrapper = shell.closest('.analysis-video');
  const videoStatus = wrapper.querySelector('.video-status');
  const retry = wrapper.querySelector('.video-retry');
  let timer;
  function loadVideo() {
    clearTimeout(timer);
    shell.setAttribute('aria-busy', 'true'); videoStatus.textContent = 'Video oynatıcısı yükleniyor…'; retry.hidden = true;
    const iframe = document.createElement('iframe');
    iframe.src = `https://player.vimeo.com/video/${shell.dataset.video}?autoplay=1&dnt=1`;
    iframe.title = shell.dataset.title; iframe.allow = 'autoplay; fullscreen; picture-in-picture'; iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.addEventListener('load', () => {
      clearTimeout(timer); shell.setAttribute('aria-busy', 'false');
      videoStatus.textContent = 'Video açılmadıysa kaynak bağlantısını kullanabilir veya yeniden yükleyebilirsiniz.';
      retry.hidden = false;
    }, { once: true });
    iframe.addEventListener('error', () => {
      clearTimeout(timer); shell.setAttribute('aria-busy', 'false');
      videoStatus.textContent = 'Video yüklenemedi. Kaynak bağlantısını kullanın veya yeniden deneyin.'; retry.hidden = false;
    });
    timer = setTimeout(() => {
      shell.setAttribute('aria-busy', 'false'); videoStatus.textContent = 'Video yüklemesi uzadı. Kaynak bağlantısından izleyin veya yeniden deneyin.'; retry.hidden = false;
    }, 12000);
    shell.replaceChildren(iframe);
  }
  shell.querySelector('.video-load').addEventListener('click', loadVideo);
  retry.addEventListener('click', loadVideo);
}

form.querySelector('[type=submit]').disabled = false;
