/* Routing and history. Every jump becomes a history entry; an anchor addresses a passage. */
(() => {
  const scrollMemo = new Map();
  let appliedHash = null;

  const routeFor = (slide, anchor) => `#slide-${slide}${anchor ? '~' + anchor : ''}`;
  const normalize = (hash) => hash || routeFor(0);
  const trail = [normalize(location.hash)];
  let at = 0;

  function syncHistoryButtons() {
    document.querySelectorAll('[data-history]').forEach((button) => {
      button.disabled = button.dataset.history === 'back' ? at === 0 : at >= trail.length - 1;
    });
  }

  function noteHistory(hash) {
    const next = normalize(hash);
    if (next === trail[at]) return;
    if (at > 0 && trail[at - 1] === next) at -= 1;
    else if (at < trail.length - 1 && trail[at + 1] === next) at += 1;
    else {
      trail.splice(at + 1);
      trail.push(next);
      at = trail.length - 1;
    }
    syncHistoryButtons();
  }

  /* The deck card owns the centre scroll above 1120px; below that the page scrolls. */
  function getScroller() {
    const card = document.querySelector('.deck-card');
    if (card && !window.matchMedia('(max-width: 1120px)').matches) return card;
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
      /* The slide number in rb-N-M must be the slide we landed on; a stale
         or hand-edited link must not open another slide's roadblock. */
      if (Number(match[1]) !== window.Deck.current()) return;
      window.Deck.selectPanel('roadblocks');
      window.Deck.openRoadblock(Number(match[2]));
      flashTarget(document.querySelector('#roadblockDetail .detail-box'), smooth);
      return;
    }
    const target = document.getElementById(anchor);
    const panel = target && target.closest('.chooser-panel');
    if (panel && panel.hidden) {
      const tab = document.getElementById(panel.getAttribute('aria-labelledby'));
      if (tab) tab.click();
    }
    flashTarget(target, smooth);
  }

  function applyRoute(hash, smooth) {
    noteHistory(hash);
    const { slide, anchor } = parseHash(hash);
    if (appliedHash !== null && appliedHash !== hash) {
      /* Deck.go has not run yet, so this is still the outgoing slide's
         layout: the memo records where the reader actually was. */
      scrollMemo.set(appliedHash, getScrollTop());
    }
    appliedHash = hash;
    window.Deck.go(slide);
    if (anchor) { applyAnchor(anchor, smooth); return; }
    const remembered = scrollMemo.get(hash);
    setScrollTop(remembered === undefined ? 0 : remembered, 'auto');
  }

  function goTo(slide, anchor) {
    const hash = routeFor(slide, anchor);
    if (location.hash === hash) { applyRoute(hash); return; }
    location.hash = hash;
  }

  window.addEventListener('hashchange', () => applyRoute(location.hash, true));
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  syncHistoryButtons();

  /* goTo and boot are the public surface; routeFor/parseHash/applyRoute stay
     module-private. */
  window.Route = { goTo, boot: () => applyRoute(location.hash, false) };
})();
