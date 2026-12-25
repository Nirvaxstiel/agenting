/* Every jump becomes a history entry; an anchor addresses a passage. */
(() => {
  const scrollMemo = new Map();
  let appliedHash = null;

  const routeFor = (slide, anchor) => `#slide-${slide}${anchor ? '~' + anchor : ''}`;
  /* The making-of module owns its route shape; routing only asks whether the
     hash is its own before handing the dialog the hash intact. */
  const isMakingHash = (hash) => !!(window.MakingOf && window.MakingOf.ownsHash(hash));
  /* The document is the only scroll container at every width: the deck card
     takes its natural height, so a slide change resets the window scroll. */
  const getScrollTop = () => window.scrollY;

  function setScrollTop(top, behavior) {
    window.scrollTo({ top, behavior });
  }

  function parseHash(hash) {
    const match = /^#slide-(\d+)(?:~(.+))?$/.exec(hash || '');
    if (!match) return { slide: 0, anchor: null };
    return { slide: Number(match[1]), anchor: match[2] ? safeDecode(match[2]) : null };
  }

  /* A hand-edited or truncated hash can hold a broken escape sequence; the
     URIError would abort the route and leave every slide hidden. */
  function safeDecode(value) {
    try { return decodeURIComponent(value); } catch (error) { return value; }
  }

  function flashTarget(element, smooth) {
    if (!element) return;
    const styled = document.documentElement;
    if (smooth === false) {
      const previous = styled.style.scrollBehavior;
      styled.style.scrollBehavior = 'auto';
      element.scrollIntoView({ block: 'center' });
      styled.style.scrollBehavior = previous;
    } else {
      /* 09-motion.css can only turn off CSS scroll-behavior; a JS jump asks
         for its own animation and must check the reader's preference. */
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    element.classList.remove('search-hit');
    void element.offsetWidth;
    element.classList.add('search-hit');
    window.setTimeout(() => element.classList.remove('search-hit'), 2900);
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
    if (isMakingHash(hash)) {
      /* Keep the outgoing slide's scroll memo, leave the deck where it is, and
         hand the hash to the making-of dialog (its module loads before boot). */
      if (appliedHash !== null && appliedHash !== hash && !isMakingHash(appliedHash)) {
        scrollMemo.set(appliedHash, getScrollTop());
      }
      appliedHash = hash;
      if (window.Deck && !document.querySelector('.slide.active')) window.Deck.go(0);
      window.MakingOf.show(hash);
      return;
    }
    if (window.MakingOf) window.MakingOf.hide();
    const { slide, anchor } = parseHash(hash);
    if (appliedHash !== null && appliedHash !== hash && !isMakingHash(appliedHash)) {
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

  window.Route = { goTo, boot: () => applyRoute(location.hash, false) };
})();
