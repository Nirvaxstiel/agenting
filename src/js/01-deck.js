/* Deck engine: slides, navigation rail, case bar, inspector panels.
   Navigation enters through the router (window.Route.goTo), and the deck
   defers keyboard input to the palette while it is open. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const total = slides.length;
  const lastSlide = total - 1;
  const data = () => window.DECK_SLIDES || {};
  const refsData = () => window.DECK_REFS || {};
  const trackOf = (n) => (slides[n] && slides[n].dataset.track) || 'atlas';
  const trackConfig = (id) => (window.DECK_TRACKS || {})[id] || {};
  /* Single home for track lookup; the palette delegates to this. */
  const trackLabel = (n) => trackConfig(trackOf(n)).label || trackOf(n);

  /* Ref markers carry slide keys. These maps turn a key into the slide
     number and its short nav label once, at boot. */
  const numberByKey = {};
  const navLabelBySlide = {};
  slides.forEach((slide, i) => { numberByKey[slide.dataset.key] = i; });
  (window.DECK_NAV || []).forEach((track) => {
    (track.groups || []).forEach((group) => {
      (group.items || []).forEach((item) => {
        const entry = { n: Number(item[0]), label: item[1] };
        navLabelBySlide[entry.n] = entry.label;
      });
    });
  });
  const slideKeyOf = (n) => (slides[n] && slides[n].dataset.key) || '';
  const labelOfSlide = (n) => navLabelBySlide[n] || ((slides[n] || {}).dataset || {}).title || '';
  const refsFor = (key) => refsData()[key] || [];

  const $ = (id) => document.getElementById(id);
  const el = {
    title: $('slideTitle'), subtitle: $('slideSubtitle'), kicker: $('slideKicker'), count: $('slideCount'),
    prev: $('prevBtn'), next: $('nextBtn'),
    caseTitle: $('caseTitle'), caseNote: $('caseNote'), caseStatus: $('caseStatus'), phaseTrack: $('phaseTrack'), phaseCurrent: $('phaseCurrent'),
    railGroups: $('railGroups'), mobileList: $('mobileNavList'), mobileNav: $('mobileNav'), mobileSummary: $('mobileNavSummary'),
    related: $('relatedList'), roadblocks: $('roadblockList'), roadblockDetail: $('roadblockDetail'), stateList: $('stateList'),
  };

  let current = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* Two-digit slide numbers: one helper for the nav, the counter, the
     inspector, the palette, the concept graph and the overview toast. */
  const pad = (n) => String(n).padStart(2, '0');

  const deckCard = document.querySelector('.deck-card');
  const shell = document.querySelector('.app-shell');
  const railPane = $('railGroups');
  const inspector = document.querySelector('.inspector');
  const slideHead = document.querySelector('.slide-head');
  const tablist = document.querySelector('.inspector-tabs');
  const inspectorTabs = [...document.querySelectorAll('.inspector-tab')];
  const mobileQuery = window.matchMedia('(max-width: 760px)');
  let currentPanel = 'related';
  let lastTrack = null;
  let focusAfterStep = false;
  let tabsWired = false;
  let dockObserver = null;

  function navItem(item, withDesc) {
    const [go, label, desc] = item;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-item row';
    b.dataset.go = String(go);
    const num = document.createElement('span');
    num.className = 'nav-num';
    num.textContent = pad(go);
    const wrap = document.createElement('span');
    wrap.className = 'nav-label';
    wrap.textContent = label;
    if (withDesc && desc) {
      const d = document.createElement('span');
      d.className = 'nav-desc';
      d.textContent = desc;
      wrap.append(d);
    }
    b.append(num, wrap);
    return b;
  }

  /* Render into both targets: the mobile list gets the same markup, not a clone. */
  function renderNav() {
    [el.railGroups, el.mobileList].forEach((target) => {
      target.replaceChildren();
      (window.DECK_NAV || []).forEach((track) => {
        const head = document.createElement('div');
        head.className = 'nav-head nav-track';
        const strong = document.createElement('strong');
        strong.textContent = track.label;
        const span = document.createElement('span');
        span.className = 'caption';
        span.textContent = track.note || '';
        head.append(strong, span);
        target.append(head);
        (track.groups || []).forEach((group) => {
          const details = document.createElement('details');
          details.className = 'nav-group';
          details.dataset.track = track.track;
          const summary = document.createElement('summary');
          summary.className = 'nav-group-label row';
          const glyph = document.createElement('span');
          glyph.className = 'folder-glyph';
          glyph.setAttribute('aria-hidden', 'true');
          glyph.textContent = '▾';
          summary.append(glyph, document.createTextNode(group.name));
          details.append(summary);
          group.items.forEach((item) => details.append(navItem(item, true)));
          target.append(details);
        });
      });
    });
  }

  function renderCaseBar(n) {
    const cfg = trackConfig(trackOf(n));
    const info = data()[n] || {};
    const status = (info.state && info.state[0] && info.state[0][1]) || '';
    el.caseTitle.textContent = cfg.caseTitle || 'Running example';
    el.caseNote.textContent = cfg.caseNote || '';
    el.caseStatus.textContent = status;
    el.phaseTrack.replaceChildren();
    const active = (cfg.phaseForSlide || {})[n];
    el.phaseCurrent.textContent = '';
    (cfg.phases || []).forEach((phase, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'phase-step row';
      b.dataset.go = String(phase.go);
      b.setAttribute('aria-label', phase.label);
      const line = document.createElement('span');
      line.className = 'phase-line';
      const label = document.createElement('span');
      label.textContent = phase.label;
      b.append(line, label);
      b.classList.toggle('active', active === i);
      b.classList.toggle('done', active !== undefined && active !== null && i < active);
      /* The case bar is not a live region; mark the current step so
         assistive tech can still report progress through the phases. */
      if (active === i) {
        b.setAttribute('aria-current', 'step');
        el.phaseCurrent.textContent = phase.label;
      } else {
        b.removeAttribute('aria-current');
      }
      el.phaseTrack.append(b);
    });
  }

  function emptyNote(text) {
    const p = document.createElement('p');
    p.className = 'panel-empty';
    p.textContent = text;
    return p;
  }

  /* One renderer for the three inspector lists: clear, empty note or items. */
  function renderList(container, items, emptyText, build) {
    container.replaceChildren();
    if (!items.length) { container.append(emptyNote(emptyText)); return; }
    items.forEach((item, i) => container.append(build(item, i)));
  }

  function renderRelated(n) {
    const refs = refsFor(slideKeyOf(n));
    renderList(el.related, refs, 'This slide names no other slide yet.', ([refKey, count]) => {
      const slide = numberByKey[refKey];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'panel-card box';
      const strong = document.createElement('strong');
      strong.textContent = labelOfSlide(slide) || refKey;
      const span = document.createElement('span');
      span.textContent = `Open slide ${pad(slide)}`;
      b.append(strong, span);
      if (count > 1) {
        const mentions = document.createElement('span');
        mentions.className = 'caption';
        mentions.textContent = `${count} mentions`;
        b.append(mentions);
      }
      b.addEventListener('click', () => window.Route.goTo(slide, null));
      return b;
    });
  }

  /* Rendered by index so the router can deep-link one roadblock open
     (#slide-N~rb-N-M) instead of synthesising a click on a card. */
  function openRoadblock(index) {
    const item = ((data()[current] || {}).roadblocks || [])[index];
    if (!item) return;
    const [title, cause, response] = item;
    el.roadblockDetail.replaceChildren();
    const box = document.createElement('div');
    box.className = 'detail-box';
    const h = document.createElement('h4');
    h.textContent = title;
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>Why it happens:</b> ' + escapeHtml(cause);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>Common response:</b> ' + escapeHtml(response);
    box.append(h, p1, p2);
    el.roadblockDetail.append(box);
  }

  function renderRoadblocks(n) {
    el.roadblockDetail.replaceChildren();
    renderList(el.roadblocks, (data()[n] || {}).roadblocks || [], 'No roadblocks recorded for this slide.', (item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'panel-card box roadblock-card';
      const strong = document.createElement('strong');
      strong.textContent = item[0];
      const span = document.createElement('span');
      span.textContent = 'Open to see cause and common response';
      b.append(strong, span);
      b.addEventListener('click', () => openRoadblock(i));
      return b;
    });
  }

  function renderState(n) {
    renderList(el.stateList, (data()[n] || {}).state || [], 'Nothing recorded yet for this slide.', ([label, value]) => {
      const item = document.createElement('div');
      item.className = 'state-item box box--soft';
      const span = document.createElement('span');
      span.textContent = label;
      const strong = document.createElement('strong');
      strong.textContent = value;
      item.append(span, strong);
      return item;
    });
  }

  function selectPanel(name) {
    const valid = inspectorTabs.some((tab) => tab.dataset.panel === name) ? name : 'related';
    currentPanel = valid;
    document.querySelectorAll('.panel-view').forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${valid}`));
    if (window.DeckTabs) {
      window.DeckTabs.sync(inspectorTabs, (tab) => tab.dataset.panel, valid);
      if (!tabsWired && tablist) {
        tabsWired = true;
        window.DeckTabs.wire(tablist, {
          valueOf: (tab) => tab.dataset.panel,
          getSelected: () => currentPanel,
          select: (value) => selectPanel(value),
        });
      }
    } else {
      inspectorTabs.forEach((tab) => {
        const on = tab.dataset.panel === valid;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
    }
  }

  /* Keep the active rail item and the mobile list item in view without
     scrolling the page itself. */
  function revealInPane(pane, item) {
    if (!pane || !item || !pane.clientHeight || !item.getClientRects().length) return;
    const paneRect = pane.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    if (itemRect.top < paneRect.top) pane.scrollTop -= (paneRect.top - itemRect.top) + 12;
    else if (itemRect.bottom > paneRect.bottom) pane.scrollTop += (itemRect.bottom - paneRect.bottom) + 12;
  }

  function revealActiveNav() {
    const railActive = el.railGroups && el.railGroups.querySelector('.nav-item[aria-current="step"]');
    revealInPane(railPane, railActive);
    if (el.mobileList && el.mobileList.clientHeight) {
      const mobileActive = el.mobileList.querySelector('.nav-item[aria-current="step"]');
      if (mobileActive) {
        const listRect = el.mobileList.getBoundingClientRect();
        const itemRect = mobileActive.getBoundingClientRect();
        const target = el.mobileList.scrollTop + (itemRect.top - listRect.top) - el.mobileList.clientHeight / 3;
        el.mobileList.scrollTop = Math.max(0, target);
      }
    }
  }

  function setGroupOpen(activeTrack) {
    document.querySelectorAll('.nav-group').forEach((group) => { group.open = group.dataset.track === activeTrack; });
  }

  /* Below 760px the inspector sits directly after the slide head so the
     reader meets Related, Roadblocks and State before the long body. */
  function dockInspector() {
    if (!inspector) return;
    if (mobileQuery.matches) {
      if (slideHead && slideHead.nextElementSibling !== inspector) slideHead.after(inspector);
    } else if (inspector.parentElement !== shell) {
      shell.append(inspector);
    }
  }

  /* Render one slide. The router owns navigation, history and scrolling:
     every jump enters through Route.goTo, so this runs exactly once per
     change and the memo is always captured before the DOM swap. */
  function go(n) {
    const next = Math.max(0, Math.min(lastSlide, Number(n)));
    current = next;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    const slide = slides[current];
    el.title.textContent = slide.dataset.title;
    el.subtitle.textContent = slide.dataset.subtitle;
    /* The kicker is "TRACK · GROUP": the group is a section label, not a
       keyword, so it sits on its own plate (see .kicker-group). */
    el.kicker.textContent = '';
    String(slide.dataset.kicker || '').split(' · ').forEach((part, i) => {
      if (i) el.kicker.append(document.createTextNode(' · '));
      const span = document.createElement('span');
      span.className = i ? 'kicker-group' : 'kicker-track';
      span.textContent = part;
      el.kicker.append(span);
    });
    el.count.textContent = `Slide ${pad(current)} · ${total} slides`;
    el.prev.disabled = current === 0;
    el.next.disabled = current === lastSlide;
    el.next.textContent = current === lastSlide ? 'You are at the end' : 'Next →';
    document.querySelectorAll('[data-step]').forEach((button) => {
      const delta = Number(button.dataset.step);
      if (delta < 0) button.disabled = current === 0;
      else {
        button.disabled = current === lastSlide;
        button.textContent = current === lastSlide ? 'You are at the end' : 'Next →';
      }
    });
    document.querySelectorAll('.nav-item').forEach((button) => {
      if (Number(button.dataset.go) === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    const activeTrack = trackOf(current);
    if (activeTrack !== lastTrack) {
      lastTrack = activeTrack;
      setGroupOpen(activeTrack);
    }
    revealActiveNav();
    renderCaseBar(current);
    renderRelated(current);
    renderRoadblocks(current);
    renderState(current);
    selectPanel(currentPanel);
    el.mobileSummary.textContent = `Your learning route · Slide ${pad(current)}: ${slide.dataset.title}`;
    if (deckCard) {
      /* Restart the head entrance for any slide: drop the class, force a
         reflow so the browser sees a new state, then re-add it. Reduced
         motion removes the animation outright through 09-motion.css. */
      deckCard.classList.remove('is-entering');
      void deckCard.offsetWidth;
      deckCard.classList.add('is-entering');
    }
    if (focusAfterStep) {
      focusAfterStep = false;
      el.title.focus({ preventScroll: true });
    }
  }

  function step(delta) {
    focusAfterStep = true;
    window.Route.goTo(current + delta, null);
  }

  renderNav();
  dockInspector();
  selectPanel('related');
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', dockInspector);
  window.addEventListener('resize', dockInspector);
  if (window.ResizeObserver) {
    dockObserver = new ResizeObserver(dockInspector);
    dockObserver.observe(document.documentElement);
    dockObserver.observe(document.body);
  }
  document.addEventListener('DOMContentLoaded', () => selectPanel(currentPanel));
  el.mobileNav.addEventListener('toggle', () => {
    if (!el.mobileNav.open) return;
    revealActiveNav();
    window.requestAnimationFrame(revealActiveNav);
  });

  document.addEventListener('click', (event) => {
    const stepButton = event.target.closest('[data-step]');
    if (stepButton) { step(Number(stepButton.dataset.step)); return; }
    const navButton = event.target.closest('[data-go]');
    if (navButton) {
      if (el.mobileList && el.mobileList.contains(navButton)) el.mobileNav.open = false;
      window.Route.goTo(Number(navButton.dataset.go), null);
      return;
    }
    const tab = event.target.closest('.inspector-tab');
    if (tab) selectPanel(tab.dataset.panel);
  });
  el.prev.addEventListener('click', () => step(-1));
  el.next.addEventListener('click', () => step(1));
  const skipLink = document.getElementById('skipLink');
  if (skipLink && deckCard) {
    skipLink.addEventListener('click', (event) => {
      event.preventDefault();
      deckCard.focus();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    /* The palette is a modal above the deck: its keys belong to it, not
       to the slides underneath. */
    if (window.Palette && window.Palette.isOpen()) return;
    const target = event.target;
    /* Widgets that own arrow keys (editable regions, the inspector
       tablist) keep them; the deck navigates from neutral focus only. */
    if (target && (target.isContentEditable || (target.closest && target.closest('[role="tablist"]')))) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    /* At the first or last slide there is nowhere to go: re-rendering the
       same slide would reset the inspector tab and scroll for nothing. */
    if (event.key === 'ArrowRight' && current < lastSlide) { event.preventDefault(); window.Route.goTo(current + 1, null); }
    if (event.key === 'ArrowLeft' && current > 0) { event.preventDefault(); window.Route.goTo(current - 1, null); }
  });

  window.Deck = {
    slides, go, selectPanel, escapeHtml, trackLabel, openRoadblock, pad,
    refsFor, labelOfSlide, numberForKey: (key) => numberByKey[key],
    current: () => current,
  };
})();
