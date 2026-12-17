/* Routing and history. Every jump becomes a history entry; an anchor addresses a passage. */
(() => {
  const scrollMemo = new Map();
  let appliedHash = null;

  const routeFor = (slide, anchor) => `#slide-${slide}${anchor ? '~' + anchor : ''}`;

  /* The centre column owns its scroll above 1120px; below that the page scrolls. */
  function getScroller() {
    const column = document.querySelector('.deck-column');
    if (column && !window.matchMedia('(max-width: 1120px)').matches) return column;
    return null;
  }

  function getScrollTop() {
    const scroller = getScroller();
    return scroller ? scroller.scrollTop : window.scrollY;
  }

  function setScrollTop(top, behavior) {
    const scroller = getScroller();
    if (scroller) scroller.scrollTo({ top, behavior });
    else window.scrollTo({ top, behavior });
  }

  function parseHash(hash) {
    const match = /^#slide-(\d+)(?:~(.+))?$/.exec(hash || '');
    if (!match) return { slide: 0, anchor: null };
    return { slide: Number(match[1]), anchor: match[2] ? decodeURIComponent(match[2]) : null };
  }

  function flashTarget(el, smooth) {
    if (!el) return;
    const scroller = getScroller();
    const styled = scroller || document.documentElement;
    if (smooth === false) {
      const previous = styled.style.scrollBehavior;
      styled.style.scrollBehavior = 'auto';
      el.scrollIntoView({ block: 'center' });
      styled.style.scrollBehavior = previous;
    } else {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    el.classList.remove('search-hit');
    void el.offsetWidth;
    el.classList.add('search-hit');
    window.setTimeout(() => el.classList.remove('search-hit'), 2900);
  }

  function applyAnchor(anchor, smooth) {
    if (!anchor) return;
    if (anchor.startsWith('rb-')) {
      const match = /^rb-(\d+)-(\d+)$/.exec(anchor);
      if (!match) return;
      window.Deck.selectPanel('roadblocks');
      const card = document.querySelectorAll('#roadblockList .roadblock-card')[Number(match[2])];
      if (card) card.click();
      flashTarget(document.querySelector('#roadblockDetail .detail-box'), smooth);
      return;
    }
    flashTarget(document.getElementById(anchor), smooth);
  }

  function applyRoute(hash, smooth) {
    const { slide, anchor } = parseHash(hash);
    if (appliedHash !== null && appliedHash !== hash) {
      /* Prefer the position captured before the deck swapped content. */
      const hint = window.__deckMemoHint;
      const top = hint && hint.hash === appliedHash ? hint.top : getScrollTop();
      scrollMemo.set(appliedHash, top);
      window.__deckMemoHint = null;
    }
    appliedHash = hash;
    window.Deck.go(slide, false);
    if (anchor) { applyAnchor(anchor, smooth); return; }
    const remembered = scrollMemo.get(hash);
    setScrollTop(remembered === undefined ? 0 : remembered, 'auto');
  }

  function goTo(slide, anchor) {
    const hash = routeFor(slide, anchor);
    if (location.hash === hash) { applyRoute(hash); return; }
    location.hash = hash;
  }

  window.__deckRoute = (state) => {
    const hash = routeFor(state.slide, null);
    if (location.hash === hash) return;
    location.hash = hash;
  };

  window.addEventListener('hashchange', () => applyRoute(location.hash, true));
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  window.Route = { goTo, applyRoute, routeFor, parseHash, boot: () => applyRoute(location.hash, false) };
})();
