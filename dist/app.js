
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

try { sessionStorage.removeItem('lsezen-project-draft-v1'); } catch { /* Storage may be blocked. */ }

const contactEmail = document.querySelector('.contact-email');
const contactService = document.querySelector('#contact-service');
document.querySelectorAll('a[href="#teklif"]').forEach(link => {
  link.addEventListener('click', () => {
    const service = link.dataset.service;
    contactEmail.href = service
      ? 'mailto:info@lsezen.com?subject=' + encodeURIComponent(service + ' — Proje talebi')
      : 'mailto:info@lsezen.com';
    contactService.textContent = service ? 'Seçilen hizmet: ' + service + '. E-posta konusu hazır.' : '';
    contactService.hidden = !service;
  });
});
