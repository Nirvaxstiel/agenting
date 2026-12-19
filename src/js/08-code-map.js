(() => {
  const slides = window.Deck.slides;
  /* Resolve the whole-program slide from its manifest key, never an index. */
  const slide = slides.find((item) => item.dataset.key === 'whole-program');
  const toast = document.getElementById('codeToast');
  if (!slide || !toast) return;
  const tag = document.getElementById('codeToastTag');
  const text = document.getElementById('codeToastText');
  const code = slide.querySelector('.code');
  const lines = [...slide.querySelectorAll('.code-line[data-block]')];
  if (!code || !tag || !text) return;
  const defaultText = text.textContent;

  function lesson(slideIndex) {
    const target = slides[slideIndex];
    if (!target) return null;
    return {
      title: target.dataset.title || '',
      lead: (target.dataset.subtitle || '').trim(),
    };
  }

  function paint(block) {
    lines.forEach((line) => line.classList.toggle('is-preview', line.dataset.block === block));
  }

  function show(block) {
    const first = lines.find((line) => line.dataset.block === block);
    if (!first) return;
    const slideIndex = Number(first.dataset.go);
    const target = lesson(slideIndex);
    paint(block);
    toast.classList.add('is-open');
    tag.textContent = 'Slide ' + window.Deck.pad(slideIndex);
    text.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = target ? target.title : '';
    text.append(strong);
    if (target && target.lead) {
      const clipped = target.lead.length > 180 ? target.lead.slice(0, 177) + '...' : target.lead;
      const span = document.createElement('span');
      span.textContent = ' ' + clipped;
      text.append(span);
    }
  }

  function hide() {
    paint(null);
    toast.classList.remove('is-open');
    tag.textContent = 'Preview';
    text.textContent = defaultText;
  }

  code.addEventListener('mouseover', (event) => {
    const line = event.target.closest('.code-line[data-block]');
    if (line) show(line.dataset.block);
  });
  code.addEventListener('mouseleave', hide);
  code.addEventListener('focusin', (event) => {
    const line = event.target.closest('.code-line[data-block]');
    if (line) show(line.dataset.block);
  });
  code.addEventListener('focusout', hide);
  code.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const line = event.target.closest('.code-line[data-block][tabindex]');
    if (!line) return;
    event.preventDefault();
    hide();
    window.Route.goTo(Number(line.dataset.go), null);
  });

  /* Leaving {{slide:whole-program}} via any route must drop the toast and preview shading,
     otherwise they are still open when the reader comes back. */
  window.addEventListener('hashchange', hide);
})();
