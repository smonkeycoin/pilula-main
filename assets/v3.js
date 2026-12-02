// Progressive enhancement: all navigation and contact links work without JavaScript.
const menu = document.querySelector('[data-menu]');
const toggle = document.querySelector('[data-menu-toggle]');

function closeMenu() {
  if (!menu || !toggle) return;
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
}

if (menu && toggle) {
  toggle.hidden = false;
  menu.classList.add('is-enhanced');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('is-open', open);
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.v3-header')) closeMenu();
  });
  window.matchMedia('(min-width: 800px)').addEventListener('change', closeMenu);
}

// Keep existing links to the original Med Planner sections useful.
function preserveLegacySection() {
  if (location.pathname === '/' || location.pathname === '/index.html') {
    if (['#work', '#services'].includes(location.hash)) {
      location.replace(`/med-planner/${location.hash}`);
    }
  }
}
preserveLegacySection();
window.addEventListener('hashchange', preserveLegacySection);
