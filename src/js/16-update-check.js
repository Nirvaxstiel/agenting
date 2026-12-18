/* Update check: the page carries the commit it was built from (window.DECK_BUILD),
   version.json beside it carries the last commits that changed the page. When
   the deployed head is newer, the inspector column offers a refresh and lists
   the commits since the reader's build. */
(() => {
  const stamp = window.DECK_BUILD;
  const panel = document.getElementById('updateCheck');
  if (!stamp || !stamp.sha || !panel) return;
  if (location.protocol !== 'http:' && location.protocol !== 'https:') return;

  const POLL_MS = 120000;
  const LISTED = 8;

  const title = document.getElementById('updateCount');
  const list = document.getElementById('updateList');
  const refresh = document.getElementById('updateRefresh');
  const log = panel.querySelector('.update-log');
  let announcedSha = null;

  function render(fresh, older) {
    const count = fresh.length;
    if (count === 0) {
      title.textContent = 'New updates are out';
    } else {
      title.textContent = `${count}${older ? '+' : ''} new ${count === 1 ? 'update' : 'updates'}`;
    }
    list.replaceChildren(...fresh.slice(0, LISTED).map((entry) => {
      const item = document.createElement('li');
      item.textContent = entry.subject;
      return item;
    }));
    if (count > LISTED) {
      const more = document.createElement('li');
      more.className = 'update-more';
      more.textContent = `and ${count - LISTED} more`;
      list.append(more);
    }
    log.hidden = count === 0;
    panel.hidden = false;
  }

  async function check() {
    let remote;
    try {
      const response = await fetch(new URL('version.json', location.href), { cache: 'no-store' });
      if (!response.ok) return;
      remote = await response.json();
    } catch (error) {
      return; /* offline, or opened from a copy without version.json */
    }
    if (!remote || !remote.sha || remote.sha === stamp.sha) {
      panel.hidden = true;
      return;
    }
    if (remote.sha === announcedSha) return;
    announcedSha = remote.sha;
    const entries = Array.isArray(remote.log) ? remote.log : [];
    const mine = entries.findIndex((entry) => entry.sha === stamp.sha);
    render(mine === -1 ? entries : entries.slice(0, mine), mine === -1);
  }

  refresh.addEventListener('click', () => location.reload());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
  setInterval(check, POLL_MS);
})();
