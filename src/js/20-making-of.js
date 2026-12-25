/* The making of this website: one native modal dialog over the deck, reached
   from the footer link. Routes: #making-of (cover) and #making-of/<entry-id>;
   the router asks this module whether a hash is its own. Content comes from
   window.MAKING_OF in content/making-of.data.js. Markup built here is authored
   in this repo; no visitor input reaches it. */
(() => {
  const DATA = window.MAKING_OF;
  const dialog = document.getElementById('makingOf');
  const rail = document.getElementById('makingRail');
  const reader = document.getElementById('makingRead');
  const closeButton = document.getElementById('makingClose');
  const footerLink = document.querySelector('.site-footer a');
  if (!DATA || !dialog || !rail || !reader || !closeButton || !footerLink) return;

  const chapters = DATA.chapters || [];
  const chapterById = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  const parts = DATA.parts || [];
  const epilogue = DATA.epilogue || null;
  const manifesto = DATA.manifesto || null;

  /* Reading order: the interlude first, the epilogue between the two parts. */
  const order = chapters.map((chapter) => chapter.id);
  if (epilogue) {
    const firstLocal = chapters.findIndex((chapter) => chapter.part !== 'concept');
    order.splice(firstLocal === -1 ? order.length : firstLocal, 0, 'epilogue');
  }
  if (manifesto) order.unshift('manifesto');

  let open = false;
  let painted = false;
  let currentId = '';
  let leaveToFooter = false;

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const hashFor = (id) => (id ? '#making-of/' + encodeURIComponent(id) : '#making-of');
  const isEntry = (id) => (id === 'epilogue' ? !!epilogue : id === 'manifesto' ? !!manifesto : chapterById.has(id));

  function titleOf(id) {
    if (id === 'epilogue') return 'Epilogue: ' + epilogue.title;
    if (id === 'manifesto') return manifesto.title;
    const chapter = chapterById.get(id);
    return 'Chapter ' + chapter.n + ': ' + chapter.title;
  }

  function badgeOf(chapter) {
    if (chapter.source === 'chat') return 'concept phase · chat';
    return (chapter.date ? chapter.date.split(' to ')[0] + ' · ' : '') + 'local';
  }

  function metaOf(chapter) {
    const bits = [];
    if (chapter.date) bits.push(chapter.date);
    bits.push(chapter.source === 'chat' ? 'curated reenactment' : 'local session');
    if (chapter.landed) bits.push('landed ' + chapter.landed.split(',')[0].trim());
    return bits.join(' · ');
  }

  const prose = (paragraphs) => '<div class="making-prose">' + paragraphs.map((p) => '<p>' + p + '</p>').join('') + '</div>';

  function beatHtml(beat) {
    if (beat.kind === 'curator') return '<blockquote class="making-curator"><b>Curator.</b> ' + beat.html + '</blockquote>';
    if (beat.kind === 'msg') return '<div class="making-beat"><span class="making-who">' + esc(beat.who) + '</span><div class="making-say">' + beat.html + '</div></div>';
    if (beat.kind === 'decision') return '<div class="making-beat making-decision"><span class="making-who">DECISION</span><div class="making-say">' + beat.html + '</div></div>';
    if (beat.kind === 'landed') return '<p class="making-landed">' + beat.html + '</p>';
    if (beat.kind === 'chapter-end') return '<div class="making-end">' + beat.html + '</div>';
    return '';
  }

  function navHtml(id) {
    const at = order.indexOf(id);
    const prev = at > 0 ? order[at - 1] : '';
    const next = at >= 0 && at < order.length - 1 ? order[at + 1] : '';
    const back = prev
      ? '<a class="control button" href="' + hashFor(prev) + '">← ' + esc(titleOf(prev)) + '</a>'
      : '<a class="control button" href="#making-of">← The making of this website</a>';
    const forward = next
      ? '<a class="control primary button" href="' + hashFor(next) + '">' + esc(titleOf(next)) + ' →</a>'
      : '<a class="control primary button" href="#making-of">Back to the start ↺</a>';
    return '<nav class="making-nav" aria-label="Chapter navigation">' + back + forward + '</nav>';
  }

  function chapterHtml(chapter) {
    return '<article class="making-chapter">' +
      '<p class="making-meta">' + esc(metaOf(chapter)) + '</p>' +
      '<h3 class="making-title">' + esc(titleOf(chapter.id)) + '</h3>' +
      '<div class="making-beats">' + chapter.beats.map(beatHtml).join('') + '</div>' +
      navHtml(chapter.id) + '</article>';
  }

  function epilogueHtml() {
    return '<article class="making-chapter">' +
      '<p class="making-meta">Epilogue · curated reenactment</p>' +
      '<h3 class="making-title">' + esc(titleOf('epilogue')) + '</h3>' +
      prose(epilogue.paragraphs) +
      navHtml('epilogue') + '</article>';
  }

  function manifestoHtml() {
    const quotes = manifesto.quotes.map((quote) =>
      '<blockquote class="making-quote"><p>' + quote.html + '</p><cite>' + esc(quote.label) + '</cite></blockquote>').join('');
    return '<article class="making-chapter">' +
      '<p class="making-meta">' + esc(manifesto.meta) + '</p>' +
      '<h3 class="making-title">' + esc(manifesto.title) + '</h3>' +
      prose(manifesto.intro) +
      '<div class="making-quotes">' + quotes + '</div>' +
      navHtml('manifesto') + '</article>';
  }

  function coverHtml() {
    const cards = parts.map((part) => {
      const first = chapters.find((chapter) => chapter.part === part.id);
      if (!first) return '';
      return '<a class="making-part box box--md" href="' + hashFor(first.id) + '">' +
        '<span class="tag">' + esc(part.label) + '</span>' +
        '<strong class="making-part-title">' + esc(part.title) + '</strong>' +
        '<span class="making-part-note">' + part.note + '</span>' +
        '<span class="making-part-go">Start with ' + esc(titleOf(first.id)) + ' →</span></a>';
    }).join('');
    const greeting = (DATA.greeting || []).map((p) => '<p>' + p + '</p>').join('');
    return '<article class="making-cover">' +
      '<div class="making-prose making-greeting">' + greeting + '</div>' +
      '<div class="making-parts">' + cards + '</div></article>';
  }

  function viewHtml(id) {
    if (id === 'manifesto') return manifestoHtml();
    if (id === 'epilogue') return epilogueHtml();
    if (chapterById.has(id)) return chapterHtml(chapterById.get(id));
    return coverHtml();
  }

  function railHtml() {
    const item = (id, num, title, badge) =>
      '<a class="making-rail-item" href="' + hashFor(id) + '">' +
      '<span class="making-rail-num">' + esc(num) + '</span>' +
      '<span class="making-rail-title">' + esc(title) + '</span>' +
      '<span class="making-rail-badge">' + esc(badge) + '</span></a>';
    const html = ['<a class="making-rail-home" href="#making-of">The making of this website</a>'];
    parts.forEach((part) => {
      html.push('<div class="making-rail-group"><p class="making-rail-label">' + esc(part.label + ' · ' + part.title) + '</p>');
      if (part.id === 'concept' && manifesto) html.push(item('manifesto', '00', manifesto.title, 'private'));
      chapters.filter((chapter) => chapter.part === part.id).forEach((chapter) => {
        html.push(item(chapter.id, String(chapter.n).padStart(2, '0'), chapter.title, badgeOf(chapter)));
      });
      if (part.id === 'concept' && epilogue) html.push(item('epilogue', 'Ep', epilogue.title, 'chat'));
      html.push('</div>');
    });
    return html.join('');
  }

  function markCurrent() {
    rail.querySelectorAll('.making-rail-item').forEach((link) => {
      if (link.getAttribute('href') !== hashFor(currentId)) {
        link.removeAttribute('aria-current');
        return;
      }
      link.setAttribute('aria-current', 'page');
      link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }

  function idFromHash(hash) {
    const match = /^#making-of\/(.+)$/.exec(hash || '');
    if (!match) return '';
    try { return decodeURIComponent(match[1]); } catch (error) { return match[1]; }
  }

  function show(hash) {
    if (!open) {
      open = true;
      dialog.showModal();
      document.body.classList.add('making-open');
      if (!rail.childElementCount) rail.innerHTML = railHtml();
    }
    const requested = idFromHash(hash);
    const nextId = requested && isEntry(requested) ? requested : '';
    if (!painted || nextId !== currentId) {
      currentId = nextId;
      reader.innerHTML = viewHtml(currentId);
      reader.scrollTop = 0;
      painted = true;
    }
    markCurrent();
    reader.focus({ preventScroll: true });
  }

  function hide() {
    if (!open) return;
    open = false;
    painted = false;
    dialog.close();
    document.body.classList.remove('making-open');
    if (leaveToFooter) footerLink.focus({ preventScroll: true });
    leaveToFooter = false;
  }

  function requestClose() {
    if (!open) return;
    leaveToFooter = true;
    location.hash = '#slide-' + (window.Deck ? window.Deck.current() : 0);
  }

  function ownsHash(hash) {
    return /^#making-of(?:\/|$)/.test(hash || '');
  }

  closeButton.addEventListener('click', requestClose);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) requestClose(); });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); requestClose(); });

  window.MakingOf = { ownsHash, show, hide, isOpen: () => open };
})();
