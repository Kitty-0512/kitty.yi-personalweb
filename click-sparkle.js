(() => {
  const COLORS = ['#8ecbff', '#c3a6ff', '#ffb3d6', '#a5e8c2']; // pastel blue, purple, pink, mint green
  const STAR = '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26';
  const MAX_ALIVE = 96;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (min, max) => min + Math.random() * (max - min);

  // Popover puts the layer in the top layer so stars also appear above open dialogs.
  const usePopover = typeof HTMLElement.prototype.showPopover === 'function';
  const makeLayer = () => {
    const el = document.createElement('div');
    el.className = 'click-sparkle-layer';
    el.setAttribute('aria-hidden', 'true');
    if (usePopover) el.setAttribute('popover', 'manual');
    document.body.appendChild(el);
    return el;
  };
  let layer = makeLayer();
  let alive = 0;

  const showLayer = () => {
    if (!usePopover) return;
    try {
      if (!layer.matches(':popover-open')) layer.showPopover();
    } catch (error) {
      /* ignore: fall back to the plain fixed layer */
    }
  };

  // A dialog opening jumps into the top layer above the sparkle layer. Rather than
  // hiding the layer (which cancels the running star animations), swap in a fresh
  // popover on top and carry the stars over.
  const raiseAboveDialog = () => {
    if (!usePopover) return;
    try {
      const next = makeLayer();
      next.showPopover();
      while (layer.firstElementChild) next.appendChild(layer.firstElementChild);
      if (layer.matches(':popover-open')) layer.hidePopover();
      layer.remove();
      layer = next;
    } catch (error) {
      /* ignore: keep the current layer */
    }
  };

  const burst = (x, y) => {
    if (alive >= MAX_ALIVE) return;
    showLayer();
    const count = 5 + Math.floor(Math.random() * 4); // 5–8 stars
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement('span');
      star.className = 'click-sparkle';
      const angle = Math.random() * Math.PI * 2;
      const distance = rand(30, 86);
      const size = rand(15, 32);
      const dur = Math.round(rand(600, 900));
      const delay = Math.round(rand(0, 50));
      star.style.setProperty('--x', `${x.toFixed(1)}px`);
      star.style.setProperty('--y', `${y.toFixed(1)}px`);
      star.style.setProperty('--size', `${size.toFixed(1)}px`);
      star.style.setProperty('--tx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
      star.style.setProperty('--ty', `${(Math.sin(angle) * distance * 0.85).toFixed(1)}px`);
      star.style.setProperty('--lift', `${rand(8, 38).toFixed(1)}px`);
      star.style.setProperty('--rot', `${Math.round(rand(-300, 300))}deg`);
      star.style.setProperty('--dur', `${dur}ms`);
      star.style.setProperty('--delay', `${delay}ms`);
      star.style.setProperty('--star-fill', COLORS[Math.floor(Math.random() * COLORS.length)]);
      star.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="${STAR}"></polygon></svg>`;

      alive += 1;
      let dead = false;
      const destroy = () => {
        if (dead) return;
        dead = true;
        alive -= 1;
        star.remove();
      };
      star.addEventListener('animationend', destroy, { once: true });
      window.setTimeout(destroy, dur + delay + 650); // safety net (allows for a layer swap)
      layer.appendChild(star);
    }
  };

  document.addEventListener('pointerdown', event => {
    if (event.button !== undefined && event.button !== 0) return;
    if (reduce.matches) return;
    burst(event.clientX, event.clientY);
  }, true);

  document.addEventListener('toggle', event => {
    const target = event.target;
    if (target instanceof HTMLDialogElement && target.open) raiseAboveDialog();
  }, true);
})();
