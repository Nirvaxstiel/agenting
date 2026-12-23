/* Profile quiz: five single-choice situation questions scored against the
   profile registry (content/profiles.data.js). The disclosure starts collapsed
   by default so the form does not dominate the slide. The top match and the
   close ones are shown with their percentages, and choosing a profile sets
   the active path through Deck.setPath and is kept across visits. */
(() => {
  const registry = window.DECK_PROFILES;
  const mount = document.querySelector('[data-quiz-mount]');
  if (!registry || !mount) return;
  const profiles = registry.profiles || [];
  const questions = registry.questions || [];
  if (!profiles.length || !questions.length) return;

  const STORAGE_KEY = 'agenting.profile';
  const CLOSE_PCT = 30;
  const CLOSE_MAX = 3;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const profileById = (id) => profiles.find((profile) => profile.id === id) || null;

  function stored() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value && profileById(value) ? value : null;
    } catch (error) {
      return null; /* storage can be blocked on file:// or in private modes */
    }
  }

  function persist(id) {
    try { localStorage.setItem(STORAGE_KEY, id); } catch (error) { /* the choice still holds for this page view */ }
  }

  const details = el('details', 'profile-quiz compact');
  const summary = el('summary');
  const body = el('div', 'quiz-body');
  const result = el('div', 'callout good');
  result.tabIndex = -1;
  result.hidden = true;
  const form = el('form', 'quiz-form');

  const submit = el('button', 'button primary', 'See your profile');
  submit.type = 'submit';
  const retake = el('button', 'button', 'Retake the questions');
  retake.type = 'button';
  retake.hidden = true;
  const back = el('button', 'button', '← Back');
  back.type = 'button';
  const next = el('button', 'button primary', 'Next →');
  next.type = 'button';
  const stepLabel = el('p', 'caption');
  stepLabel.setAttribute('aria-live', 'polite');
  const pager = el('div', 'quiz-actions');
  pager.append(back, next, submit, stepLabel);

  const fieldsets = [];
  questions.forEach((question, questionIndex) => {
    const fieldset = el('fieldset', 'quiz-question');
    const legend = el('legend', '', `${questionIndex + 1}. ${question.text}`);
    legend.tabIndex = -1;
    fieldset.append(legend);
    (question.answers || []).forEach((answer, answerIndex) => {
      const label = el('label', 'quiz-answer');
      const input = el('input');
      input.type = 'radio';
      input.name = `quiz-${question.id}`;
      input.value = String(answerIndex);
      label.append(input, el('span', '', answer.text));
      fieldset.append(label);
    });
    fieldsets.push(fieldset);
    form.append(fieldset);
  });
  form.append(pager);

  body.append(result, retake, form);
  details.append(summary, body);

  function setSummary() {
    summary.textContent = `Find your profile: ${questions.length} questions.`;
  }

  /* The result stays readable while the questions collapse behind a Retake
     button; the case bar chip is the persistent switchboard on every slide. */
  function collapseForm() {
    form.hidden = true;
    retake.hidden = false;
  }

  function openForm() {
    form.hidden = false;
    retake.hidden = true;
    const firstOpen = questions.findIndex((question) => !checkedInput(question));
    showStep(firstOpen < 0 ? 0 : firstOpen);
    focusStep();
  }

  function checkedInput(question) {
    return form.querySelector(`input[name="quiz-${question.id}"]:checked`);
  }

  /* One question per page: the form shows the current fieldset and the pager
     swaps Next for the submit on the last one. */
  let step = 0;

  function showStep(index) {
    step = Math.min(Math.max(index, 0), fieldsets.length - 1);
    fieldsets.forEach((fieldset, i) => { fieldset.hidden = i !== step; });
    const last = step === fieldsets.length - 1;
    back.hidden = step === 0;
    next.hidden = last;
    submit.hidden = !last;
    stepLabel.textContent = `Question ${step + 1} of ${fieldsets.length}`;
    syncSubmit();
  }

  function focusStep() {
    const legend = fieldsets[step] ? fieldsets[step].querySelector('legend') : null;
    if (legend) legend.focus();
  }

  function syncSubmit() {
    const answered = questions.filter((question) => checkedInput(question)).length;
    if (next) next.disabled = !checkedInput(questions[step]);
    submit.disabled = answered < questions.length;
  }

  function tally() {
    const scores = {};
    profiles.forEach((profile) => { scores[profile.id] = 0; });
    questions.forEach((question) => {
      const checked = checkedInput(question);
      if (!checked) return;
      const answer = question.answers[Number(checked.value)];
      if (!answer) return;
      Object.keys(answer.weights || {}).forEach((id) => {
        if (Object.prototype.hasOwnProperty.call(scores, id)) scores[id] += answer.weights[id];
      });
    });
    return scores;
  }

  function actionRow(topProfile, others) {
    const row = el('div', 'quiz-actions');
    const start = el('button', 'button primary', `Start as ${topProfile.name}`);
    start.type = 'button';
    start.addEventListener('click', () => startAs(topProfile.id));
    row.append(start);
    others.forEach((entry) => {
      const profile = entry.profile || entry;
      const button = el('button', 'button', `Switch to ${profile.name}`);
      button.type = 'button';
      button.addEventListener('click', () => switchTo(profile.id));
      row.append(button);
    });
    return row;
  }

  function profileLines(profile) {
    return [el('p', '', profile.sentence), el('p', 'caption', profile.description)];
  }

  function maxScores() {
    const ceiling = {};
    profiles.forEach((profile) => { ceiling[profile.id] = 0; });
    questions.forEach((question) => {
      const best = {};
      (question.answers || []).forEach((answer) => {
        Object.keys(answer.weights || {}).forEach((id) => {
          if (Object.prototype.hasOwnProperty.call(ceiling, id)) {
            best[id] = Math.max(best[id] || 0, answer.weights[id]);
          }
        });
      });
      Object.keys(best).forEach((id) => { ceiling[id] += best[id]; });
    });
    return ceiling;
  }

  function renderScored(scores) {
    const ceiling = maxScores();
    const pctOf = (id) => Math.round(100 * (scores[id] || 0) / Math.max(ceiling[id] || 0, 1));
    const ranked = profiles
      .map((profile, order) => ({ profile, order, score: scores[profile.id] || 0 }))
      .sort((a, b) => b.score - a.score || a.order - b.order);
    const top = ranked[0];
    const topPct = pctOf(top.profile.id);
    const others = ranked.slice(1)
      .map((entry) => ({ profile: entry.profile, pct: pctOf(entry.profile.id) }))
      .filter((entry) => entry.pct >= CLOSE_PCT && topPct - entry.pct <= 20)
      .slice(0, CLOSE_MAX);

    const verdict = el('p', 'lead');
    verdict.append('You sound most like ', el('strong', '', top.profile.name), ` (${topPct}% match)`);
    const nodes = [verdict, ...profileLines(top.profile)];
    if (others.length) {
      const also = el('p', 'caption');
      also.append('Also close: ', el('span', '', others.map((entry) => `${entry.profile.name} ${entry.pct}%`).join(', ')));
      nodes.push(also);
    }
    nodes.push(el('p', 'caption', 'A rough match, not a personality test.'));
    nodes.push(actionRow(top.profile, others));

    result.replaceChildren(...nodes);
    result.hidden = false;
    collapseForm();
    return true;
  }

  function renderStored(id) {
    const top = profileById(id);
    if (!top) return false;
    const verdict = el('p', 'lead');
    verdict.append('Your profile: ', el('strong', '', top.name));
    const others = profiles.filter((profile) => profile.id !== id).map((profile) => ({ profile }));
    result.replaceChildren(
      verdict,
      ...profileLines(top),
      el('p', 'caption', 'Or switch to another profile:'),
      actionRow(top, others)
    );
    result.hidden = false;
    collapseForm();
    setSummary();
    return true;
  }

  function choose(id) {
    const profile = profileById(id);
    if (!profile) return false;
    persist(id);
    if (window.Deck && typeof window.Deck.setPath === 'function') window.Deck.setPath(id);
    renderStored(id);
    return true;
  }

  function switchTo(id) {
    if (!choose(id)) return;
    result.focus();
  }

  function startAs(id) {
    if (!choose(id)) return;
    details.open = false;
    const path = (window.DECK_PATHS || []).find((entry) => entry.id === id);
    if (!path || !Array.isArray(path.items) || !path.items.length) return;
    const first = path.items[0];
    if (window.Route) window.Route.goTo(first, null);
    else if (window.Deck) window.Deck.go(first);
  }

  retake.addEventListener('click', openForm);
  back.addEventListener('click', () => { showStep(step - 1); focusStep(); });
  next.addEventListener('click', () => {
    if (!checkedInput(questions[step])) return;
    showStep(step + 1);
    focusStep();
  });
  form.addEventListener('change', syncSubmit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    renderScored(tally());
    result.focus();
  });

  mount.replaceChildren(details);
  details.open = false; /* stays collapsed until the reader opens it */
  showStep(0);
  const saved = stored();
  if (saved) renderStored(saved);
  else setSummary();
})();
