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
