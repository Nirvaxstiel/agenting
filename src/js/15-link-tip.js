/* A preview of the target slide for keyword links: one fixed tooltip reused
   for every .kw.ref, shown on hover or keyboard focus. Touch pointers have no
   hover, so the module binds nothing when (hover: none) matches. */
(() => {
  if (window.matchMedia('(hover: none)').matches) return;

  const TIP_ID = 'linkTip';
  const GAP = 8;
  const VIEWPORT_MARGIN = 12;

  const tip = document.createElement('div');
  tip.id = TIP_ID;
  tip.className = 'link-tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  const tag = document.createElement('span');
  tag.className = 'link-tip-tag';
  const title = document.createElement('p');
  title.className = 'link-tip-title';
  const subtitle = document.createElement('p');
  subtitle.className = 'link-tip-sub';
  tip.append(tag, title, subtitle);
  document.body.append(tip);

  let activeLink = null;

  function targetSlide(link) {
    const number = Number(link.dataset.go);
    return document.querySelector(`.slide[data-slide="${number}"]`);
  }

  function hide() {
    if (activeLink) activeLink.removeAttribute('aria-describedby');
    activeLink = null;
    tip.hidden = true;
  }

  function place(link) {
    const linkRect = link.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    /* The tip is fixed to the viewport, so the reading column is the floor for
       its left edge; otherwise it hangs over the navigation rail. */
    const column = link.closest('.slide, .deck-card');
    const columnLeft = column ? column.getBoundingClientRect().left : 0;
    const rightEdge = window.innerWidth - tipRect.width - VIEWPORT_MARGIN;
    const leftEdge = Math.min(Math.max(VIEWPORT_MARGIN, columnLeft + GAP), rightEdge);
    let left = linkRect.left + linkRect.width / 2 - tipRect.width / 2;
    left = Math.max(leftEdge, Math.min(left, rightEdge));
    /* Above the link when it fits, so the lines the reader is still reading
       below the link stay visible. */
    let top = linkRect.top - tipRect.height - GAP;
    if (top < VIEWPORT_MARGIN) top = linkRect.bottom + GAP;
    top = Math.max(VIEWPORT_MARGIN, Math.min(top, window.innerHeight - tipRect.height - VIEWPORT_MARGIN));
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  function show(link) {
    if (!link) return;
    const slide = targetSlide(link);
    if (!slide) return;
    if (link !== activeLink) {
      if (activeLink) activeLink.removeAttribute('aria-describedby');
      activeLink = link;
      tag.textContent = `SLIDE ${String(link.dataset.go).padStart(2, '0')}`;
      title.textContent = slide.dataset.title || '';
      subtitle.textContent = slide.dataset.tip || slide.dataset.subtitle || '';
      subtitle.hidden = !subtitle.textContent;
      link.setAttribute('aria-describedby', TIP_ID);
    }
    tip.hidden = false;
    place(link);
  }

  const linkFrom = (event) => (event.target instanceof Element ? event.target.closest('.kw.ref') : null);

  document.addEventListener('mouseover', (event) => {
    const link = linkFrom(event);
    if (link) show(link);
  });
  document.addEventListener('mouseout', (event) => {
    const link = linkFrom(event);
    if (!link || link !== activeLink) return;
    const next = event.relatedTarget;
    if (next instanceof Node && link.contains(next)) return;
    hide();
  });
  document.addEventListener('focusin', (event) => {
    const link = linkFrom(event);
    if (link) show(link);
  });
  document.addEventListener('focusout', (event) => {
    const link = linkFrom(event);
    if (link && link === activeLink) hide();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeLink) hide();
  });
  window.addEventListener('scroll', hide, true);
  window.addEventListener('hashchange', hide);
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('[data-go]')) hide();
  }, true);
})();
