/* Theme: follows the operating system until the reader chooses, then remembers the choice.
   Runs in <head> after the stylesheets so a stored choice and the theme-color meta
   are set before first paint; the toggle buttons are wired when the DOM is ready. */
(() => {
  const KEY = 'agenting-theme';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null; /* storage can be blocked on file:// or in private modes */
    }
  }

  let chosen = stored();

  const system = () => (media && media.matches ? 'dark' : 'light');
  const active = () => chosen || system();

  function paint() {
    if (chosen) root.dataset.theme = chosen;
    else root.removeAttribute('data-theme');
    const theme = active();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
      if (bg) meta.setAttribute('content', bg);
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      const dark = theme === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
      const glyph = button.querySelector('.theme-glyph');
      if (glyph) glyph.textContent = dark ? '☾' : '☀';
    });
  }

  function toggle() {
    chosen = active() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, chosen); } catch (error) { /* the choice still holds for this page view */ }
    paint();
  }

  paint();

  function wire() {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', toggle));
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();

  if (media) {
    const follow = () => { if (!chosen) paint(); };
    if (media.addEventListener) media.addEventListener('change', follow);
    else if (media.addListener) media.addListener(follow);
  }

  window.Theme = { toggle, active: () => active(), system, paint };
})();
