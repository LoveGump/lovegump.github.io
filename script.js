const root = document.documentElement;
const header = document.querySelector('.site-header');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeMeta() {
  if (!themeMeta) return;
  const isDark = root.dataset.theme === 'dark';
  themeMeta.setAttribute('content', isDark ? '#111215' : '#f7f5f0');
}

// Theme
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');
} catch (_) {
  // Some browsers restrict localStorage for pages opened directly with file://.
}
const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const isLocalFile = window.location.protocol === 'file:';
if (!isLocalFile && (savedTheme === 'dark' || (!savedTheme && preferredDark))) {
  root.dataset.theme = 'dark';
}
syncThemeMeta();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = root.dataset.theme === 'dark';
    if (isDark) delete root.dataset.theme;
    else root.dataset.theme = 'dark';
    syncThemeMeta();
    try {
      localStorage.setItem('theme', isDark ? 'light' : 'dark');
    } catch (_) {
      // Theme switching still works for this page even if it cannot be persisted.
    }
  });
}

// Mobile menu
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '打开菜单' : '关闭菜单');
    navLinks.classList.toggle('open', !isOpen);
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', '打开菜单');
      navLinks.classList.remove('open');
    });
  });
}

// Header shadow on scroll
if (header && !header.classList.contains('is-pinned')) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Scroll-spy for single-page section links on index.html
const sectionAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const observedSections = sectionAnchors
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (observedSections.length > 0 && 'IntersectionObserver' in window) {
  const setActiveNav = (id) => {
    sectionAnchors.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
  );
  observedSections.forEach((sec) => navObserver.observe(sec));
}

// Reveal on scroll (generous rootMargin prevents visible headings with hidden cards below)
if ('IntersectionObserver' in window) {
  root.classList.add('reveal-ready');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '80px 0px 80px 0px', threshold: 0 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
