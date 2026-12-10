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
