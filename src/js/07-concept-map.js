/* Closing concept graph: renders the nodes and edges, highlights what a selection touches. */
(() => {
  const svg = document.getElementById('conceptMap');
  if (!svg) return;
  const graph = window.DECK_GRAPH;
  const detail = document.getElementById('conceptDetail');
  const reset = document.getElementById('conceptReset');
  const NS = 'http://www.w3.org/2000/svg';
  const BOX_W = 170;
  const BOX_H = 70;
  const byId = {};
  graph.nodes.forEach((node) => { byId[node.id] = node; });

  const make = (name, attrs) => {
    const el = document.createElementNS(NS, name);
    Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
    return el;
  };

  const edgeLayer = make('g', { class: 'concept-edges' });
  const nodeLayer = make('g', { class: 'concept-nodes' });
  svg.append(edgeLayer, nodeLayer);

  graph.edges.forEach(([a, b]) => {
    const from = byId[a];
    const to = byId[b];
    const line = make('line', {
      class: 'concept-edge',
      x1: from.x, y1: from.y, x2: to.x, y2: to.y,
    });
    line.dataset.a = a;
    line.dataset.b = b;
    edgeLayer.append(line);
  });

  graph.nodes.forEach((node) => {
    const g = make('g', { class: 'concept-node', tabindex: '0', role: 'button', 'aria-label': node.label + ': ' + node.sub });
    g.dataset.id = node.id;
    g.append(make('rect', {
      x: node.x - BOX_W / 2, y: node.y - BOX_H / 2, width: BOX_W, height: BOX_H, rx: 12,
    }));
    const title = make('text', { class: 'n-title', x: node.x, y: node.y - 4 });
    title.textContent = node.label;
    const sub = make('text', { class: 'n-sub', x: node.x, y: node.y + 18 });
    sub.textContent = node.sub;
    g.append(title, sub);
    nodeLayer.append(g);
  });

  let selected = null;

  function renderDetail(id) {
    detail.replaceChildren();
    if (!id) {
      const p = document.createElement('p');
      p.textContent = 'Select a point to see what it connects to. Select it again to open the slide.';
      detail.append(p);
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
    button.textContent = 'Open slide ' + String(node.slide).padStart(2, '0');
    detail.append(text, button);
  }

  function select(id) {
    selected = id;
    svg.classList.toggle('has-selection', !!id);
    const neighbours = new Set();
    if (id) {
      graph.edges.forEach(([a, b]) => {
        if (a === id) neighbours.add(b);
        if (b === id) neighbours.add(a);
      });
    }
    svg.querySelectorAll('.concept-node').forEach((g) => {
      g.classList.toggle('active', g.dataset.id === id);
      g.classList.toggle('related', neighbours.has(g.dataset.id));
      g.setAttribute('aria-pressed', String(g.dataset.id === id));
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
    const g = event.target.closest('.concept-node');
    if (g) activate(g.dataset.id);
  });
  nodeLayer.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const g = event.target.closest('.concept-node');
    if (!g) return;
    event.preventDefault();
    activate(g.dataset.id);
  });
  if (reset) reset.addEventListener('click', () => select(null));

  select(null);
})();
