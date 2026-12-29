(() => {
  const shelf = document.getElementById('bookshelf-toggle');
  const surface = document.querySelector('.desk-surface');
  const grid = document.getElementById('folder-grid');
  if (!shelf || !surface || !grid) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)');
  const foldables = [...grid.querySelectorAll('.folder-item')];
  let tiltTimer = 0;

  const setOpen = (open, feedback = true) => {
    surface.classList.toggle('is-shelf-open', open);
    shelf.setAttribute('aria-expanded', String(open));
    shelf.setAttribute('aria-label', mobile.matches ? '案例书架' : (open ? '将案例文件夹收回书架' : '点击书架展开全部案例文件夹'));
    foldables.forEach(item => {
      item.inert = !open;
      item.setAttribute('aria-hidden', String(!open));
    });

    if (!feedback) return;
    shelf.classList.remove('is-tilting');
    void shelf.offsetWidth;
    shelf.classList.add('is-tilting');
    window.clearTimeout(tiltTimer);
    tiltTimer = window.setTimeout(() => shelf.classList.remove('is-tilting'), reduceMotion.matches ? 0 : 220);
  };

  // Mobile always keeps the cases visible; desktop starts folded until the shelf is clicked.
  const syncLayout = () => {
    setOpen(mobile.matches, false);
    shelf.classList.remove('is-tilting');
  };

  syncLayout();

  shelf.addEventListener('click', () => {
    if (mobile.matches) {
      setOpen(true);
      return;
    }
    setOpen(!surface.classList.contains('is-shelf-open'));
  });

  surface.addEventListener('click', event => {
    if (mobile.matches) return;
    if (event.target === surface && surface.classList.contains('is-shelf-open')) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (mobile.matches) return;
    if (event.key === 'Escape' && surface.classList.contains('is-shelf-open') && !document.querySelector('dialog[open]')) {
      setOpen(false);
    }
  });

  if (mobile.addEventListener) mobile.addEventListener('change', syncLayout);
  else mobile.addListener(syncLayout);
})();
