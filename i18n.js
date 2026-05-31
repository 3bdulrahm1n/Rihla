/* ============================================================
   i18n.js — Shared language & theme system for all pages
   ============================================================ */

const TRANSLATIONS = {
  en: {
    /* ── NAV (shared) ── */
    home:          'Home',
    works:         'Works',
    contact:       'Contact',
    about:         'About Me',
    portfolios:    'Portfolios',
    pricing:       'Pricing',
    agreement:     'Agreement',
    homePage:      'Home-Page',
    getStarted:    'Get Started',

    /* ── DOTS MENU ── */
    language:      'Language',
    darkMode:      'Dark Mode',

    /* ── HERO (index) ── */
    heroTitle1:    'CREATIVE',
    heroTitle2:    'EDITOR',
    heroSubtitle:  'Interactive designs that bring your ideas to life',
    whoAmI:        'Who am I?',
    cardLabel1:    'Creative Editor',
    cardLabel2:    'Editor at Work',

    /* ── ABOUT (index) ── */
    aboutTitle:    'About',
    aboutMe:       'me',
    aboutText:     "I'm a 3D editor bringing ideas to life through motion and depth. I craft visuals that blend creativity with precision and emotion. Using Blender I shape detailed 3D scenes with realistic textures and lighting. Every project is built to deliver stunning immersive visual experiences.",
    skillsTitle:   'Skills',

    /* ── WORKS (index) ── */
    worksTitle:    'My recent',
    worksSpan:     'works',

    /* ── CONTACT (shared) ── */
    contactTitle:  'Got a project in',
    contactSpan:   'mind?',
    contactText:   "Let's collaborate and create something amazing together. Get in touch with me today!",
    yourName:      'Your name',
    namePlaceholder: 'Enter your name',
    yourEmail:     'Your email',
    emailPlaceholder: 'Enter your email',
    yourMessage:   'Your message',
    messagePlaceholder: 'Tell me about your project...',
    sendMessage:   'Send Message',

    /* ── FOOTER (shared) ── */
    footerTagline: 'Creating beautiful digital experiences',
    quickLinks:    'Quick Links',
    followMe:      'Follow',
    footerHome:    'Home',
    footerAbout:   'About',
    footerWorks:   'Works',
    copyright:     '© 2024 HeadDeveloper. All rights reserved.',
    terms:         'Terms of Service',
    privacy:       'Privacy Policy',

    /* ── AGREEMENT ── */
    agreementTitle:  'Employment',
    agreementSpan:   'Agreement',

    /* ── 3D PAGE ── */
    /* (no extra text beyond shared contact/footer) */
  },

  ar: {
    /* ── NAV (shared) ── */
    home:          'الرئيسية',
    works:         'الأعمال',
    contact:       'تواصل',
    about:         'من أنا',
    portfolios:    'الأعمال',
    pricing:       'الأسعار',
    agreement:     'اتفاقية',
    homePage:      'الصفحة الرئيسية',
    getStarted:    'ابدأ الآن',

    /* ── DOTS MENU ── */
    language:      'اللغة',
    darkMode:      'الوضع الداكن',

    /* ── HERO (index) ── */
    heroTitle1:    'مبدع',
    heroTitle2:    'محرر',
    heroSubtitle:  'تصاميم تفاعلية تُحوّل أفكارك إلى واقع',
    whoAmI:        'من أنا؟',
    cardLabel1:    'محرر مبدع',
    cardLabel2:    'في العمل',

    /* ── ABOUT (index) ── */
    aboutTitle:    'عن',
    aboutMe:       'نفسي',
    aboutText:     'أنا محرر ثلاثي الأبعاد أُحيي الأفكار من خلال الحركة والعمق. أصنع مرئيات تمزج بين الإبداع والدقة والعاطفة. أستخدم Blender لبناء مشاهد ثلاثية الأبعاد مفصّلة بإضاءة وملمس واقعيين. كل مشروع يُبنى لتقديم تجربة بصرية مبهرة وغامرة.',
    skillsTitle:   'المهارات',

    /* ── WORKS (index) ── */
    worksTitle:    'أعمالي',
    worksSpan:     'الأخيرة',

    /* ── CONTACT (shared) ── */
    contactTitle:  'لديك مشروع',
    contactSpan:   'في ذهنك؟',
    contactText:   'لنتعاون معاً ونبتكر شيئاً رائعاً. تواصل معي اليوم!',
    yourName:      'اسمك',
    namePlaceholder: 'أدخل اسمك',
    yourEmail:     'بريدك الإلكتروني',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    yourMessage:   'رسالتك',
    messagePlaceholder: 'أخبرني عن مشروعك...',
    sendMessage:   'إرسال الرسالة',

    /* ── FOOTER (shared) ── */
    footerTagline: 'نبتكر تجارب رقمية جميلة',
    quickLinks:    'روابط سريعة',
    followMe:      'تابعني',
    footerHome:    'الرئيسية',
    footerAbout:   'عني',
    footerWorks:   'الأعمال',
    copyright:     '© 2024 HeadDeveloper. جميع الحقوق محفوظة.',
    terms:         'شروط الخدمة',
    privacy:       'سياسة الخصوصية',

    /* ── AGREEMENT ── */
    agreementTitle:  'اتفاقية',
    agreementSpan:   'التوظيف',

    /* ── 3D PAGE ── */
    /* (no extra text beyond shared contact/footer) */
  }
};

