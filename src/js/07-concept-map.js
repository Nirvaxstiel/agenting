(() => {
  const svg = document.getElementById('conceptMap');
  if (!svg) return;
  const graph = window.DECK_GRAPH;
  const detail = document.getElementById('conceptDetail');
  const reset = document.getElementById('conceptReset');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const BOX_W = 170;
  const BOX_H = 70;
  const byId = {};
  graph.nodes.forEach((node) => { byId[node.id] = node; });

  const make = (name, attrs) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach((key) => element.setAttribute(key, attrs[key]));
    return element;
  };

  const edgeLayer = make('g', { class: 'concept-edges' });
  const nodeLayer = make('g', { class: 'concept-nodes' });
  svg.append(edgeLayer, nodeLayer);

  graph.edges.forEach(([fromId, toId]) => {
    const from = byId[fromId];
    const to = byId[toId];
    const line = make('line', {
      class: 'concept-edge',
      x1: from.x, y1: from.y, x2: to.x, y2: to.y,
    });
    line.dataset.a = fromId;
    line.dataset.b = toId;
    edgeLayer.append(line);
  });

  graph.nodes.forEach((node) => {
    const group = make('g', { class: 'concept-node', tabindex: '0', role: 'button', 'aria-label': node.label + ': ' + node.sub });
    group.dataset.id = node.id;
    group.append(make('rect', {
      x: node.x - BOX_W / 2, y: node.y - BOX_H / 2, width: BOX_W, height: BOX_H, rx: 0,
    }));
    const title = make('text', { class: 'n-title', x: node.x, y: node.y - 4 });
    title.textContent = node.label;
    const subtitle = make('text', { class: 'n-sub', x: node.x, y: node.y + 18 });
    subtitle.textContent = node.sub;
    group.append(title, subtitle);
    nodeLayer.append(group);
  });

  let selected = null;

  function renderDetail(id) {
    detail.replaceChildren();
    if (!id) {
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Select a point to see what it connects to. Select it again to open the slide.';
      detail.append(paragraph);
      return;
    }
    const node = byId[id];
    const text = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = node.label + ' · ' + node.sub;
    text.append(strong, document.createTextNode(node.note));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'control primary button';
    button.dataset.go = String(node.slide);
    button.textContent = 'Open slide ' + window.Deck.pad(node.slide);
    detail.append(text, button);
  }

  function select(id) {
    selected = id;
    svg.classList.toggle('has-selection', !!id);
    const neighbours = new Set();
    if (id) {
      graph.edges.forEach(([fromId, toId]) => {
        if (fromId === id) neighbours.add(toId);
        if (toId === id) neighbours.add(fromId);
      });
    }
    svg.querySelectorAll('.concept-node').forEach((group) => {
      group.classList.toggle('active', group.dataset.id === id);
      group.classList.toggle('related', neighbours.has(group.dataset.id));
      group.setAttribute('aria-pressed', String(group.dataset.id === id));
    });
    svg.querySelectorAll('.concept-edge').forEach((line) => {
      line.classList.toggle('active', !!id && (line.dataset.a === id || line.dataset.b === id));
    });
    renderDetail(id);
  }

  function activate(id) {
    if (selected === id) window.Route.goTo(byId[id].slide, null);
    else select(id);
  }

  nodeLayer.addEventListener('click', (event) => {
    const group = event.target.closest('.concept-node');
    if (group) activate(group.dataset.id);
  });
  nodeLayer.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const group = event.target.closest('.concept-node');
    if (!group) return;
    event.preventDefault();
    activate(group.dataset.id);
  });
  if (reset) reset.addEventListener('click', () => select(null));

  select(null);
})();
