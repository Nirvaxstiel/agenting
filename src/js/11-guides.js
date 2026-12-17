/* Install guides: render window.DECK_GUIDES as a tablist over the harness
   entries plus an All view, into the [data-guides-mount] slot on the
   first-run-install slide. Without the registry or JavaScript the article's
   static fallback (the OpenCode steps) stays in place.
   The chosen tab is remembered like the theme choice and OpenCode is
   preselected. Arrow keys, Home and End move between tabs; one panel is
   visible at a time. */
(() => {
  const KEY = 'agenting-guide';
  const ALL = 'all';
  const data = window.DECK_GUIDES;
  const mount = document.querySelector('[data-guides-mount]');
  if (!data || !mount) return;
  const ids = Object.keys(data).filter((id) => data[id] && Array.isArray(data[id].steps));
  if (!ids.length) return;
  const DEFAULT = ids.includes('opencode') ? 'opencode' : ids[0];

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return value === ALL || ids.includes(value) ? value : null;
    } catch (error) {
      return null; /* storage can be blocked on file:// or in private modes */
    }
  }

  function remember(value) {
    try { localStorage.setItem(KEY, value); } catch (error) { /* the choice still holds for this page view */ }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* A step's text may mark an inline token with backticks: `claude`, /help.
     Commands are never in this text; they arrive in step.commands as
     [when, command] pairs and print as code lines. */
  function richText(text) {
    const nodes = [];
    text.split('`').forEach((part, index) => {
      if (!part) return;
      nodes.push(index % 2 ? el('code', 'step-code', part) : document.createTextNode(part));
    });
    return nodes;
  }

  function guideEntry(guide) {
    const entry = el('div', 'guides-entry');
    const head = el('div', 'guides-head');
    head.append(el('h3', 'guides-name', guide.name));
    const platform = el('p', 'guides-platform');
    platform.append(...richText(guide.platform));
    head.append(platform);
    const links = [['guides-site', 'Website and downloads', guide.website], ['', 'Step-by-step guide', guide.stepsPage]]
      .filter(([, , href]) => href);
    if (links.length) {
      const row = el('p', 'guides-links');
      for (const [className, label, href] of links) {
        const link = el('a', className, label);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = href;
        row.append(link);
      }
      head.append(row);
    }
    entry.append(head);

    const steps = el('div', 'steps');
    guide.steps.forEach((step, index) => {
      const row = el('div', 'step-row box box--md');
      const body = el('div');
      const text = el('p');
      text.append(...richText(step.text));
      body.append(el('h3', '', step.label), text);
      if (step.commands && step.commands.length) {
        const cmds = el('div', 'step-cmds');
        for (const [when, command] of step.commands) {
          const line = el('div', 'step-cmd');
          if (when) line.append(el('span', 'step-cmd-when', when));
          line.append(el('code', 'step-cmd-line', command));
          cmds.append(line);
        }
        body.append(cmds);
      }
      row.append(el('span', 'step-no', String(index + 1)), body);
      steps.append(row);
    });
    entry.append(steps);

    if (guide.lookFor) {
      const look = el('p', 'guides-look');
      look.append(el('b', '', 'Look for: '), ...richText(guide.lookFor));
      entry.append(look);
    }
    if (guide.caveat) {
      const caveat = el('div', 'callout warning');
      const p = el('p');
      p.append(el('b', '', 'Caveat: '), ...richText(guide.caveat));
      caveat.append(p);
      entry.append(caveat);
    }
    const foot = el('p', 'guides-source caption');
    foot.append(document.createTextNode(guide.date ? guide.date + '.' : ''));
    entry.append(foot);
    return entry;
  }

  const widget = el('div', 'guides');
  const tablist = el('div', 'guides-tabs');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Install guides');
  const panelHost = el('div', 'guides-panels');

  const tabs = {};
  const panels = {};

  ids.concat(ALL).forEach((id) => {
    const label = id === ALL ? 'All' : data[id].name;
    const tab = el('button', 'guides-tab', label);
    tab.type = 'button';
    tab.id = 'guides-tab-' + id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'guides-panel-' + id);
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
    tab.dataset.guide = id;
    if (id !== ALL && data[id].recommended) tab.title = 'Recommended starting point';
    tabs[id] = tab;
    tablist.append(tab);

    const panel = el('div', 'guides-panel');
    panel.id = 'guides-panel-' + id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    if (id === ALL) ids.forEach((key) => panel.append(guideEntry(data[key])));
    else panel.append(guideEntry(data[id]));
    panel.hidden = true;
    panels[id] = panel;
    panelHost.append(panel);
  });

  widget.append(tablist, panelHost);

  let selected = stored() || DEFAULT;

  function select(value, moveFocus) {
    const id = value === ALL || ids.includes(value) ? value : DEFAULT;
    ids.concat(ALL).forEach((key) => {
      const active = key === id;
      tabs[key].setAttribute('aria-selected', String(active));
      tabs[key].tabIndex = active ? 0 : -1;
      panels[key].hidden = !active;
    });
    selected = id;
    remember(id);
    if (moveFocus) tabs[id].focus();
  }

  tablist.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-guide]');
    if (tab) select(tab.dataset.guide, false);
  });

  tablist.addEventListener('keydown', (event) => {
    const order = ids.concat(ALL);
    const at = order.indexOf(selected);
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = order[(at + 1) % order.length];
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = order[(at - 1 + order.length) % order.length];
    else if (event.key === 'Home') next = order[0];
    else if (event.key === 'End') next = order[order.length - 1];
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    select(next, true);
  });

  mount.replaceChildren(widget);
  select(selected, false);
  window.Guides = { select: (value) => select(value, false), selected: () => selected, ids };
})();
