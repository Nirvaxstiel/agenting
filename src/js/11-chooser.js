/* Small shared DOM helpers for the registries that render into a slide: the
   element builder, the backtick inline token, and the command strip list. */
window.DeckUi = {
  el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  },
  /* A text field may mark an inline token with backticks: `claude`, /help.
     Commands are never in this text; they arrive as [when, command] pairs. */
  richText(text) {
    const nodes = [];
    String(text || '').split('`').forEach((part, index) => {
      if (!part) return;
      nodes.push(index % 2 ? window.DeckUi.el('code', 'step-code', part) : document.createTextNode(part));
    });
    return nodes;
  },
  /* A list of [when, command] pairs as code strips, or null when empty. */
  commands(list) {
    if (!Array.isArray(list) || !list.length) return null;
    const cmds = window.DeckUi.el('div', 'step-cmds');
    for (const [when, command] of list) {
      const line = window.DeckUi.el('div', 'step-cmd');
      if (when) line.append(window.DeckUi.el('span', 'step-cmd-when', when));
      line.append(window.DeckUi.el('code', 'step-cmd-line', command));
      cmds.append(line);
    }
    return cmds;
  }
};

/* One roving-tabindex and arrow/Home/End behaviour for every tablist in the
   guide: the inspector panels and the chooser tabs share this logic. */
window.DeckTabs = {
  sync(tabs, valueOf, selectedValue) {
    tabs.forEach((tab) => {
      const on = valueOf(tab) === selectedValue;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
  },
  wire(tablist, options) {
    tablist.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      const at = tabs.findIndex((tab) => options.valueOf(tab) === options.getSelected());
      if (at < 0) return;
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = tabs[(at + 1) % tabs.length];
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = tabs[(at - 1 + tabs.length) % tabs.length];
      else if (event.key === 'Home') next = tabs[0];
      else if (event.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      event.stopPropagation();
      options.select(options.valueOf(next));
      next.focus();
    });
  }
};

/* One tab chooser over a registry: a tablist, one panel per entry, an optional
   All panel, the chosen tab remembered like the theme, arrow keys, Home and End
   moving between tabs, one panel visible at a time. The install guides and the
   switch table both mount it, so the markup, ARIA and keyboard behaviour are
   written once. Without a registry or JavaScript the article's static fallback
   stays in place.

   mount       the element to fill (the article carries a static fallback)
   options     { data, label, rememberKey, allLabel, renderEntry, preferred }
     data        the registry object, key order is tab order
     renderEntry (entry, id) -> node, the body of one panel
     preferred   the entry to preselect; defaults to the first
   Returns { select, selected, ids } or null when nothing could be mounted. */
window.DeckChooser = function createChooser(mount, options) {
  const ALL = 'all';
  const { data, label, rememberKey, allLabel, renderEntry, preferred } = options;
  if (!data || !mount || typeof renderEntry !== 'function') return null;
  const ids = Object.keys(data).filter((id) => data[id]);
  if (!ids.length) return null;
  const DEFAULT = ids.includes(preferred) ? preferred : ids[0];

  function el(tag, className, text) { return window.DeckUi.el(tag, className, text); }

  function stored() {
    try {
      const value = localStorage.getItem(rememberKey);
      return value === ALL || ids.includes(value) ? value : null;
    } catch (error) {
      return null; /* storage can be blocked on file:// or in private modes */
    }
  }

  function remember(value) {
    try { localStorage.setItem(rememberKey, value); } catch (error) { /* the choice still holds for this page view */ }
  }

  const widget = el('div', 'chooser');
  const tablist = el('div', 'chooser-tabs');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', label || 'Choices');
  const panelHost = el('div', 'chooser-panels');

  const tabs = {};
  const panels = {};
  const order = ids.concat(ALL);

  order.forEach((id) => {
    const tab = el('button', 'chooser-tab', id === ALL ? (allLabel || 'All') : data[id].name);
    tab.type = 'button';
    tab.id = 'chooser-tab-' + rememberKey + '-' + id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'chooser-panel-' + rememberKey + '-' + id);
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
    tab.dataset.choice = id;
    if (id !== ALL && data[id].recommended) tab.title = 'Recommended starting point';
    tabs[id] = tab;
    tablist.append(tab);

    const panel = el('div', 'chooser-panel');
    panel.id = 'chooser-panel-' + rememberKey + '-' + id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    if (id === ALL) ids.forEach((key) => panel.append(renderEntry(data[key], key)));
    else panel.append(renderEntry(data[id], id));
    panel.hidden = true;
    panels[id] = panel;
    panelHost.append(panel);
  });

  widget.append(tablist, panelHost);

  let selected = stored() || DEFAULT;

  function select(value, moveFocus) {
    const id = value === ALL || ids.includes(value) ? value : DEFAULT;
    window.DeckTabs.sync(order.map((key) => tabs[key]), (tab) => tab.dataset.choice, id);
    order.forEach((key) => { panels[key].hidden = key !== id; });
    selected = id;
    remember(id);
    if (moveFocus) tabs[id].focus();
  }

  tablist.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-choice]');
    if (tab) select(tab.dataset.choice, false);
  });

  window.DeckTabs.wire(tablist, {
    valueOf: (tab) => tab.dataset.choice,
    getSelected: () => selected,
    select: (value) => select(value, false),
  });

  mount.replaceChildren(widget);
  select(selected, false);
  return { select: (value) => select(value, false), selected: () => selected, ids };
};
