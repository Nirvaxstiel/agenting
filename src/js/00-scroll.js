/* Overlay scrollbars for [data-scroller] panes. The native bar is hidden in CSS,
   so the scroller reserves no width; one slim thumb is drawn inside the element
   from scrollTop, scrollHeight and clientHeight. It appears on scroll, fades
   after a second idle, and stays absent when the content fits. Pointer events
   pass through, except on the visible thumb itself. */
(() => {
  const IDLE = 1000;
  const PAD = 8;
  const MIN_THUMB = 28;
  const panes = new Map();

  function create(scroller) {
    const rail = document.createElement('div');
    rail.className = 'scroll-rail';
    rail.setAttribute('aria-hidden', 'true');
    const thumb = document.createElement('div');
    thumb.className = 'scroll-thumb';
    rail.append(thumb);
    scroller.prepend(rail);

    let idle = 0;

    function draw() {
      const view = scroller.clientHeight;
      const content = scroller.scrollHeight;
      if (content <= view + 1) {
        rail.style.display = 'none';
        rail.classList.remove('is-active');
        return;
      }
      rail.style.display = '';
      const top = scroller.scrollTop;
      const usable = Math.max(0, view - PAD * 2);
      const thumbHeight = Math.min(usable, Math.max(MIN_THUMB, usable * view / content));
      const travel = Math.max(1, content - view);
      const thumbTop = PAD + (usable - thumbHeight) * (top / travel);
      rail.style.transform = `translateY(${top}px)`;
      thumb.style.height = `${Math.round(thumbHeight)}px`;
      thumb.style.transform = `translateY(${Math.round(thumbTop)}px)`;
    }

    function wake() {
      draw();
      rail.classList.add('is-active');
      window.clearTimeout(idle);
      idle = window.setTimeout(() => rail.classList.remove('is-active'), IDLE);
    }

    scroller.addEventListener('scroll', wake, { passive: true });

    const resize = new ResizeObserver(draw);
    resize.observe(scroller);
    const watchChildren = () => {
      for (const child of scroller.children) {
        if (child !== rail) resize.observe(child);
      }
    };
    watchChildren();

    const mutate = new MutationObserver((records) => {
      /* A pane whose children are replaced wholesale (the rail nav) drops the
         thumb with them, so put it back before drawing. */
      if (!scroller.contains(rail)) scroller.prepend(rail);
      if (records.every((record) => record.target === rail)) return;
      watchChildren();
      draw();
    });
    mutate.observe(scroller, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });

    window.addEventListener('resize', draw);

    panes.set(scroller, { draw });
    draw();
  }

  const ready = () => {
    document.querySelectorAll('[data-scroller]').forEach((el) => {
      if (!panes.has(el)) create(el);
    });
  };

  ready();
  window.addEventListener('load', ready);
  window.Scroll = { refresh: () => panes.forEach((pane) => pane.draw()) };
})();