/* ─────────────────────────────────────────
   DOTS MENU HTML — injected into every page
───────────────────────────────────────── */
const DOTS_MENU_HTML = `
<div class="dots-menu-wrapper">
  <button class="dots-menu-btn" id="dotsMenuBtn" aria-label="More options">
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="dot"></span>
  </button>
  <div class="dots-dropdown" id="dotsDropdown">
    <div class="dropdown-item lang-item" id="langTrigger">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
      <span data-i18n="language">Language</span>
      <svg class="lang-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
      <div class="lang-submenu" id="langSubmenu">
        <div class="lang-option" data-lang="en" id="langEn">
          <span class="lang-flag">🇺🇸</span>
          <span>English</span>
          <svg class="lang-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <div class="lang-option" data-lang="ar" id="langAr">
          <span class="lang-flag">🇸🇦</span>
          <span>العربية</span>
          <svg class="lang-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
      </div>
    </div>
    <div class="dropdown-divider"></div>
    <div class="dropdown-item theme-item" id="themeToggle">
      <svg class="theme-icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      <svg class="theme-icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:none"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
      <span class="theme-label" data-i18n="darkMode">Dark Mode</span>
      <div class="theme-toggle-switch" id="themeSwitch">
        <div class="toggle-knob"></div>
      </div>
    </div>
  </div>
</div>`;

/* ─────────────────────────────────────────
   CORE FUNCTIONS
───────────────────────────────────────── */
function applyLang(lang) {
  const t = TRANSLATIONS[lang];
  if (!t) return;

  localStorage.setItem('siteLang', lang);

  // translate all [data-i18n]
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // dir + lang
  const isAr = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

  // checkmarks
  const enEl = document.getElementById('langEn');
  const arEl = document.getElementById('langAr');
  if (enEl) enEl.classList.toggle('selected', lang === 'en');
  if (arEl) arEl.classList.toggle('selected', lang === 'ar');
}

function applyTheme(dark) {
  localStorage.setItem('siteTheme', dark ? 'dark' : 'light');
  document.body.classList.toggle('light-mode', !dark);
  const sw = document.getElementById('themeSwitch');
  if (sw) sw.classList.toggle('on', dark);
  const moon = document.querySelector('.theme-icon-moon');
  const sun  = document.querySelector('.theme-icon-sun');
  if (moon) moon.style.display = dark ? '' : 'none';
  if (sun)  sun.style.display  = dark ? 'none' : '';
}

/* ─────────────────────────────────────────
   INJECT DOTS MENU + WIRE EVENTS
───────────────────────────────────────── */
function initDotsMenu() {
  // Find the Get Started button's parent <a> in the header and insert after it
  const getStartedBtn = document.querySelector('.header .btn-primary');
  if (!getStartedBtn) return;
  const anchor = getStartedBtn.closest('a') || getStartedBtn;

  // Inject menu HTML after the anchor
  anchor.insertAdjacentHTML('afterend', DOTS_MENU_HTML);

  const dotsBtn  = document.getElementById('dotsMenuBtn');
  const dropdown = document.getElementById('dotsDropdown');
  const langEn   = document.getElementById('langEn');
  const langAr   = document.getElementById('langAr');
  const themeToggle = document.getElementById('themeToggle');

  // Toggle dropdown
  dotsBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = dropdown.classList.toggle('open');
    dotsBtn.classList.toggle('active', open);
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!dotsBtn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
      dotsBtn.classList.remove('active');
    }
  });

  // Language
  langEn.addEventListener('click', e => {
    e.stopPropagation();
    applyLang('en');
    dropdown.classList.remove('open');
    dotsBtn.classList.remove('active');
  });
  langAr.addEventListener('click', e => {
    e.stopPropagation();
    applyLang('ar');
    dropdown.classList.remove('open');
    dotsBtn.classList.remove('active');
  });

  // Theme
  themeToggle.addEventListener('click', e => {
    e.stopPropagation();
    const isDark = localStorage.getItem('siteTheme') !== 'light';
    applyTheme(!isDark);
  });
}

/* ─────────────────────────────────────────
   INIT ON DOM READY
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initDotsMenu();

  const lang = localStorage.getItem('siteLang') || 'en';
  const dark = localStorage.getItem('siteTheme') !== 'light';

  applyLang(lang);
  applyTheme(dark);
});
