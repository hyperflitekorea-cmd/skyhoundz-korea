(() => {
  for (const photo of document.querySelectorAll('.brand-founder img')) {
    photo.addEventListener('error', () => { photo.hidden = true; }, { once: true });
    if (photo.complete && !photo.naturalWidth) photo.hidden = true;
  }

  window.mountBrandDiscProfile = (figure) => {
    const root = document.querySelector('[data-disc-profile]');
    if (!root) return;
    const stage = root.querySelector('[data-profile-stage]');
    const readout = root.querySelector('[data-profile-readout]');
    const regions = Array.from(root.querySelectorAll('[data-profile-region]'));
    let drawing;
    function mountDrawing() {
      if (drawing) return drawing;
      observer.disconnect();
      HL.inject(document);
      stage.dataset.hairline = figure.name;
      const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
      const read = {
        set textContent(value) {
          const label = value === '윗면' ? '중앙판' : value === 'rest' ? '' : value;
          if (readout.textContent === label) return;
          readout.textContent = label;
          regions.forEach(button => {
            button.setAttribute('aria-pressed', String(button.textContent.trim() === label));
          });
        },
      };
      drawing = figure.mount({ stage, svg, read }, figure.range[1]);
      return drawing;
    }

    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) mountDrawing();
    }, { rootMargin: '160px' });
    observer.observe(root);
    regions.forEach(button => button.addEventListener('click', () => {
      const point = figure.tour[Number(button.dataset.profileRegion)];
      mountDrawing().inspect(point);
    }));
  };
})();
