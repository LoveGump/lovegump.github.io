const root = document.documentElement;
const header = document.querySelector('.site-header');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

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
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = root.dataset.theme === 'dark';
    if (isDark) delete root.dataset.theme;
    else root.dataset.theme = 'dark';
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
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 18);
  }, { passive: true });
}

// Reveal on scroll
if ('IntersectionObserver' in window) {
  root.classList.add('reveal-ready');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
