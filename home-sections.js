(() => {
  if (!('IntersectionObserver' in window)) return;
  // Opt in before first paint. Without this script the content stays visible.
  document.documentElement.setAttribute('data-section-motion', '');
  function updateEntrances(entries) {
    for (const { target, isIntersecting } of entries) {
      target.toggleAttribute('data-entered', isIntersecting);
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver(updateEntrances);
    document.querySelectorAll('[data-entrance]:not([data-entrance="below-header"])')
      .forEach(group => observer.observe(group));

    const logo = document.querySelector('.brand-intro-logo');
    if (!logo) return;
    const header = document.querySelector('.site-header');
    let logoObserver;
    function observeBelowHeader() {
      logoObserver?.disconnect();
      logoObserver = new IntersectionObserver(updateEntrances, {
        rootMargin: `-${header.offsetHeight}px 0px 0px`
      });
      logoObserver.observe(logo);
    }
    observeBelowHeader();
    if ('ResizeObserver' in window) new ResizeObserver(observeBelowHeader).observe(header);
  }, { once: true });
})();
