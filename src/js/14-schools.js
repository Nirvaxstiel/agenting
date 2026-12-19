/* window.DECK_SCHOOLS is strict JSON. Without the registry or JavaScript the
   article's static fallback stays in place. */
(() => {
  const { el: createElement, richText } = window.DeckUi;
  const schools = window.DECK_SCHOOLS;
  const mount = document.querySelector('[data-schools-mount]');
  if (!schools || !mount) return;

  const FIELDS = [
    ['split', 'How the work is split'],
    ['suits', 'Who it suits'],
    ['why', 'Why it works for them'],
    ['cost', 'What it costs']
  ];

  function schoolEntry(school) {
    const entry = createElement('div', 'school-entry');
    const head = createElement('div', 'guides-head');
    head.append(createElement('h3', 'guides-name', school.fullName));
    const oneLineText = createElement('p', 'school-line');
    oneLineText.append(...richText(school.oneLine));
    head.append(oneLineText);
    entry.append(head);

    const tableWrap = createElement('div', 'table-wrap');
    const table = createElement('table');
    const body = createElement('tbody');
    for (const [key, label] of FIELDS) {
      const row = createElement('tr');
      const term = createElement('th', '', label);
      term.scope = 'row';
      const value = createElement('td');
      const paragraph = createElement('p');
      paragraph.append(...richText(school[key]));
      value.append(paragraph);
      row.append(term, value);
      body.append(row);
    }
    table.append(body);
    tableWrap.append(table);
    entry.append(tableWrap);

    const example = createElement('p', 'school-example');
    example.append(createElement('b', '', 'One example: '), ...richText(school.example));
    entry.append(example);

    const source = createElement('p', 'school-source caption');
    const link = createElement('a', '', school.sourceLabel);
    link.href = school.source;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = school.source;
    source.append(document.createTextNode('Source: '), link);
    entry.append(source);
    return entry;
  }

  const recommendedId = Object.keys(schools).find((id) => schools[id].recommended === true);
  const chooser = window.DeckChooser(mount, {
    data: schools,
    label: 'Delegation schools',
    rememberKey: 'agenting-delegation-schools',
    allLabel: 'All',
    preferred: recommendedId,
    renderEntry: schoolEntry
  });
  if (chooser) {
    /* The shared chooser has no preferred mark; add the visible mark to the
       recommended tab, derived from the registry flag rather than a fixed id. */
    const preferredTab = recommendedId && [...mount.querySelectorAll('.chooser-tab')]
      .find((tab) => tab.dataset.choice === recommendedId);
    if (preferredTab) preferredTab.classList.add('is-preferred');
    window.Schools = chooser;
  }
})();
