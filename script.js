// =========================================================
// Persistent Language Switcher (Survives Reload & Scrolling)
// =========================================================
const LANG_STORAGE_KEY = 'dn_kochilathu_lang';
const INVITE_OPEN_KEY = 'dn_kochilathu_opened';

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ml') return saved;
  } catch (e) {}
  return 'ml';
}

let currentLang = getSavedLanguage();

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.classList.toggle('lang-en', lang === 'en');

  const btnMl = document.getElementById('btn-ml');
  const btnEn = document.getElementById('btn-en');
  if (btnMl) btnMl.classList.toggle('active', lang === 'ml');
  if (btnEn) btnEn.classList.toggle('active', lang === 'en');

  document.title = lang === 'ml'
    ? 'പൗരോഹിത്യ സ്വീകരണം | ഡീക്കൻ ഫ്രാൻസിസ് കൊച്ചിലേത്ത്'
    : 'Priestly Ordination | Dn. Kochilathu Francis';

  document.querySelectorAll('[data-ml][data-en]').forEach((el) => {
    el.innerHTML = el.getAttribute(lang === 'ml' ? 'data-ml' : 'data-en');
  });

  document.querySelectorAll('img[data-alt-ml][data-alt-en]').forEach((img) => {
    img.alt = img.getAttribute(lang === 'ml' ? 'data-alt-ml' : 'data-alt-en');
  });

  const audio = document.getElementById('bg-music');
  const label = document.getElementById('music-label');
  if (audio && label) {
    if (!audio.paused) {
      label.textContent = lang === 'ml' ? 'നിർത്തുക' : 'Pause';
    } else {
      label.textContent = lang === 'ml' ? 'സംഗീതം' : 'Music';
    }
  }
}

function setLanguage(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {}
  applyLanguage(lang);
}

// =========================================================
// Scroll Reveal Observer for Smooth Animations
// =========================================================
function initScrollAnimations() {
  const targets = document.querySelectorAll('.reveal-scroll');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => observer.observe(el));
}

// =========================================================
// Touch to Open Invitation (Reveals Details + Starts Music)
// =========================================================
function openInvitation() {
  const details = document.getElementById('invitation-details');
  const openWrap = document.getElementById('open-invite-wrap');
  if (details) {
    details.classList.remove('is-collapsed');
    details.classList.add('is-revealed');
    initScrollAnimations();
    details.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (openWrap) {
    openWrap.style.display = 'none';
  }
  try {
    sessionStorage.setItem(INVITE_OPEN_KEY, '1');
  } catch (e) {}

  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  if (audio && audio.paused) {
    audio.play().then(() => {
      if (btn) btn.classList.add('playing');
      if (label) label.textContent = currentLang === 'ml' ? 'നിർത്തുക' : 'Pause';
    }).catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);

  const details = document.getElementById('invitation-details');
  const openWrap = document.getElementById('open-invite-wrap');
  let alreadyOpened = false;
  try {
    alreadyOpened = sessionStorage.getItem(INVITE_OPEN_KEY) === '1';
  } catch (e) {}

  if (details && !alreadyOpened) {
    details.classList.add('is-collapsed');
  } else {
    if (openWrap) openWrap.style.display = 'none';
    initScrollAnimations();
  }
});

