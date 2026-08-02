import '../styles/site.css';

export function initSite() {
  document.querySelector('main')?.classList.add('page-enter');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite, { once: true });
} else {
  initSite();
}
