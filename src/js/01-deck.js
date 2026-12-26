/* Navigation enters through the router (window.Route.goTo); the deck defers
   keyboard input to the palette while it is open. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const total = slides.length;
  const lastSlide = total - 1;
  const data = () => window.DECK_SLIDES || {};
  const refsData = () => window.DECK_REFS || {};
  const trackOf = (slideNumber) => (slides[slideNumber] && slides[slideNumber].dataset.track) || 'atlas';
  const trackConfig = (trackId) => (window.DECK_TRACKS || {})[trackId] || {};
  const trackLabel = (slideNumber) => trackConfig(trackOf(slideNumber)).label || trackOf(slideNumber);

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
  const slideKeyOf = (slideNumber) => (slides[slideNumber] && slides[slideNumber].dataset.key) || '';
  const labelOfSlide = (slideNumber) => navLabelBySlide[slideNumber] || ((slides[slideNumber] || {}).dataset || {}).title || '';
  const refsFor = (key) => refsData()[key] || [];

  const byId = (id) => document.getElementById(id);
  const dom = {
    title: byId('slideTitle'), subtitle: byId('slideSubtitle'), kicker: byId('slideKicker'), count: byId('slideCount'), announce: byId('slideAnnounce'),
    prev: byId('prevBtn'), next: byId('nextBtn'),
    profileMenu: byId('profileMenu'), profileSummary: byId('profileSummary'), profileSummaryLabel: byId('profileSummaryLabel'), profilePanel: byId('profilePanel'), phaseTrack: byId('phaseTrack'), phaseCurrent: byId('phaseCurrent'),
    casebarNav: document.querySelector('.casebar-top .control-buttons'),
    stepbar: document.querySelector('.mobile-stepbar'), stepbarSearch: byId('mCmdkOpen'),
    railGroups: byId('railGroups'), mobileList: byId('mobileNavList'), mobileNav: byId('mobileNav'), mobileSummary: byId('mobileNavSummary'),
    related: byId('relatedList'), roadblocks: byId('roadblockList'), roadblockDetail: byId('roadblockDetail'), stateList: byId('stateList'),
  };

  let current = 0;
  /* The path is the Next/Prev order; numbers stay as pagination. */
  const PATH_KEY = 'agenting.path';
  const PROFILE_KEY = 'agenting.profile';
  const allPaths = () => window.DECK_PATHS || [];
  const pathById = (id) => allPaths().find((path) => path.id === id) || null;
  const allProfiles = () => (window.DECK_PROFILES || {}).profiles || [];
  const profileById = (id) => allProfiles().find((profile) => profile.id === id) || null;
  function storedPath() {
    try { return localStorage.getItem(PATH_KEY) || null; } catch (error) { return null; }
  }
  function persistPath(id) {
    try { localStorage.setItem(PATH_KEY, id); } catch (error) { /* the choice still holds for this page view */ }
  }
  function storedProfile() {
    try {
      const value = localStorage.getItem(PROFILE_KEY);
      return value && profileById(value) ? value : null;
    } catch (error) { return null; }
  }
  function persistProfile(id) {
    try {
      if (id) localStorage.setItem(PROFILE_KEY, id);
      else localStorage.removeItem(PROFILE_KEY);
    } catch (error) { /* the choice still holds for this page view */ }
  }
  let activePath = 'whole';
  const chosenPath = storedPath();
  if (chosenPath && pathById(chosenPath)) activePath = chosenPath;

  function navState(slideNumber) {
    const onWhole = { prevDisabled: slideNumber === 0, prevLabel: '← Previous', nextDisabled: slideNumber === lastSlide, nextLabel: slideNumber === lastSlide ? 'You are at the end' : 'Next →' };
    const path = activePath === 'whole' ? null : pathById(activePath);
    if (!path || !Array.isArray(path.items) || !path.items.length) return onWhole;
    const items = path.items;
    const position = items.indexOf(slideNumber);
    if (position === -1) return { prevDisabled: false, prevLabel: '← Previous', nextDisabled: false, nextLabel: 'Next →' };
    const atFirst = position === 0;
    const atLast = position === items.length - 1;
    return {
      prevDisabled: atFirst && slideNumber === 0,
      prevLabel: atFirst && slideNumber !== 0 ? 'Back to the start' : '← Previous',
      nextDisabled: false,
      nextLabel: atLast ? 'Back to the start' : 'Next →',
    };
  }

  function applyNavState(slideNumber) {
    const state = navState(slideNumber);
    if (dom.prev) {
      dom.prev.disabled = state.prevDisabled;
      dom.prev.textContent = state.prevLabel;
      dom.prev.title = `${state.prevLabel === 'Back to the start' ? 'Back to the start' : 'Previous slide'} (←)`;
    }
    if (dom.next) {
      dom.next.disabled = state.nextDisabled;
      dom.next.textContent = state.nextLabel;
      dom.next.title = `${state.nextLabel === 'Back to the start' ? 'Back to the start' : (state.nextDisabled ? 'You are at the end' : 'Next slide')} (→)`;
    }
    document.querySelectorAll('[data-step]').forEach((button) => {
      const delta = Number(button.dataset.step);
      const disabled = delta < 0 ? state.prevDisabled : state.nextDisabled;
      const label = delta < 0 ? state.prevLabel : state.nextLabel;
      const shortLabel = label === 'Back to the start' ? '↺ Start' : (delta < 0 ? '← Prev' : (disabled ? 'End' : 'Next →'));
      button.disabled = disabled;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.textContent = shortLabel;
    });
  }

  /* One control for both saved states: the summary names the stored profile
     when there is one, otherwise the active path. The panel reuses the search
     rows and listbox keyboard model so the profile can be seen and changed on
     any slide. */
  let menuRows = [];
  let menuSelected = 0;

  function closeProfileMenu(returnFocus) {
    if (dom.profileMenu && dom.profileMenu.open) dom.profileMenu.open = false;
    if (returnFocus && dom.profileSummary) dom.profileSummary.focus({ preventScroll: true });
  }

  function menuRowList() {
    const rows = [];
    const quizCount = ((window.DECK_PROFILES || {}).questions || []).length;
    rows.push({
      slide: 'Take the quiz',
      kind: 'quiz',
      snippet: quizCount ? `Find your profile: ${quizCount} questions.` : 'Open the profile quiz on the intro slide.',
      pathId: null,
      profileId: null,
      current: false,
    });
    if (profileById(storedProfile())) {
      rows.push({ slide: 'Reset profile', kind: 'reset', snippet: 'Clear your profile and go back to the whole guide.', pathId: 'whole', profileId: null, current: false });
    }
    allPaths().forEach((path) => {
      if (path.id === 'whole' || path.id === 'route') {
        rows.push({ slide: path.name, kind: 'path', snippet: path.sentence || '', pathId: path.id, profileId: null, current: path.id === activePath });
        return;
      }
      const laneProfile = profileById(path.id);
      if (!laneProfile) return;
      rows.push({ slide: path.name, kind: laneProfile.name, snippet: laneProfile.sentence, pathId: path.id, profileId: laneProfile.id, current: path.id === activePath });
    });
    return rows;
  }

  function applyMenuSelection() {
    if (!dom.profilePanel) return;
    const buttons = dom.profilePanel.querySelectorAll('.cmdk-hit');
    buttons.forEach((button, i) => button.setAttribute('aria-selected', String(i === menuSelected)));
    const active = buttons[menuSelected];
    if (!active) { dom.profilePanel.removeAttribute('aria-activedescendant'); return; }
    dom.profilePanel.setAttribute('aria-activedescendant', active.id);
    if (dom.profileMenu && dom.profileMenu.open) active.scrollIntoView({ block: 'nearest' });
  }

  function renderProfileMenu() {
    const profile = profileById(storedProfile());
    const active = pathById(activePath);
    const summaryText = profile ? `Your profile: ${profile.name}` : `Path: ${active ? active.name : 'The whole guide'}`;
    if (dom.profileSummaryLabel) dom.profileSummaryLabel.textContent = summaryText;
    if (dom.profileSummary) { dom.profileSummary.title = summaryText; dom.profileSummary.setAttribute('aria-label', summaryText); }
    if (!dom.profilePanel) return;
    menuRows = menuRowList();
    dom.profilePanel.replaceChildren();
    menuRows.forEach((row, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cmdk-hit button button--ghost';
      button.id = `profile-opt-${index}`;
      button.setAttribute('role', 'option');
      button.tabIndex = -1;
      const header = document.createElement('span');
      header.className = 'cmdk-hit-top';
      const title = document.createElement('span');
      title.className = 'cmdk-slide';
      title.textContent = row.slide;
      const kind = document.createElement('span');
      kind.className = 'cmdk-kind';
      kind.textContent = row.kind;
      header.append(title, kind);
      const snippet = document.createElement('span');
      snippet.className = 'cmdk-snippet';
      snippet.textContent = row.snippet;
      button.append(header, snippet);
      button.addEventListener('click', () => pickMenuRow(row));
      dom.profilePanel.append(button);
    });
    menuSelected = Math.max(0, menuRows.findIndex((row) => row.current));
    applyMenuSelection();
  }

  function pickMenuRow(row) {
    if (row.kind === 'quiz') {
      closeProfileMenu(true);
      if (window.Quiz && typeof window.Quiz.open === 'function') window.Quiz.open();
      return;
    }
    persistProfile(row.profileId);
    setPath(row.pathId);
    closeProfileMenu(true);
  }

  function moveMenu(delta) {
    if (!menuRows.length) return;
    menuSelected = (menuSelected + delta + menuRows.length) % menuRows.length;
    applyMenuSelection();
  }

  function setPath(id) {
    const path = pathById(id);
    if (!path) return false;
    activePath = path.id;
    persistPath(activePath);
    applyPathMarks();
    renderProfileMenu();
    renderCaseBar(current);
    applyNavState(current);
    return true;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const twoDigit = (slideNumber) => String(slideNumber).padStart(2, '0');

  const deckCard = document.querySelector('.deck-card');
  const shell = document.querySelector('.app-shell');
  const railPane = byId('railGroups');
  const inspector = document.querySelector('.inspector');
  const tablist = document.querySelector('.inspector-tabs');
  const inspectorTabs = [...document.querySelectorAll('.inspector-tab')];
  let currentPanel = 'related';
  let lastTrack = null;
  let focusAfterStep = false;
  let focusAfterMobileNav = false;
  let pointerNav = false;
  let tabsWired = false;
  /* The guide name lives once, in the page <title>; a slide title is prefixed
     to it so the tab reads "Slide title · Guide name". */
  const guideName = document.title.split(' · ')[0];

  function navItem(item, withDesc) {
    const [slideNumber, label, desc, sub] = item;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = sub ? 'nav-item row is-sub' : 'nav-item row';
    button.dataset.go = String(slideNumber);
    const numberBadge = document.createElement('span');
    numberBadge.className = 'nav-num';
    numberBadge.textContent = sub ? '' : twoDigit(slideNumber);
    const labelWrap = document.createElement('span');
    labelWrap.className = 'nav-label';
    labelWrap.textContent = label;
    const pathPill = document.createElement('span');
    pathPill.className = 'pill';
    labelWrap.append(pathPill);
    if (withDesc && desc) {
      const description = document.createElement('span');
      description.className = 'nav-desc';
      description.textContent = desc;
      labelWrap.append(description);
    }
    button.append(numberBadge, labelWrap);
    return button;
  }

  /* One group component: the rail and the mobile list render the same group
     markup from the manifest. */
  function navGroup(track, group) {
    const details = document.createElement('details');
    details.className = 'nav-group';
    details.dataset.track = track.track;
    if (group.route) details.classList.add('is-route');
    const summary = document.createElement('summary');
    summary.className = 'nav-group-label row';
    const glyph = document.createElement('span');
    glyph.className = 'folder-glyph';
    glyph.setAttribute('aria-hidden', 'true');
    glyph.textContent = '▾';
    summary.append(glyph, document.createTextNode(group.name));
    if (group.route) {
      const chip = document.createElement('span');
      chip.className = 'route-chip';
      chip.setAttribute('aria-hidden', 'true');
      chip.textContent = 'ROUTE';
      summary.append(chip);
    }
    details.append(summary);
    group.items.forEach((item) => details.append(navItem(item, true)));
    return details;
  }

  /* Render into both targets: the mobile list gets the same markup, not a clone. */
  function renderNav() {
    [dom.railGroups, dom.mobileList].forEach((target) => {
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
        (track.groups || []).forEach((group) => target.append(navGroup(track, group)));
      });
    });
  }

  /* The rail and the mobile list mark every stop of the active path with the
     same is-route accent the route group uses, and name the path in a pill
     after the slide label. The whole guide clears both. */
  function applyPathMarks() {
    const path = activePath === 'whole' ? null : pathById(activePath);
    const items = path && Array.isArray(path.items) ? path.items : [];
    document.querySelectorAll('.nav-item[data-go]').forEach((button) => {
      const onPath = items.includes(Number(button.dataset.go));
      button.classList.toggle('is-route', onPath);
      const pill = button.querySelector('.nav-label .pill');
      if (pill && onPath) pill.textContent = path.name;
    });
  }

  /* The case bar's phase track shows the active path's steps as numbered
     stops, or the track's own phases when the whole guide is the active path. */
  function renderCaseBar(slideNumber) {
    const track = trackConfig(trackOf(slideNumber));
    if (!dom.phaseTrack) return;
    dom.phaseTrack.replaceChildren();
    const path = activePath === 'whole' ? null : pathById(activePath);
    let steps;
    let caption = '';
    if (path && Array.isArray(path.items) && path.items.length) {
      const position = path.items.indexOf(slideNumber);
      steps = path.items.map((stop, i) => ({ go: stop, label: labelOfSlide(stop), text: String(i + 1), current: i === position, done: position !== -1 && i < position }));
      caption = position !== -1 ? `Stop ${position + 1} of ${path.items.length} · ${labelOfSlide(slideNumber)}` : `Not in this path · ${path.name}`;
    } else {
      const activePhase = (track.phaseForSlide || {})[slideNumber];
      steps = (track.phases || []).map((phase, i) => ({ go: phase.go, label: phase.label, current: activePhase === i, done: activePhase !== undefined && activePhase !== null && i < activePhase }));
      const currentPhase = steps.find((step) => step.current);
      /* The phone hides the phase labels, so its caption names the current
         phase; on wider screens the named track already does that. */
      caption = mobileQuery.matches && currentPhase ? currentPhase.label : '';
    }
    if (dom.phaseCurrent) dom.phaseCurrent.textContent = caption;
    steps.forEach((step) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'phase-step';
      button.dataset.go = String(step.go);
      button.title = step.label;
      button.setAttribute('aria-label', step.label);
      const line = document.createElement('span');
      line.className = 'phase-line';
      const label = document.createElement('span');
      label.textContent = step.text || step.label;
      button.append(line, label);
      button.classList.toggle('active', step.current);
      button.classList.toggle('done', step.done);
      if (step.current) button.setAttribute('aria-current', 'step');
      dom.phaseTrack.append(button);
    });
  }

  function emptyNote(text) {
    const paragraph = document.createElement('p');
    paragraph.className = 'panel-empty';
    paragraph.textContent = text;
    return paragraph;
  }

  function renderList(container, items, emptyText, build) {
    container.replaceChildren();
    if (!items.length) { container.append(emptyNote(emptyText)); return; }
    items.forEach((item, i) => container.append(build(item, i)));
  }

  function renderRelated(slideNumber) {
    const refs = refsFor(slideKeyOf(slideNumber));
    renderList(dom.related, refs, 'This slide names no other slide yet.', ([refKey, count]) => {
      const slide = numberByKey[refKey];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'panel-card box';
      const strong = document.createElement('strong');
      strong.textContent = labelOfSlide(slide) || refKey;
      const span = document.createElement('span');
      span.textContent = `Open slide ${twoDigit(slide)}`;
      button.append(strong, span);
      if (count > 1) {
        const mentions = document.createElement('span');
        mentions.className = 'caption';
        mentions.textContent = `${count} mentions`;
        button.append(mentions);
      }
      button.addEventListener('click', () => window.Route.goTo(slide, null));
      return button;
    });
  }

  /* Rendered by index so the router can deep-link one roadblock open
     (#slide-N~rb-N-M) instead of synthesising a click on a card. */
  function openRoadblock(index) {
    const item = ((data()[current] || {}).roadblocks || [])[index];
    if (!item) return;
    const [title, cause, response] = item;
    dom.roadblockDetail.replaceChildren();
    const box = document.createElement('div');
    box.className = 'detail-box';
    const heading = document.createElement('h4');
    heading.textContent = title;
    const whyParagraph = document.createElement('p');
    whyParagraph.innerHTML = '<b>Why it happens:</b> ' + escapeHtml(cause);
    const responseParagraph = document.createElement('p');
    responseParagraph.innerHTML = '<b>Common response:</b> ' + escapeHtml(response);
    box.append(heading, whyParagraph, responseParagraph);
    dom.roadblockDetail.append(box);
  }

  function renderRoadblocks(slideNumber) {
    dom.roadblockDetail.replaceChildren();
    renderList(dom.roadblocks, (data()[slideNumber] || {}).roadblocks || [], 'No roadblocks recorded for this slide.', (item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'panel-card box roadblock-card';
      const strong = document.createElement('strong');
      strong.textContent = item[0];
      const span = document.createElement('span');
      span.textContent = 'Open to see cause and common response';
      button.append(strong, span);
      button.addEventListener('click', () => openRoadblock(i));
      return button;
    });
  }

  function renderState(slideNumber) {
    renderList(dom.stateList, (data()[slideNumber] || {}).state || [], 'Nothing recorded yet for this slide.', ([label, value]) => {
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
        const selected = tab.dataset.panel === valid;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
    }
  }

  function revealInPane(pane, item) {
    if (!pane || !item || !pane.clientHeight || !item.getClientRects().length) return;
    const paneRect = pane.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    if (itemRect.top < paneRect.top) pane.scrollTop -= (paneRect.top - itemRect.top) + 12;
    else if (itemRect.bottom > paneRect.bottom) pane.scrollTop += (itemRect.bottom - paneRect.bottom) + 12;
  }

  function revealActiveNav() {
    const railActive = dom.railGroups && dom.railGroups.querySelector('.nav-item[aria-current="step"]');
    revealInPane(railPane, railActive);
    if (dom.mobileList && dom.mobileList.clientHeight) {
      const mobileActive = dom.mobileList.querySelector('.nav-item[aria-current="step"]');
      if (mobileActive) {
        const listRect = dom.mobileList.getBoundingClientRect();
        const itemRect = mobileActive.getBoundingClientRect();
        const target = dom.mobileList.scrollTop + (itemRect.top - listRect.top) - dom.mobileList.clientHeight / 3;
        dom.mobileList.scrollTop = Math.max(0, target);
      }
    }
  }

  function setGroupOpen(activeTrack) {
    document.querySelectorAll('.nav-group').forEach((group) => { group.open = group.dataset.track === activeTrack; });
  }

  /* The router owns navigation, history and scrolling: every jump enters
     through Route.goTo, so this runs exactly once per change and the memo is
     always captured before the DOM swap. */
  function go(slideNumber) {
    /* Read focus before the outgoing slide is hidden: display:none blurs the
       focused child synchronously, which would drop the reader to <body>. */
    const activeBefore = document.activeElement;
    const targetSlide = Math.max(0, Math.min(lastSlide, Number(slideNumber)));
    current = targetSlide;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    const slide = slides[current];
    const focusWasInOutgoingSlide = !!activeBefore && slides.some((item, i) => i !== current && item.contains(activeBefore));
    const focusWasOnCard = activeBefore === deckCard;
    dom.title.textContent = slide.dataset.title;
    dom.subtitle.textContent = slide.dataset.subtitle;
    /* The kicker is "TRACK · GROUP": the group is a section label, not a keyword, so it gets .kicker-group. */
    dom.kicker.textContent = '';
    String(slide.dataset.kicker || '').split(' · ').forEach((part, i) => {
      if (i) dom.kicker.append(document.createTextNode(' · '));
      const span = document.createElement('span');
      span.className = i ? 'kicker-group' : 'kicker-track';
      span.textContent = part;
      dom.kicker.append(span);
    });
    dom.count.textContent = `Slide ${twoDigit(current)} · ${total} slides`;
    document.title = `${slide.dataset.title} · ${guideName}`;
    /* The deck changes in place, so one short live-region line is the only
       thing a screen reader hears; keep it to number and title. */
    if (dom.announce) dom.announce.textContent = `Slide ${twoDigit(current)} of ${total}: ${slide.dataset.title}`;
    applyNavState(current);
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
    dom.mobileSummary.textContent = `Slide ${twoDigit(current)}: ${slide.dataset.title}`;
    if (deckCard) {
      /* Restart the head entrance for any slide: drop the class, force a
         reflow so the browser sees a new state, then re-add it. Reduced
         motion removes the animation outright through 09-motion.css. */
      deckCard.classList.remove('is-entering');
      void deckCard.offsetWidth;
      deckCard.classList.add('is-entering');
    }
    /* A keyword link or route item disappears with the slide that held it, so
       the title takes focus instead of the reader being dropped on <body>. A
       pointer click chose its target, so it leaves focus where the reader put it. */
    const lostFocusInSlide = focusWasInOutgoingSlide && !pointerNav;
    const takeTitleFocus = focusAfterStep || focusAfterMobileNav || lostFocusInSlide || focusWasOnCard;
    focusAfterStep = false;
    focusAfterMobileNav = false;
    pointerNav = false;
    if (takeTitleFocus && dom.title) dom.title.focus({ preventScroll: true });
  }

  function step(delta) {
    const path = activePath === 'whole' ? null : pathById(activePath);
    if (!path || !Array.isArray(path.items) || !path.items.length) {
      focusAfterStep = true;
      window.Route.goTo(current + delta, null);
      return;
    }
    const items = path.items;
    const position = items.indexOf(current);
    /* A slide outside the path steps through the manifest order, so Previous
       and Next never jump back to the first stop from an off-path slide. */
    if (position === -1) {
      const target = current + delta;
      if (target < 0 || target > lastSlide) return;
      focusAfterStep = true;
      window.Route.goTo(target, null);
      return;
    }
    focusAfterStep = true;
    let target;
    if (delta > 0) target = position < items.length - 1 ? items[position + 1] : 0;
    else target = position > 0 ? items[position - 1] : 0;
    window.Route.goTo(target, null);
  }

  /* The profile menu is one details element: it lives in the case bar on wide
     screens and in the bottom step bar on a phone, so the same panel opens on
     both without a second list. */
  const mobileQuery = window.matchMedia('(max-width: 760px)');
  function placeProfileMenu() {
    if (!dom.profileMenu) return;
    if (mobileQuery.matches) {
      if (dom.stepbar && dom.profileMenu.parentElement !== dom.stepbar) dom.stepbar.insertBefore(dom.profileMenu, dom.stepbarSearch || dom.stepbar.firstChild);
    } else if (dom.casebarNav && dom.profileMenu.parentElement !== dom.casebarNav) {
      dom.casebarNav.insertBefore(dom.profileMenu, dom.casebarNav.firstChild);
    }
  }

  renderNav();
  applyPathMarks();
  placeProfileMenu();
  renderProfileMenu();
  renderCaseBar(current);
  applyNavState(current);
  selectPanel('related');
  document.addEventListener('DOMContentLoaded', () => selectPanel(currentPanel));
  const onMobileChange = () => { closeProfileMenu(false); placeProfileMenu(); renderProfileMenu(); renderCaseBar(current); };
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', onMobileChange);
  else if (mobileQuery.addListener) mobileQuery.addListener(onMobileChange);
  if (dom.profileMenu) {
    dom.profileMenu.addEventListener('toggle', () => {
      if (!dom.profileMenu.open) return;
      renderProfileMenu();
      if (dom.profilePanel) dom.profilePanel.focus({ preventScroll: true });
    });
    dom.profileMenu.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        event.stopPropagation();
        if (!dom.profileMenu.open) { dom.profileMenu.open = true; return; }
        moveMenu(event.key === 'ArrowDown' ? 1 : -1);
        return;
      }
      if (!dom.profileMenu.open) return;
      if (event.key === 'Home' || event.key === 'End') {
        if (!menuRows.length) return;
        event.preventDefault();
        event.stopPropagation();
        menuSelected = event.key === 'Home' ? 0 : menuRows.length - 1;
        applyMenuSelection();
      } else if (event.key === 'Enter') {
        if (event.target === dom.profileSummary) return;
        event.preventDefault();
        event.stopPropagation();
        const row = menuRows[menuSelected];
        if (row) pickMenuRow(row);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeProfileMenu(true);
      }
    });
    document.addEventListener('click', (event) => {
      if (!dom.profileMenu.open) return;
      if (dom.profileMenu.contains(event.target)) return;
      closeProfileMenu(false);
    });
    /* Tabbing out of the listbox closes it, like the search palette. */
    dom.profileMenu.addEventListener('focusout', (event) => {
      if (!dom.profileMenu.open) return;
      if (event.relatedTarget && dom.profileMenu.contains(event.relatedTarget)) return;
      closeProfileMenu(false);
    });
  }
  dom.mobileNav.addEventListener('toggle', () => {
    if (!dom.mobileNav.open) return;
    revealActiveNav();
    window.requestAnimationFrame(revealActiveNav);
  });

  /* A start card names the path it stands for; record the matching profile
     and the path before the link's own navigation runs, so the next/prev
     order and the case bar chip follow the card. */
  document.addEventListener('click', (event) => {
    const holder = event.target && event.target.closest ? event.target.closest('[data-path]') : null;
    if (holder && holder.dataset.path) {
      persistProfile(profileById(holder.dataset.path) ? holder.dataset.path : null);
      setPath(holder.dataset.path);
    }
  }, true);

  document.addEventListener('click', (event) => {
    const stepButton = event.target.closest('[data-step]');
    if (stepButton) { step(Number(stepButton.dataset.step)); return; }
    const navButton = event.target.closest('[data-go]');
    if (navButton) {
      /* Closing the mobile list hides the button before the router runs, so
         the focus intent is recorded here rather than read from activeElement. */
      if (dom.mobileList && dom.mobileList.contains(navButton)) {
        focusAfterMobileNav = true;
        dom.mobileNav.open = false;
      }
      pointerNav = event.detail > 0;
      window.Route.goTo(Number(navButton.dataset.go), null);
      return;
    }
    const tab = event.target.closest('.inspector-tab');
    if (tab) selectPanel(tab.dataset.panel);
  });
  dom.prev.addEventListener('click', () => step(-1));
  dom.next.addEventListener('click', () => step(1));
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
    /* The making-of dialog sits above the deck: its keys belong to it. */
    if (window.MakingOf && window.MakingOf.isOpen()) return;
    const target = event.target;
    /* Widgets that own arrow keys (editable regions, the inspector
       tablist) keep them; the deck navigates from neutral focus only. */
    if (target && (target.isContentEditable || (target.closest && target.closest('[role="tablist"]')))) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    /* At the first or last slide there is nowhere to go: re-rendering the
       same slide would reset the inspector tab and scroll for nothing. */
    if (event.key === 'ArrowRight' && !navState(current).nextDisabled) { event.preventDefault(); step(1); }
    if (event.key === 'ArrowLeft' && !navState(current).prevDisabled) { event.preventDefault(); step(-1); }
    /* The map is a sideways scroller: Home and End scroll it, not the deck. */
    if (target && target.closest && target.closest('.concept-scroll')) return;
    if (event.key === 'Home' && current > 0) { event.preventDefault(); window.Route.goTo(0, null); }
    if (event.key === 'End' && current < lastSlide) { event.preventDefault(); window.Route.goTo(lastSlide, null); }
  });

  window.Deck = {
    slides, go, selectPanel, escapeHtml, trackLabel, openRoadblock, pad: twoDigit,
    refsFor, labelOfSlide, numberForKey: (key) => numberByKey[key],
    current: () => current,
    setPath,
  };
})();
