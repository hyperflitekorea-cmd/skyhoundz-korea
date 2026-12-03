(() => {
  'use strict';

  const popup = document.querySelector('.home-notices');
  if (!popup) return;

  const cards = [...popup.querySelectorAll('[data-home-notice]')];
  const key = card => 'hyperflite.home-notices.' + card.dataset.homeNotice;

  for (const card of cards) {
    try { card.hidden = sessionStorage.getItem(key(card)) === 'dismissed'; }
    catch { /* Closing still works for the current page without storage. */ }
  }

  function updateVisibility() {
    const onHome = ['', '#', '#home', '#home/'].includes(location.hash);
    popup.hidden = !onHome || cards.every(card => card.hidden);
  }

  function dismiss(card) {
    card.hidden = true;
    try { sessionStorage.setItem(key(card), 'dismissed'); }
    catch { /* The card remains hidden in memory. */ }
  }

  function restoreFocus() {
    const next = popup.querySelector('[data-home-notice]:not([hidden]) a') || document.getElementById('main');
    next?.focus({ preventScroll: true });
  }

  for (const card of cards) {
    card.querySelector('.home-notice-close').addEventListener('click', () => {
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
  window.addEventListener('hashchange', updateVisibility);
  updateVisibility();
})();