// =========================================================
// Graceful Golden-Themed SVG Fallbacks Before Photos Are Added
// =========================================================
function handleImgFallback(imgEl, type) {
  imgEl.onerror = null;
  const fallbacks = {
    deacon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220">
      <rect width="200" height="220" fill="#2C2830"/>
      <circle cx="100" cy="80" r="36" fill="#6B587C" stroke="#F3BF4C" stroke-width="2"/>
      <path d="M38 198 C38 148, 162 148, 162 198 Z" fill="#6B587C" stroke="#F3BF4C" stroke-width="2"/>
      <rect x="94" y="130" width="12" height="16" rx="2" fill="#FAF8FB"/>
      <text x="100" y="210" font-size="11" fill="#F3BF4C" text-anchor="middle" font-family="sans-serif">assets/deacon.png</text>
    </svg>`,
    bishop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 245">
      <rect width="400" height="245" fill="#2C2830"/>
      <path d="M200 42 L236 96 L224 148 H176 L164 96 Z" fill="#6B587C" stroke="#F3BF4C" stroke-width="3"/>
      <path d="M200 64 V116 M182 88 H218" stroke="#F3BF4C" stroke-width="4" stroke-linecap="round"/>
      <text x="200" y="194" font-size="14" fill="#F3BF4C" text-anchor="middle" font-family="sans-serif">assets/bishop.jpg</text>
    </svg>`,
    church: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 245">
      <rect width="400" height="245" fill="#2C2830"/>
      <path d="M200 38 V62 M190 48 H210" stroke="#F3BF4C" stroke-width="4" stroke-linecap="round"/>
      <path d="M135 120 L200 66 L265 120 V192 H135 Z" fill="#6B587C" stroke="#F3BF4C" stroke-width="2.5"/>
      <path d="M182 192 V146 C182 134, 218 134, 218 146 V192 Z" fill="#2C2830"/>
      <text x="200" y="218" font-size="14" fill="#F3BF4C" text-anchor="middle" font-family="sans-serif">assets/church.jpg</text>
    </svg>`,
    deacon1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290">
      <rect width="400" height="290" fill="#2C2830"/>
      <circle cx="200" cy="112" r="44" fill="#6B587C" stroke="#F3BF4C" stroke-width="2.5"/>
      <path d="M120 250 C120 192, 280 192, 280 250 Z" fill="#6B587C" stroke="#F3BF4C" stroke-width="2.5"/>
      <text x="200" y="274" font-size="14" fill="#F3BF4C" text-anchor="middle" font-family="sans-serif">assets/deacon-1.jpg</text>
    </svg>`,
    deacon2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290">
      <rect width="400" height="290" fill="#2C2830"/>
      <circle cx="200" cy="112" r="44" fill="#6B587C" stroke="#F3BF4C" stroke-width="2.5"/>
      <path d="M120 250 C120 192, 280 192, 280 250 Z" fill="#6B587C" stroke="#F3BF4C" stroke-width="2.5"/>
      <text x="200" y="274" font-size="14" fill="#F3BF4C" text-anchor="middle" font-family="sans-serif">assets/deacon-2.jpg</text>
    </svg>`
  };
  imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(fallbacks[type]);
}

// =========================================================
// Countdown to Wednesday, 30 December 2026, 9:15 AM IST
// =========================================================
const targetDate = new Date('2026-12-30T09:15:00+05:30').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, targetDate - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// =========================================================
// Download .ics Calendar Invite
// =========================================================
function downloadCalendarEvent() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dn Kochilathu Francis Ordination//EN',
    'BEGIN:VEVENT',
    'DTSTART:20261230T034500Z',
    'DTEND:20261230T064500Z',
    'SUMMARY:Priestly Ordination & First Holy Qurbana - Dn. Kochilathu Francis',
    'LOCATION:Marth Mariam Church, Cholathadam, Kottayam, Kerala',
    'DESCRIPTION:Priestly Ordination of Dn. Kochilathu Francis by H.E. Mar Joseph Kallarangatt, Bishop of Palai. Map: https://maps.app.goo.gl/udhMp66Sqw5CmSHh6?g_st=ac',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Dn-Kochilathu-Francis-Ordination.ics';
  link.click();
}

// =========================================================
// Background MP3 Music Toggle (assets/sacred-background.mp3)
// =========================================================
function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');

  if (!audio.paused) {
    audio.pause();
    btn.classList.remove('playing');
    label.textContent = currentLang === 'ml' ? 'സംഗീതം' : 'Music';
    return;
  }

  audio.play()
    .then(() => {
      btn.classList.add('playing');
      label.textContent = currentLang === 'ml' ? 'നിർത്തുക' : 'Pause';
    })
    .catch(() => {
      label.textContent = currentLang === 'ml' ? 'MP3 ചേർക്കുക' : 'Add assets/sacred-background.mp3';
      setTimeout(() => {
        label.textContent = currentLang === 'ml' ? 'സംഗീതം' : 'Music';
      }, 2600);
    });
}
