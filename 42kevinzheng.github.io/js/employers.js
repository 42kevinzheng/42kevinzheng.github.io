// Enhance the readable, static list only when all panels are present.
(() => {
  const list = document.querySelector('.employers');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll('button[aria-controls]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  if (!tabs.length || panels.includes(null)) return;

  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = index === i;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    const current = tabs[index];
    if (focus) current.focus({ preventScroll: true });
    // Keep keyboard and touch selections visible without moving the whole page.
    const box = list.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.right > box.right) list.scrollLeft += item.right - box.right + 6;
    if (item.left < box.left) list.scrollLeft -= box.left - item.left + 6;
    if (item.bottom > box.bottom) list.scrollTop += item.bottom - box.bottom + 6;
    if (item.top < box.top) list.scrollTop -= box.top - item.top + 6;
  }
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Employer');
  const narrow = window.matchMedia('(max-width: 720px)');
  const orientation = () => list.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
  orientation();
  narrow.addEventListener('change', () => {
    orientation();
    select(tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
  });
  tabs.forEach((tab, i) => {
    const panel = panels[i];
    tab.id = panel.id + '-tab';
    tab.setAttribute('role', 'tab');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const next = (i + 1) % tabs.length;
      const prev = (i + tabs.length - 1) % tabs.length;
      const keys = { Home: 0, End: tabs.length - 1, ArrowLeft: prev, ArrowRight: next };
      if (!narrow.matches) Object.assign(keys, { ArrowUp: prev, ArrowDown: next });
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key], true);
    });
  });
  list.parentElement.classList.add('is-tabbed');
  list.hidden = false;
  select(0);
})();
