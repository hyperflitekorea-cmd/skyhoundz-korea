(() => {
  'use strict';

  const popup = document.querySelector('.home-notices');
  if (!popup) return;

  const cards = [...popup.querySelectorAll('[data-home-notice]')];
  const key = card => 'hyperflite.home-notices.20261213.' + card.dataset.homeNotice + '.today';
  // Follow the storefront's calendar even when the visitor is outside Korea.
  const today = () => new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

  function updateVisibility() {
    const onHome = ['', '#', '#home', '#home/'].includes(location.hash);
    if (!onHome || document.querySelector('#flight[open]')) {
      popup.hidden = true;
      return;
    }
    const date = today();
    for (const card of cards) {
      if (card.dataset.noticeUntil && date > card.dataset.noticeUntil) card.hidden = true;
      try { if (localStorage.getItem(key(card)) === date) card.hidden = true; }
      catch { /* Notices still work without browser storage. */ }
    }
    popup.hidden = cards.every(card => card.hidden);
  }

  function dismiss(card) {
    card.hidden = true;
    if (!card.querySelector('[data-notice-today]').checked) return;
    try { localStorage.setItem(key(card), today()); }
    catch { /* The card remains hidden in memory. */ }
  }

  function restoreFocus() {
    const next = popup.querySelector('[data-home-notice]:not([hidden]) a') || document.getElementById('main');
    next?.focus({ preventScroll: true });
  }

  for (const card of cards) {
    card.querySelector('.home-notice-dismiss').addEventListener('click', () => {
      dismiss(card);
      updateVisibility();
      restoreFocus();
    });
    card.querySelector('a').addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      dismiss(card);
      updateVisibility();
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || popup.hidden || document.querySelector('dialog[open], [data-mega][aria-expanded="true"]')) return;
    const hadFocus = popup.contains(document.activeElement);
    cards.forEach(dismiss);
    updateVisibility();
    if (hadFocus) restoreFocus();
  }, true);
  document.getElementById('flight')?.addEventListener('close', updateVisibility, { once: true });
  window.addEventListener('hashchange', updateVisibility);
  document.addEventListener('visibilitychange', updateVisibility);
  updateVisibility();
})();
