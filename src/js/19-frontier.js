/* Renders window.DECK_FRONTIER as a scatter plot: index against cost per task.
   The data file is a snapshot from Worldbuild's JSON feed of Artificial Analysis
   numbers; refresh it with tools/fetch_frontier.py. */
(() => {
  const data = window.DECK_FRONTIER;
  const mount = document.querySelector('[data-frontier-chart]');
  if (!data || !mount || !Array.isArray(data.points) || !data.points.length) return;

  const W = 720;
  const H = 440;
  const L = 64;
  const R = 690;
  const T = 24;
  const B = 366;
  const xMin = 0.1;
  const xMax = 40;
  const yMin = 5;
  const yMax = 68;
  const x = (value) => L + (Math.log10(value) - Math.log10(xMin)) / (Math.log10(xMax) - Math.log10(xMin)) * (R - L);
  const y = (value) => B - (value - yMin) / (yMax - yMin) * (B - T);
  const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const keyOf = (point) => `${point.model}|${point.effort}|${point.cost}`;
  const points = data.points.slice().sort((a, b) => a.cost - b.cost || b.index - a.index);

  const frontier = [];
  let best = -1;
  points.forEach((point) => {
    if (point.index > best) {
      frontier.push(point);
      best = point.index;
    }
  });
  const onFrontier = new Set(frontier.map(keyOf));
  const quadrantX = x(2);
  const quadrantY = y(40);

  const lines = [];
  const families = new Map();
  points.forEach((point) => {
    if (!families.has(point.model)) families.set(point.model, []);
    families.get(point.model).push(point);
  });
  families.forEach((series) => {
    if (series.length < 2) return;
    const coords = series.map((point) => `${x(point.cost).toFixed(1)},${y(point.index).toFixed(1)}`).join(' ');
    lines.push(`<polyline points="${coords}" fill="none" stroke="var(--line-strong)" stroke-width="1" opacity=".5"/>`);
  });

  let frontierPath = '';
  frontier.forEach((point, index) => {
    const px = x(point.cost).toFixed(1);
    const py = y(point.index).toFixed(1);
    if (index === 0) {
      frontierPath += `M${px} ${py}`;
    } else {
      const previous = frontier[index - 1];
      frontierPath += ` L${px} ${y(previous.index).toFixed(1)} L${px} ${py}`;
    }
  });

  const labelOffsets = {
    'Opus 5.6|medium': [0, -11, 'middle'],
    'GPT-6.3 Astra|medium': [-8, -8, 'end'],
    'Sonnet 5.6|medium': [8, -8, 'start'],
    'GPT-6.2 Sol|medium': [-8, 8, 'end'],
    'GPT-6.1 Terra|high': [-8, -6, 'end'],
    'Gemini 4 Carbon|medium': [8, -8, 'start'],
    'Haiku 5.5|high': [8, 4, 'start'],
    'DeepSeek V4.1 Flash 1214|max': [8, 10, 'start'],
    'MiniMax-M4|max': [-8, -8, 'end'],
    'Kimi K3.1 Pro|max': [8, -8, 'start'],
    'GLM-5.4|max': [8, 10, 'start'],
  };
  const labelText = (point) => {
    const names = {
      'Opus 5.6': 'Opus 5.6',
      'GPT-6.3 Astra': 'GPT-6.3 Astra',
      'Sonnet 5.6': 'Sonnet 5.6',
      'GPT-6.2 Sol': 'GPT-6.2 Sol',
      'GPT-6.1 Terra': 'GPT-6.1 Terra',
      'Gemini 4 Carbon': 'Gemini 4 Carbon',
      'Haiku 5.5': 'Haiku 5.5',
      'DeepSeek V4.1 Flash 1214': 'DeepSeek V4.1 Flash',
      'MiniMax-M4': 'MiniMax-M4',
      'Kimi K3.1 Pro': 'Kimi K3.1 Pro',
      'GLM-5.4': 'GLM-5.4',
    };
    return names[point.model] || point.model;
  };

  const xTicks = [0.1, 1, 10];
  const yTicks = [10, 20, 30, 40, 50, 60];
  const grid = [];
  xTicks.forEach((tick) => {
    const px = x(tick).toFixed(1);
    const label = tick >= 1 ? `$${tick}` : `$${tick.toFixed(2)}`;
    grid.push(`<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="var(--line)" stroke-width="1"/>`);
    grid.push(`<text x="${px}" y="${B + 22}" text-anchor="middle" font-size="11" fill="var(--ink-4)">${label}</text>`);
  });
  yTicks.forEach((tick) => {
    const py = y(tick).toFixed(1);
    grid.push(`<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="var(--line)" stroke-width="1"/>`);
    grid.push(`<text x="${L - 8}" y="${(Number(py) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--ink-4)">${tick}</text>`);
  });

  const dots = points.map((point) => {
    const px = x(point.cost).toFixed(1);
    const py = y(point.index).toFixed(1);
    const isFrontier = onFrontier.has(keyOf(point));
    const radius = isFrontier ? '4.2' : '3';
    const style = isFrontier
      ? 'fill="var(--accent)" stroke="var(--surface)" stroke-width="1"'
      : 'fill="var(--ink-4)" opacity=".8"';
    const effort = point.effort ? ` (${point.effort})` : '';
    return `<circle cx="${px}" cy="${py}" r="${radius}" ${style}><title>${esc(point.model + effort)}: index ${point.index}, $${point.cost} per task</title></circle>`;
  }).join('\n');

  const labels = points.filter((point) => labelOffsets[`${point.model}|${point.effort}`]).map((point) => {
    const [dx, dy, anchor] = labelOffsets[`${point.model}|${point.effort}`];
    return `<text x="${(x(point.cost) + dx).toFixed(1)}" y="${(y(point.index) + dy).toFixed(1)}" text-anchor="${anchor}" font-size="11" fill="var(--ink-2)">${esc(labelText(point))}</text>`;
  }).join('\n');

  mount.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Artificial Analysis Intelligence Index against measured cost per task for current models. The shaded quadrant marks index 40 or more for under two dollars a task. The price frontier runs from GPT-6.1 Terra at 38 points for 31 cents to Claude Opus 5.6 at 59 points for a dollar sixty-two." style="display:block;width:100%;height:auto;font-family:var(--sans)">
    <title>Intelligence Index against cost per task</title>
    ${grid.join('\n')}
    <rect x="${L}" y="${T}" width="${(quadrantX - L).toFixed(1)}" height="${(quadrantY - T).toFixed(1)}" fill="var(--accent)" opacity=".07"/>
    <line x1="${quadrantX.toFixed(1)}" y1="${T}" x2="${quadrantX.toFixed(1)}" y2="${quadrantY.toFixed(1)}" stroke="var(--accent)" stroke-width="1" stroke-dasharray="4 4" opacity=".45"/>
    <line x1="${L}" y1="${quadrantY.toFixed(1)}" x2="${quadrantX.toFixed(1)}" y2="${quadrantY.toFixed(1)}" stroke="var(--accent)" stroke-width="1" stroke-dasharray="4 4" opacity=".45"/>
    <text x="${L + 12}" y="${T + 34}" font-size="12" font-weight="600" fill="var(--accent)">the quadrant you want</text>
    <text x="${L + 12}" y="${T + 50}" font-size="11" fill="var(--ink-3)">index 40+, under $2 a task</text>
    <line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="var(--line-strong)" stroke-width="1.4"/>
    <line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="var(--line-strong)" stroke-width="1.4"/>
    <text x="${(L + R) / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--ink-3)">cost per task, USD (log scale; includes thinking tokens)</text>
    <text x="18" y="${(T + B) / 2}" text-anchor="middle" font-size="12" fill="var(--ink-3)" transform="rotate(-90 18 ${(T + B) / 2})">Intelligence Index ${esc(data.index)}</text>
    ${lines.join('\n')}
    <path d="${frontierPath}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
    ${dots}
    ${labels}
    <g font-size="11" fill="var(--ink-3)">
      <circle cx="${L + 10}" cy="${T + 8}" r="4" fill="var(--accent)"/>
      <text x="${L + 20}" y="${T + 12}">price frontier</text>
      <line x1="${L + 104}" y1="${T + 8}" x2="${L + 124}" y2="${T + 8}" stroke="var(--line-strong)" stroke-width="1"/>
      <text x="${L + 130}" y="${T + 12}">one model's effort steps</text>
    </g>
  </svg>`;
})();
