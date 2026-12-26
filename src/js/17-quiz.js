/* Profile quiz: ten checkbox questions scored against the profile registry
   (content/profiles.data.js). Each question accepts up to three answers and
   the score is a share of the points every ticked answer added, so no lane
   reaches a perfect match. The disclosure starts collapsed so the form does
   not dominate the slide. Choosing a lane sets the active path through
   Deck.setPath and is kept across visits, together with the submitted score
   map so a reload can redraw the same ranked list. */
(() => {
  const registry = window.DECK_PROFILES;
  const mount = document.querySelector('[data-quiz-mount]');
  if (!registry || !mount) return;
  const profiles = registry.profiles || [];
  const questions = registry.questions || [];
  if (!profiles.length || !questions.length) return;

  const STORAGE_KEY = 'agenting.profile';
  const SCORES_KEY = 'agenting.quizScores';
  const MAX_PICKS = 3;
  const ALTERNATIVES_MAX = 3;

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

  function persistScores(scores) {
    try { localStorage.setItem(SCORES_KEY, JSON.stringify(scores)); } catch (error) { /* the result still holds for this page view */ }
  }

  function storedScores() {
    try {
      const raw = localStorage.getItem(SCORES_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      const scores = {};
      profiles.forEach((profile) => { scores[profile.id] = Number(parsed[profile.id]) || 0; });
      return scores;
    } catch (error) {
      return null;
    }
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
    const legend = el('legend', '', `${questionIndex + 1}. ${question.text} Pick up to three.`);
    legend.tabIndex = -1;
    fieldset.append(legend);
    (question.answers || []).forEach((answer, answerIndex) => {
      const label = el('label', 'quiz-answer');
      const input = el('input');
      input.type = 'checkbox';
      input.name = `quiz-${question.id}`;
      input.value = String(answerIndex);
      label.append(input, el('span', '', answer.text));
      fieldset.append(label);
    });
    fieldset.addEventListener('change', () => {
      syncFieldset(fieldset);
      syncSubmit();
    });
    fieldsets.push(fieldset);
    form.append(fieldset);
  });
  form.append(pager);

  body.append(result, retake, form);
  details.append(summary, body);

  const tickedFor = (index) => (fieldsets[index] ? [...fieldsets[index].querySelectorAll('input:checked')] : []);

  function setSummary() {
    const profile = profileById(stored());
    summary.textContent = profile
      ? `Your profile: ${profile.name} · retake`
      : `Find your profile: ${questions.length} questions.`;
  }

  /* With three boxes ticked the rest of the question locks until one is
     cleared, so a fourth pick is impossible by mouse or keyboard. */
  function syncFieldset(fieldset) {
    const boxes = [...fieldset.querySelectorAll('input[type="checkbox"]')];
    const ticked = boxes.filter((box) => box.checked).length;
    boxes.forEach((box) => {
      box.disabled = ticked >= MAX_PICKS ? !box.checked : false;
    });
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
    const firstOpen = questions.findIndex((question, index) => !tickedFor(index).length);
    showStep(firstOpen < 0 ? 0 : firstOpen);
    focusStep();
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
    if (next) next.disabled = !tickedFor(step).length;
    submit.disabled = questions.some((question, index) => !tickedFor(index).length);
  }

  function tally() {
    const scores = {};
    profiles.forEach((profile) => { scores[profile.id] = 0; });
    questions.forEach((question, index) => {
      tickedFor(index).forEach((input) => {
        const answer = question.answers[Number(input.value)];
        if (!answer) return;
        Object.keys(answer.weights || {}).forEach((id) => {
          if (Object.prototype.hasOwnProperty.call(scores, id)) scores[id] += answer.weights[id];
        });
      });
    });
    return scores;
  }

  function percentages(scores) {
    const total = profiles.reduce((sum, profile) => sum + (scores[profile.id] || 0), 0);
    const pct = {};
    profiles.forEach((profile) => {
      pct[profile.id] = total ? Math.round(100 * (scores[profile.id] || 0) / total) : 0;
    });
    return pct;
  }

  function rankedProfiles(scores) {
    return profiles
      .map((profile, order) => ({ profile, order, score: scores[profile.id] || 0 }))
      .sort((a, b) => b.score - a.score || a.order - b.order);
  }

  function profileLines(profile) {
    return [el('p', '', profile.sentence), el('p', 'caption', profile.description)];
  }

  function joinNames(names) {
    if (names.length < 2) return names[0] || '';
    return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  }

  /* Every profile is a button in ranked order, so the top match is the
     primary action and any other lane is one click away. */
  function rankedList(ranked, pct) {
    const row = el('div', 'quiz-actions');
    ranked.forEach((entry, index) => {
      const label = pct
        ? `${index + 1} · Start as ${entry.profile.name} (${pct[entry.profile.id]}%)`
        : `Start as ${entry.profile.name}`;
      const button = el('button', index === 0 ? 'button primary' : 'button', label);
      button.type = 'button';
      button.addEventListener('click', () => startAs(entry.profile.id));
      row.append(button);
    });
    return row;
  }

  function resultCaptions() {
    return [
      el('p', 'caption', 'You can change this any time from the path control.'),
      el('p', 'caption', 'A rough match, not a personality test.'),
    ];
  }

  function renderScored(scores) {
    persistScores(scores);
    const pct = percentages(scores);
    const ranked = rankedProfiles(scores);
    const topScore = ranked[0].score;
    const top = topScore > 0 ? ranked.filter((entry) => entry.score === topScore) : [];
    const rest = ranked.filter((entry) => !top.includes(entry));
    const nodes = [];

    if (!topScore) {
      nodes.push(el('p', 'lead', 'No lane stands out yet.'));
    } else if (top.length === 1) {
      const lead = el('p', 'lead');
      lead.append('Your answers point most to ', el('strong', '', top[0].profile.name), ` (${pct[top[0].profile.id]}%)`);
      nodes.push(lead, ...profileLines(top[0].profile));
    } else {
      const names = top.map((entry) => entry.profile.name);
      const lead = el('p', 'lead');
      lead.append('You are between ', joinNames(names), ` (${pct[top[0].profile.id]}% each)`);
      nodes.push(lead);
      top.forEach((entry) => nodes.push(...profileLines(entry.profile)));
    }

    if (topScore > 0 && rest.length) {
      const nextUp = rest
        .slice()
        .sort((a, b) => pct[b.profile.id] - pct[a.profile.id] || a.order - b.order)
        .slice(0, ALTERNATIVES_MAX);
      const also = el('p', 'caption');
      also.textContent = 'Also: ' + nextUp.map((entry) => `${entry.profile.name} ${pct[entry.profile.id]}%`).join(', ');
      nodes.push(also);
    }

    nodes.push(rankedList(ranked, pct));
    nodes.push(...resultCaptions());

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
    const scores = storedScores();
    const list = scores
      ? rankedList(rankedProfiles(scores), percentages(scores))
      : rankedList(profiles.map((profile, order) => ({ profile, order, score: 0 })), null);
    result.replaceChildren(
      verdict,
      ...profileLines(top),
      list,
      ...resultCaptions()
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
    setSummary();
    return true;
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

  /* Open from anywhere: navigate to the intro slide when needed, expand the
     disclosure, scroll it clear of the sticky toolbar and focus its head. */
  function open() {
    const slide = mount.closest('.slide');
    const reveal = () => {
      details.open = true;
      if (form.hidden) {
        result.scrollIntoView({ block: 'start', behavior: 'instant' });
        result.focus({ preventScroll: true });
      } else {
        details.scrollIntoView({ block: 'start', behavior: 'instant' });
        const legend = fieldsets[step] ? fieldsets[step].querySelector('legend') : null;
        if (legend) legend.focus({ preventScroll: true });
        else summary.focus({ preventScroll: true });
      }
    };
    if (!slide) { reveal(); return; }
    const target = window.Deck && window.Deck.numberForKey ? window.Deck.numberForKey(slide.dataset.key) : undefined;
    if (window.Route && target !== undefined && window.Deck.current() !== target) {
      let moved = false;
      const once = () => {
        if (moved) return;
        moved = true;
        window.removeEventListener('hashchange', once);
        reveal();
      };
      window.addEventListener('hashchange', once);
      window.Route.goTo(target, null);
      window.setTimeout(once, 400);
      return;
    }
    reveal();
  }

  retake.addEventListener('click', openForm);
  back.addEventListener('click', () => { showStep(step - 1); focusStep(); });
  next.addEventListener('click', () => {
    if (!tickedFor(step).length) return;
    showStep(step + 1);
    focusStep();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    renderScored(tally());
    result.focus();
  });

  window.Quiz = { open };
  document.addEventListener('click', (event) => {
    const trigger = event.target && event.target.closest ? event.target.closest('[data-quiz-open]') : null;
    if (trigger) window.Quiz.open();
  });

  mount.replaceChildren(details);
  details.open = false; /* stays collapsed until the reader opens it */
  fieldsets.forEach((fieldset) => syncFieldset(fieldset));
  showStep(0);
  const saved = stored();
  if (saved) renderStored(saved);
  else {
    setSummary();
    syncSubmit();
  }
})();
