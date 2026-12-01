(() => {
  const gallery = document.querySelector('.field-gallery');
  if (!gallery || !('IntersectionObserver' in window) || !CSS.supports('clip-path', 'polygon(0 0, 100% 0, 100% 100%)')) return;

  const scenes = [...gallery.querySelectorAll('.field-gallery__pair')];
  const nav = gallery.querySelector('.field-gallery__nav');
  const buttons = [...nav.querySelectorAll('button')];
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let current = 0;
  let inView = false;
  let played = false;
  let timer;

  function showScene(index, animate) {
    if (animate && index !== current) gallery.dataset.throw = index > current ? 'forward' : 'back';
    current = index;
    scenes.forEach((scene, i) => {
      scene.classList.toggle('is-active', i === index);
      scene.setAttribute('aria-hidden', String(i !== index));
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
  }

  function scheduleThrow() {
    clearTimeout(timer);
    if (!motion.matches || !inView || played || document.hidden || gallery.contains(document.activeElement)) return;
    timer = setTimeout(() => {
      played = true;
      showScene(1, true);
    }, 1650);
  }

  function setMotion() {
    gallery.classList.toggle('field-gallery--interactive', motion.matches);
    nav.hidden = !motion.matches;
    delete gallery.dataset.throw;
    if (motion.matches) showScene(current, false);
    else scenes.forEach((scene) => scene.removeAttribute('aria-hidden'));
    scheduleThrow();
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => {
    played = true;
    clearTimeout(timer);
    showScene(i, true);
  }));
  gallery.addEventListener('animationend', (event) => {
    if (event.target.classList.contains('field-gallery__flight')) delete gallery.dataset.throw;
  });
  nav.addEventListener('focusin', () => clearTimeout(timer));
  nav.addEventListener('focusout', (event) => {
    if (!nav.contains(event.relatedTarget)) requestAnimationFrame(scheduleThrow);
  });
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .45;
    scheduleThrow();
  }, { threshold: .45 });
  observer.observe(gallery);
  document.addEventListener('visibilitychange', scheduleThrow);
  motion.addEventListener('change', setMotion);
  setMotion();
})();
