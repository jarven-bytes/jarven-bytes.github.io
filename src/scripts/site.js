import { renderIcons } from './icons.js';
import '../styles/site.css';

export function initSite() {
  document.querySelector('main')?.classList.add('page-enter');
  renderIcons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite, { once: true });
} else {
  initSite();
}
