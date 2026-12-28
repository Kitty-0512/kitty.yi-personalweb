(() => {
  const shelf = document.getElementById('bookshelf-toggle');
  const collapse = document.getElementById('bookshelf-collapse');
  const surface = document.querySelector('.desk-surface');
  const grid = document.getElementById('folder-grid');
  if (!shelf || !surface || !grid) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let tiltTimer = 0;

  const setOpen = open => {
    surface.classList.toggle('is-shelf-open', open);
    shelf.setAttribute('aria-expanded', String(open));
    shelf.setAttribute('aria-label', open ? '将案例文件夹收回书架' : '打开书架，展开案例文件夹');
    grid.inert = !open;
    grid.querySelectorAll('.folder-item').forEach(item => item.setAttribute('aria-hidden', String(!open)));

    shelf.classList.remove('is-tilting');
    void shelf.offsetWidth;
    shelf.classList.add('is-tilting');
    window.clearTimeout(tiltTimer);
    tiltTimer = window.setTimeout(() => shelf.classList.remove('is-tilting'), reduceMotion.matches ? 0 : 260);
  };

  setOpen(false);
  // Keep the initial state clean: no tilt feedback on page load.
  shelf.classList.remove('is-tilting');

  shelf.addEventListener('click', () => setOpen(!surface.classList.contains('is-shelf-open')));
  if (collapse) collapse.addEventListener('click', () => setOpen(false));

  surface.addEventListener('click', event => {
    if (event.target === surface && surface.classList.contains('is-shelf-open')) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && surface.classList.contains('is-shelf-open') && !document.querySelector('dialog[open]')) {
      setOpen(false);
    }
  });
})();
