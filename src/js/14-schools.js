/* Delegation schools: window.DECK_SCHOOLS rendered as a chooser over the six
   schools plus an All view, into the [data-schools-mount] slot on the
   delegation slide. The chooser itself is js/11-chooser.js; this file only
   knows what one school entry looks like. Without the registry or JavaScript
   the article's static fallback stays in place. */
(() => {
  const { el, richText } = window.DeckUi;
  const data = window.DECK_SCHOOLS;
  const mount = document.querySelector('[data-schools-mount]');
  if (!data || !mount) return;

  const FIELDS = [
    ['split', 'How the work is split'],
    ['suits', 'Who it suits'],
    ['why', 'Why it works for them'],
    ['cost', 'What it costs']
  ];

  function schoolEntry(school) {
    const entry = el('div', 'school-entry');
    const head = el('div', 'guides-head');
    head.append(el('h3', 'guides-name', school.fullName));
    const line = el('p', 'school-line');
    line.append(...richText(school.oneLine));
    head.append(line);
    entry.append(head);

    const fields = el('dl', 'school-fields');
    for (const [key, label] of FIELDS) {
      const cell = el('div', 'school-field');
      cell.append(el('dt', 'switch-cell-label', label));
      const dd = el('dd');
      const p = el('p');
      p.append(...richText(school[key]));
      dd.append(p);
      cell.append(dd);
      fields.append(cell);
    }
    entry.append(fields);

    const example = el('p', 'school-example');
    example.append(el('b', '', 'One example: '), ...richText(school.example));
    entry.append(example);

    const source = el('p', 'school-source caption');
    const link = el('a', '', school.sourceLabel);
    link.href = school.source;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = school.source;
    source.append(document.createTextNode('Source: '), link);
    entry.append(source);
    return entry;
  }

  const chooser = window.DeckChooser(mount, {
    data,
    label: 'Delegation schools',
    rememberKey: 'agenting-delegation-schools',
    allLabel: 'All',
    preferred: 'subagents',
    renderEntry: schoolEntry
  });
  if (chooser) {
    /* The registry's recommended flag sets the tab's title; add the visible
       mark here so the shared chooser API stays unchanged. Derive the tab from
       the registry rather than a fixed school id. */
    const recommendedId = Object.keys(data).find((id) => data[id].recommended === true);
    const preferred = recommendedId && [...mount.querySelectorAll('.chooser-tab')]
      .find((tab) => tab.dataset.choice === recommendedId);
    if (preferred) preferred.classList.add('is-preferred');
    window.Schools = chooser;
  }
})();
