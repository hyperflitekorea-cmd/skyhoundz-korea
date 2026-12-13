(() => {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.toggleAttribute('data-home-enter', entry.isIntersecting);
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.home-disc-grid, .home-guide-copy, .home-club-content')
    .forEach(section => observer.observe(section));
})();

(() => {
  if (!('IntersectionObserver' in window)) return;
  // Opt in before first paint. Without this script the content stays visible.
  document.documentElement.setAttribute('data-section-motion', '');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.toggleAttribute('data-entered', isIntersecting);
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-entrance]').forEach(group => observer.observe(group));
  }, { once: true });
})();
