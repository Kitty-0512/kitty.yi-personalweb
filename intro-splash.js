(() => {
  const root = document.getElementById('intro-splash');
  if (!root) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.remove();
    return;
  }

  const FADE_IN = 600;
  const HOLD = 260;
  const FADE_OUT = 500;
  const SKIP_OUT = 170;

  let ended = false;
  let timer = null;
  document.body.classList.add('intro-splash-playing');

  const finish = (skipped) => {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    document.body.classList.remove('intro-splash-playing');
    root.classList.add('is-leaving');
    if (skipped) root.style.transitionDuration = SKIP_OUT + 'ms';
    const wait = skipped ? SKIP_OUT : FADE_OUT;
    timer = setTimeout(() => root.remove(), wait + 40);
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (ended) return;
      root.classList.add('is-in');
      timer = setTimeout(() => finish(false), FADE_IN + HOLD);
    });
  });

  root.addEventListener('click', () => finish(true));
  window.addEventListener('keydown', () => finish(true));
})();
