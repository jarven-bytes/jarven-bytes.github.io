const validPages = new Set(['home', 'about', 'experience', 'education', 'certifications', 'contact']);
const pageFromHash = () => validPages.has(location.hash.slice(1)) ? location.hash.slice(1) : 'home';

function showPage(pageId, shouldUpdateHistory = true) {
  const id = validPages.has(pageId) ? pageId : 'home';
  document.querySelectorAll('.page').forEach((page) => page.classList.toggle('active', page.id === id));
  if (shouldUpdateHistory) history.pushState(null, '', id === 'home' ? location.pathname : `#${id}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id !== 'home') {
    const heading = document.querySelector(`#${id} h2`);
    requestAnimationFrame(() => heading?.focus({ preventScroll: true }));
  }
}

document.querySelectorAll('[data-page]').forEach((control) => {
  control.addEventListener('click', () => showPage(control.dataset.page));
});

window.addEventListener('hashchange', () => showPage(pageFromHash(), false));
window.addEventListener('popstate', () => showPage(pageFromHash(), false));

const routeArea = document.querySelector('.route-area');
const cursorField = document.querySelector('.cursor-field');
routeArea?.addEventListener('pointermove', (event) => {
  if (!cursorField) return;
  const bounds = cursorField.getBoundingClientRect();
  cursorField.style.setProperty('--field-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
  cursorField.style.setProperty('--field-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
});

showPage(pageFromHash(), false);
