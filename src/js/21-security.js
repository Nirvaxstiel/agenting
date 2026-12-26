/* Security track: renders the registry tables, the figure spans and the
   three-skill scanner demo. All numbers come from window.DECK_SECURITY. */
(() => {
  const registry = window.DECK_SECURITY;
  if (!registry) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function sourceNode(href) {
    const anchor = element('a', '', 'Source');
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    anchor.title = href;
    return anchor;
  }

  function renderTable(spec) {
    const wrap = element('div', 'table-wrap table-wrap--stack');
    const table = element('table');
    const head = element('thead');
    const headRow = element('tr');
    spec.headers.forEach((label) => headRow.append(element('th', '', label)));
    head.append(headRow);
    const body = element('tbody');
    spec.rows.forEach((row) => {
      const tr = element('tr');
      spec.headers.forEach((label, index) => {
        const cell = element('td');
        cell.setAttribute('data-label', label);
        cell.textContent = row.cells[index];
        if (index === spec.headers.length - 1 && row.source) {
          cell.append(document.createTextNode(' '), sourceNode(row.source));
        }
        tr.append(cell);
      });
      body.append(tr);
    });
    table.append(head, body);
    wrap.append(table);
    return wrap;
  }

  const tables = {
    filters: () => ({
      headers: ['Layer', 'What it does', 'Limit it states'],
      rows: registry.filters.map((row) => ({ cells: [row.name, row.what, row.limit], source: row.source }))
    }),
    harnesses: () => ({
      headers: ['Control', 'Where it lives', 'Catches', 'Does not stop'],
      rows: registry.harnesses.map((row) => ({ cells: [row.control, row.where, row.catches, row.misses], source: row.source }))
    }),
    scanners: () => ({
      headers: ['Scanner', 'Method', 'Measured or stated limit'],
      rows: registry.scanners.map((row) => ({ cells: [row.name, row.method, row.limit], source: row.source }))
    }),
    ladder: () => ({
      headers: ['Rung', 'Backed by', 'What it does not promise'],
      rows: registry.ladder.map((row) => ({ cells: [row.rung, row.backed, row.promise] }))
    }),
    studies: () => ({
      headers: ['Study', 'Date', 'Finding'],
      rows: registry.studies.map((row) => ({ cells: [row.name, row.date, row.finding], source: row.source }))
    })
  };

  document.querySelectorAll('[data-security-mount]').forEach((mount) => {
    const name = mount.getAttribute('data-security-mount');
    if (!Object.prototype.hasOwnProperty.call(tables, name)) return;
    mount.replaceChildren(renderTable(tables[name]()));
  });

  document.querySelectorAll('[data-security-figure]').forEach((figure) => {
    const key = figure.getAttribute('data-security-figure');
    const value = registry.figures ? registry.figures[key] : undefined;
    if (typeof value === 'string') figure.textContent = value;
  });

  const demo = registry.demo;
  const demoRoot = document.getElementById('scannerDemo');
  if (demo && demoRoot) {
    const tabs = demoRoot.querySelector('[data-scanner-samples]');
    const report = document.getElementById('scannerReport');
    if (tabs && report) {
      const tabsById = new Map();
      const levelClass = { low: 'good', medium: 'warning', high: 'stop' };
      const show = (sampleId) => {
        const sample = demo.samples.find((item) => item.id === sampleId) || demo.samples[0];
        tabsById.forEach((tab, id) => tab.setAttribute('aria-selected', String(id === sample.id)));
        report.setAttribute('aria-labelledby', 'scanner-tab-' + sample.id);
        const callout = element('div', 'callout ' + (levelClass[sample.level] || ''));
        const line = element('p');
        line.append(element('b', '', sample.verdict), document.createTextNode(' · ' + sample.name + ': ' + sample.summary));
        callout.append(line);
        if (sample.hits && sample.hits.length) {
          const list = element('ul', 'plain-list');
          sample.hits.forEach((hit) => {
            const item = element('li');
            item.append(
              element('span', 'tag', hit.level),
              document.createTextNode(' '),
              element('code', 'inline-code', hit.file + ':' + hit.line),
              document.createTextNode(' ' + hit.rule + ': ' + hit.text)
            );
            list.append(item);
          });
          callout.append(list);
        }
        callout.append(element('p', 'caption', 'Not checked: ' + sample.unchecked + '. ' + demo.note));
        report.replaceChildren(callout);
      };
      demo.samples.forEach((sample) => {
        const tab = element('button', 'chooser-tab', sample.name);
        tab.type = 'button';
        tab.id = 'scanner-tab-' + sample.id;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', 'scannerReport');
        tab.setAttribute('aria-selected', 'false');
        tab.addEventListener('click', () => show(sample.id));
        tabsById.set(sample.id, tab);
        tabs.append(tab);
      });
      show(demo.samples[0].id);
    }
  }
})();
