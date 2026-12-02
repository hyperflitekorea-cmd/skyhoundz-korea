(() => {
  'use strict';

  const popup = document.querySelector('.home-notices');
  if (!popup) return;

  const notices = [...popup.querySelectorAll('[data-home-notice]')];
  const buttons = [...popup.querySelectorAll('[data-notice-select]')];
  const dismissed = new Set();
  const key = id => 'hyperflite.home-notices.' + id;
  let active;

  for (const notice of notices) {
    const id = notice.dataset.homeNotice;
    try { if (sessionStorage.getItem(key(id)) === 'dismissed') dismissed.add(id); }
    catch { /* Keep dismissals in memory when storage is unavailable. */ }
  }

  function render() {
    const available = notices.filter(notice => !dismissed.has(notice.dataset.homeNotice));
    if (!available.some(notice => notice.dataset.homeNotice === active)) {
      active = available[0]?.dataset.homeNotice;
    }
    for (const notice of notices) notice.hidden = notice.dataset.homeNotice !== active;
    for (const button of buttons) {
      button.hidden = dismissed.has(button.dataset.noticeSelect);
      button.setAttribute('aria-pressed', String(button.dataset.noticeSelect === active));
    }
    popup.hidden = !active || !['', '#', '#home', '#home/'].includes(location.hash);
  }

  function dismiss(id) {
    dismissed.add(id);
    try { sessionStorage.setItem(key(id), 'dismissed'); }
    catch { /* The current tab still remembers the dismissal. */ }
  }

  function closeAll() {
    const hadFocus = popup.contains(document.activeElement);
    for (const notice of notices) dismiss(notice.dataset.homeNotice);
    render();
    if (hadFocus) document.getElementById('main')?.focus({ preventScroll: true });
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      active = button.dataset.noticeSelect;
      render();
    });
  }

  for (const notice of notices) {
    notice.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      dismiss(notice.dataset.homeNotice);
      render();
    });
  }

  popup.querySelector('.home-notice-close').addEventListener('click', closeAll);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !popup.hidden && !document.querySelector('dialog[open], [data-mega][aria-expanded="true"]')) closeAll();
  }, true);
  window.addEventListener('hashchange', render);
  render();
})();
