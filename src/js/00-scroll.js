/* The native scrollbar is hidden in CSS, so the thumb is drawn here instead;
   pointer events pass through, except on the thumb itself. */
(() => {
  const IDLE_MS = 1000;
  const THUMB_INSET = 8;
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

    let idleTimer = 0;

    function draw() {
      const visibleHeight = scroller.clientHeight;
      const contentHeight = scroller.scrollHeight;
      if (contentHeight <= visibleHeight + 1) {
        rail.style.display = 'none';
        rail.classList.remove('is-active');
        return;
      }
      rail.style.display = '';
      const top = scroller.scrollTop;
      const usable = Math.max(0, visibleHeight - THUMB_INSET * 2);
      const thumbHeight = Math.min(usable, Math.max(MIN_THUMB, usable * visibleHeight / contentHeight));
      const travel = Math.max(1, contentHeight - visibleHeight);
      const thumbTop = THUMB_INSET + (usable - thumbHeight) * (top / travel);
      rail.style.transform = `translateY(${top}px)`;
      thumb.style.height = `${Math.round(thumbHeight)}px`;
      thumb.style.transform = `translateY(${Math.round(thumbTop)}px)`;
    }

    function wake() {
      draw();
      rail.classList.add('is-active');
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => rail.classList.remove('is-active'), IDLE_MS);
    }

    scroller.addEventListener('scroll', wake, { passive: true });

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(scroller);
    const watchChildren = () => {
      for (const child of scroller.children) {
        if (child !== rail) resizeObserver.observe(child);
      }
    };
    watchChildren();

    /* Every class toggle inside the deck reaches this observer; coalescing
       into one frame keeps it to one layout read per paint. */
    let frame = 0;
    const scheduleDraw = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; draw(); });
    };
    const mutationObserver = new MutationObserver((records) => {
      /* A pane whose children are replaced wholesale (the rail nav) drops the
         thumb with them, so put it back before drawing. */
      if (!scroller.contains(rail)) scroller.prepend(rail);
      if (records.every((record) => record.target === rail)) return;
      watchChildren();
      scheduleDraw();
    });
    mutationObserver.observe(scroller, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });

    window.addEventListener('resize', draw);

    panes.set(scroller, { draw });
    draw();
  }

  const ready = () => {
    document.querySelectorAll('[data-scroller]').forEach((scroller) => {
      if (!panes.has(scroller)) create(scroller);
    });
  };

  ready();
  window.addEventListener('load', ready);
  window.Scroll = { refresh: () => panes.forEach((pane) => pane.draw()) };
})();
