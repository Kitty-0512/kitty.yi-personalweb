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
    shelf.setAttribute('aria-label', open ? '将案例文件夹收回书架' : '点击书架展开全部案例文件夹');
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

  // Mobile starts open so cases show right away; desktop starts folded until the shelf is clicked.
  const syncLayout = () => {
    setOpen(mobile.matches, false);
    shelf.classList.remove('is-tilting');
  };

  syncLayout();

  shelf.addEventListener('click', () => {
    setOpen(!surface.classList.contains('is-shelf-open'));
  });

  surface.addEventListener('click', event => {
    if (event.target === surface && surface.classList.contains('is-shelf-open')) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && surface.classList.contains('is-shelf-open') && !document.querySelector('dialog[open]')) {
      setOpen(false);
    }
  });

  if (mobile.addEventListener) mobile.addEventListener('change', syncLayout);
  else mobile.addListener(syncLayout);
})();

(() => {
  const bin = document.querySelector('.desk-trash');
  if (!bin) return;
  let scattered = false;
  let timer = 0;
  const settle = () => {
    bin.classList.remove('is-toppling');
    window.clearTimeout(timer);
  };
  bin.addEventListener('animationend', event => {
    if (event.target === bin.querySelector('.trash-img') && event.animationName === 'trash-topple') settle();
  });
  bin.addEventListener('click', () => {
    scattered = !scattered;
    bin.classList.toggle('is-scattered', scattered);
    bin.classList.toggle('is-returning', !scattered);
    bin.setAttribute('aria-pressed', String(scattered));
    bin.setAttribute('aria-label', scattered ? '点击垃圾桶，扶起来并收回纸团' : '点击垃圾桶，侧躺倒出三团纸');
    if (scattered) {
      bin.classList.remove('is-toppling');
      void bin.offsetWidth;
      bin.classList.add('is-toppling');
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 860);
    } else {
      settle();
    }
  });
})();

(() => {
  const sofa = document.querySelector('.desk-sofa');
  if (!sofa) return;
  let toppled = false;
  let timer = 0;
  const settle = () => {
    sofa.classList.remove('is-falling');
    window.clearTimeout(timer);
  };
  sofa.addEventListener('animationend', event => {
    if (event.target === sofa.querySelector('img') && event.animationName === 'sofa-fall') settle();
  });
  sofa.addEventListener('click', () => {
    toppled = !toppled;
    sofa.classList.toggle('is-toppled', toppled);
    sofa.setAttribute('aria-pressed', String(toppled));
    sofa.setAttribute('aria-label', toppled ? '点击把沙发扶起来' : '点击让沙发向靠背方向摔倒');
    if (toppled) {
      sofa.classList.remove('is-falling');
      void sofa.offsetWidth;
      sofa.classList.add('is-falling');
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 800);
    } else {
      settle();
    }
  });
})();
