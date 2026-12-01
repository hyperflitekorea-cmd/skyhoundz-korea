(() => {
  'use strict';

  const popup = document.querySelector('.home-notices');
  if (!popup) return;

  const cards = [...popup.querySelectorAll('[data-home-notice]')];
  const keyFor = (card) => 'hyperflite.home-notices.' + card.dataset.homeNotice;

  for (const card of cards) {
    try { card.hidden = sessionStorage.getItem(keyFor(card)) === 'dismissed'; }
    catch { /* Closing still works for this page when storage is unavailable. */ }
  }

  function updateVisibility() {
    const isHome = ['', '#', '#home', '#home/'].includes(location.hash);
    popup.hidden = !isHome || cards.every((card) => card.hidden);
  }

  function dismiss(card) {
    card.hidden = true;
    try { sessionStorage.setItem(keyFor(card), 'dismissed'); }
    catch { /* The card remains dismissed in memory. */ }
  }

  function restoreFocus() {
    const target = popup.querySelector('[data-home-notice]:not([hidden]) a') || document.getElementById('main');
    target.focus({ preventScroll: true });
  }

  popup.addEventListener('click', (event) => {
    const control = event.target.closest('a, button');
    if (!control || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    dismiss(control.closest('[data-home-notice]'));
    updateVisibility();
    if (control.matches('button')) restoreFocus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || popup.hidden || document.querySelector('dialog[open], [data-mega][aria-expanded="true"]')) return;
    const wasFocused = popup.contains(document.activeElement);
    cards.forEach(dismiss);
    updateVisibility();
    if (wasFocused) restoreFocus();
  }, true);

  window.addEventListener('hashchange', updateVisibility);
  updateVisibility();
})();
