(() => {
  const root = document.getElementById('loopDemo');
  if (!root) return;
  const stagesEl = document.getElementById('loopStages');
  const payloadEl = document.getElementById('loopPayload');
  const turnEl = document.getElementById('loopTurn');
  const stepBtn = document.getElementById('loopStep');
  const resetBtn = document.getElementById('loopReset');
  /* One missing control in the markup would otherwise throw here and stop
     every later module, including boot. */
  if (![stagesEl, payloadEl, turnEl, stepBtn, resetBtn].every(Boolean)) return;

  const STAGES = [
    ['ASK', 'Send the messages'],
    ['REPLY', 'Model returns text'],
    ['PARSE', 'Read the fields'],
    ['TOOL', 'Call the function'],
    ['RESULT', 'Feed the result back'],
  ];

  const FRAMES = [
    { stage: 0, turn: 1, title: 'Request 1: the task', body: 'messages = [\n  {"role": "user",\n   "content": "Organize these files. Reply with JSON only."}\n]', note: 'One user message. Nothing else has happened yet.' },
    { stage: 1, turn: 1, title: 'Reply 1: text', body: '{"action": "list", "folder": "Downloads"}', note: 'A string. It looks like JSON because we asked for JSON.' },
    { stage: 2, turn: 1, title: 'Parsed', body: 'decision = {"action": "list", "folder": "Downloads"}\n"list" in TOOLS  ->  allowed', note: 'Fields we can branch on, and the action is in the allow-list.' },
    { stage: 3, turn: 1, title: 'Tool call', body: 'list_folder(folder="Downloads")\n-> {"files": ["invoice_042.pdf", "IMG_0821.jpg", "notes.txt"]}', note: 'Your function. It read the folder and returned a dictionary.' },
    { stage: 4, turn: 1, title: 'Result appended', body: 'messages = [\n  user:      "Organize these files. Reply with JSON only.",\n  assistant: {"action": "list", "folder": "Downloads"},\n  user:      {"files": ["invoice_042.pdf", ...]}\n]', note: 'The loop goes round again with the result in the conversation.' },
    { stage: 0, turn: 2, title: 'Request 2: with the listing', body: 'the same list, now three messages long', note: 'The model can see the file names it asked for.' },
    { stage: 1, turn: 2, title: 'Reply 2: a move', body: '{"action": "move", "file": "invoice_042.pdf", "to": "Invoices"}', note: 'Chosen from the tools you described.' },
    { stage: 2, turn: 2, title: 'Parsed and checked', body: 'decision = {"action": "move", "file": "invoice_042.pdf", "to": "Invoices"}\n"move" in TOOLS  ->  allowed', note: 'The allow-list is a line of code, not a prompt. Argument and path checks arrive with the real tool.' },
    { stage: 3, turn: 2, title: 'Tool call', body: 'move_file(file="invoice_042.pdf", to="Invoices")\n-> {"ok": true, "moved": "invoice_042.pdf", "to": "Invoices"}', note: 'In this demo the tool is mocked. Nothing on your disk changes.' },
    { stage: 4, turn: 2, title: 'Result appended', body: '... assistant: {"action": "move", ...}\n... user:      {"ok": true, "moved": "invoice_042.pdf", "to": "Invoices"}', note: 'Five messages in the list now.' },
    { stage: 0, turn: 3, title: 'Request 3: the next step', body: 'the same list, now five messages long', note: 'Same loop, same code, no new parts.' },
    { stage: 1, turn: 3, title: 'Reply 3: done', body: '{"action": "done"}', note: 'The model has nothing left to ask for.' },
    { stage: 2, turn: 3, title: 'Stop condition', body: 'decision["action"] == "done"  ->  break', note: 'The loop ends. Two iterations, five messages, and the folder is still untouched because the tool was a mock.' },
  ];

  let position = -1;

  function payloadNodes(title, body) {
    const heading = document.createElement('h3');
    heading.textContent = title;
    const pre = document.createElement('pre');
    pre.textContent = body;
    return [heading, pre];
  }

  function renderStages() {
    stagesEl.replaceChildren();
    STAGES.forEach(([label, descriptionText], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'loop-stage button';
      const labelText = document.createElement('span');
      labelText.textContent = label;
      const description = document.createElement('strong');
      description.textContent = descriptionText;
      button.append(labelText, description);
      button.addEventListener('click', () => {
        const turn = position >= 0 ? FRAMES[position].turn : 1;
        const found = FRAMES.findIndex((frame) => frame.turn === turn && frame.stage === i);
        const later = FRAMES.findIndex((frame, index) => index > position && frame.stage === i);
        if (found !== -1) position = found;
        else if (later !== -1) position = later;
        render();
      });
      stagesEl.append(button);
    });
  }

  function render() {
    const frame = FRAMES[position] || null;
    stagesEl.querySelectorAll('.loop-stage').forEach((node, i) => {
      const active = !!frame && frame.stage === i;
      node.classList.toggle('active', active);
      node.classList.toggle('done', !!frame && i < frame.stage);
      /* Stage state is visible by class only; expose it to assistive tech. */
      if (active) node.setAttribute('aria-current', 'step');
      else node.removeAttribute('aria-current');
    });
    payloadEl.replaceChildren();
    if (!frame) {
      turnEl.textContent = 'turn 0 - idle';
      payloadEl.append(...payloadNodes('Ready', 'Press Step to send the first request.'));
      stepBtn.textContent = 'Step ->';
      stepBtn.disabled = false;
      return;
    }
    turnEl.textContent = `turn ${frame.turn} - stage ${frame.stage + 1} of ${STAGES.length}`;
    payloadEl.append(...payloadNodes(frame.title, frame.body));
    if (frame.note) {
      const paragraph = document.createElement('p');
      paragraph.className = 'loop-note';
      paragraph.textContent = frame.note;
      payloadEl.append(paragraph);
    }
    const last = position >= FRAMES.length - 1;
    stepBtn.textContent = last ? 'Finished' : 'Step ->';
    stepBtn.disabled = last;
  }

  stepBtn.addEventListener('click', () => { if (position < FRAMES.length - 1) { position += 1; render(); } });
  resetBtn.addEventListener('click', () => { position = -1; render(); });

  renderStages();
  render();
})();
