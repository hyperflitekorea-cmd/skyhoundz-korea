(() => {
  const section = document.querySelector('.home-reviews');
  const viewport = section?.querySelector('.review-viewport');
  const collage = viewport?.querySelector('.review-collage');
  const frames = [...(collage?.querySelectorAll('.review-photo-frame') || [])];
  if (frames.length !== 2 || !window.createReviewPhotoDots || !Element.prototype.animate ||
      !window.IntersectionObserver || !window.ResizeObserver) return;

  const reviews = [...collage.querySelectorAll('.review-card')];
  const photos = [...collage.querySelectorAll('.review-photo')];
  if (!reviews.length || !photos.length) return;
  const slots = frames.map(frame => ({frame, canvas: frame.querySelector('canvas'), photo: null}));
  let photoSlots = slots.slice(0, 1);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reviewFadeMs = 500;
  const wideScreen = matchMedia('(min-width: 1200px)');
  const range = (min, max) => min + Math.random() * (max - min);
  const px = n => n.toFixed(2) + 'px';
  const failedPhotos = new Set();

  let visible = false;
  let renderFailed = false;
  let stage;
  let layoutFrame = 0;
  let sizeKey = '';
  let activeReviews = [];
  let cardsOnRight = Math.random() < .5;
  let heldReview;
  let lastReviewPosition;
  let lastPhotoPosition;
  let lastPhoto;
  let sceneClosing = false;
  let nextArrival = 0;
  let animationFrame = 0;
  let timer = 0;
  let accumulated = 0;
  let started = null;

  function deck(items) {
    let pending = [];
    return (previous, exclude = []) => {
      if (!pending.length) {
        pending = items.filter(item => !failedPhotos.has(item));
        for (let i = pending.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pending[i], pending[j]] = [pending[j], pending[i]];
        }
      }
      const index = pending.findIndex(item => item !== previous && !exclude.includes(item));
      if (index >= 0) return pending.splice(index, 1)[0];
      const alternative = pending.findIndex(item => !exclude.includes(item));
      if (alternative >= 0) return pending.splice(alternative, 1)[0];
      return null;
    };
  }
  const nextPhoto = deck(photos);
  const nextReview = deck(reviews);

  function reviewWidth(item) {
    const long = item.querySelector('.review-body p + p');
    const w = stage.w;
    if (w < 500) return Math.round(w * (long ? .96 : .83));
    if (w < 800) return Math.round(Math.min(long ? 455 : 370, w * (long ? .61 : .51)));
    return Math.round(Math.min(long ? 480 : 404, w * (long ? .45 : .36)));
  }

  function randomPosition(w, h, previous) {
    // Vary the corner and its inset; leave a continuous field for a large photograph.
    const inset = stage.w < 500 ? .075 : .18;
    const edge = () => Math.random() < .5 ? range(0, inset) : range(1 - inset, 1);
    const candidate = () => ({x: edge() * Math.max(0, stage.w - w), y: edge() * Math.max(0, stage.h - h)});
    const a = candidate();
    if (!previous) return a;
    const b = candidate();
    const distance = pos => Math.hypot((pos.x + w / 2) / stage.w - previous.x, (pos.y + h / 2) / stage.h - previous.y);
    return distance(a) > distance(b) ? a : b;
  }

  function reviewPath(item, row) {
    const w = item.offsetWidth;
    const h = item.offsetHeight;
    const paired = row !== undefined;
    const halfHeight = (stage.h - 20) / 2;
    const dx = Math.min(stage.w - w, range(.045, .095) * stage.w, paired ? 46 : 120);
    const dy = Math.min((paired ? halfHeight : stage.h) - h, range(.05, .09) * stage.h, stage.w < 500 ? 34 : 75);
    let place;
    if (paired) {
      const inset = range(0, stage.w * .025);
      place = {
        x: cardsOnRight ? stage.w - w - dx - inset : inset,
        y: row * (halfHeight + 20) + range(0, Math.max(0, halfHeight - h - dy))
      };
    } else {
      place = randomPosition(w + dx, h + dy, lastReviewPosition);
    }
    const forwardX = Math.random() < .5;
    const forwardY = Math.random() < .5;
    const driftX = forwardX ? dx : -dx;
    const driftY = forwardY ? dy : -dy;
    lastReviewPosition = {x: (place.x + (w + dx) / 2) / stage.w, y: (place.y + (h + dy) / 2) / stage.h};
    item.style.setProperty('--item-x', px(place.x + (forwardX ? 0 : dx)));
    item.style.setProperty('--item-y', px(place.y + (forwardY ? 0 : dy)));
    return {reserve: {...place, w: w + dx, h: h + dy}, driftX, driftY};
  }

  function clearReviews() {
    for (const {item, animation} of activeReviews) {
      animation.onfinish = null;
      animation.cancel();
      item.removeAttribute('tabindex');
      item.removeAttribute('data-motion-slot');
    }
    heldReview = null;
    activeReviews = [];
  }

  // Adjacent edges stay separate. Only the four corners can tuck behind another item.
  function openAreas(areas, box) {
    const insetX = Math.min(130, box.w * .23);
    const insetY = Math.min(82, box.h * .23);
    const right = box.x + box.w;
    const bottom = box.y + box.h;
    const result = [];
    for (const area of areas) {
      const x2 = area.x + area.w;
      const y2 = area.y + area.h;
      if (box.x >= x2 || right <= area.x || box.y >= y2 || bottom <= area.y) {
        result.push(area);
        continue;
      }
      function add(x1, y1, endX, endY) {
        const x = Math.max(x1, area.x), y = Math.max(y1, area.y);
        const w = Math.min(x2, endX) - x, h = Math.min(y2, endY) - y;
        if (w > 0 && h > 0) result.push({x, y, w, h});
      }
      add(area.x, area.y, box.x - 6, y2);
      add(right + 6, area.y, x2, y2);
      add(area.x, area.y, x2, box.y - 6);
      add(area.x, bottom + 6, x2, y2);
      add(area.x, area.y, box.x + insetX, box.y + insetY);
      add(right - insetX, area.y, x2, box.y + insetY);
      add(area.x, bottom - insetY, box.x + insetX, y2);
      add(right - insetX, bottom - insetY, x2, y2);
    }
    return result;
  }

  function choosePhotoBox(ratio, otherBox) {
    const obstacles = activeReviews.map(review => review.reserve);
    if (otherBox) obstacles.push(otherBox);
    const areas = obstacles.reduce(openAreas, [stage]);
    const lead = !otherBox;
    const large = wideScreen.matches;
    const target = Math.min(stage.w * (large || stage.w < 500 ? .99 : .81), stage.h * ratio * (large ? .98 : .92));
    // An extra photograph can use leftover space on a large monitor. Never shrink the lead for it.
    const minimum = lead ? 2 : Math.max(300, stage.w * .24);
    let best;
    let bestScore = -1;
    for (const area of areas) {
      const maxWidth = Math.min(area.w, area.h * ratio, target);
      if (maxWidth < minimum) continue;
      for (let trial = 0; trial < 16; trial++) {
        const w = maxWidth * range(trial < 8 ? .94 : .72, trial < 8 ? 1 : .94);
        if (w < minimum) continue;
        const h = w / ratio;
        const fx = trial % 2 ? range(0, .16) : range(.84, 1);
        const fy = trial % 4 < 2 ? range(0, .16) : range(.84, 1);
        const x = area.x + fx * (area.w - w);
        const y = area.y + fy * (area.h - h);
        const box = {x, y, w, h};
        // Bound the overlap against both items so even the smaller image keeps its centre.
        if (obstacles.some(obstacle => {
          const across = Math.min(x + w, obstacle.x + obstacle.w) - Math.max(x, obstacle.x);
          const down = Math.min(y + h, obstacle.y + obstacle.h) - Math.max(y, obstacle.y);
          return across > 0 && down > 0 && (across > Math.min(w, obstacle.w) * .30 ||
            down > Math.min(h, obstacle.h) * .30);
        })) continue;
        const distance = lastPhotoPosition ? Math.hypot((x + w / 2) / stage.w - lastPhotoPosition.x,
          (y + h / 2) / stage.h - lastPhotoPosition.y) : 0;
        const score = w / target + range(0, .02) + distance * .025;
        if (score > bestScore) {
          best = box;
          bestScore = score;
        }
      }
    }
    return best;
  }

  function clearSlot(slot) {
    if (!slot.photo) return;
    slot.photo.item.removeAttribute('data-motion-slot');
    slot.frame.hidden = true;
    slot.frame.removeAttribute('data-photo-phase');
    slot.photo = null;
    if (nextArrival === Infinity) nextArrival = clock();
  }

  // One gallery clock stops when the section leaves the screen. Full photographs need no paint loop.
  const clock = () => accumulated + (started === null ? 0 : performance.now() - started);
  function cancelTick() {
    cancelAnimationFrame(animationFrame);
    clearTimeout(timer);
    animationFrame = timer = 0;
  }
  function queueTick() {
    if (!animationFrame && started !== null) animationFrame = requestAnimationFrame(tick);
  }

  function spawnPhoto(slot, now) {
    const other = slots.find(s => s !== slot)?.photo;
    const item = nextPhoto(lastPhoto, other ? [other.item] : []);
    if (!item) {
      if (other) nextArrival = Infinity;
      else fallback();
      return;
    }
    const ratio = Number(item.getAttribute('width')) / Number(item.getAttribute('height'));
    const box = choosePhotoBox(ratio, other?.box);
    if (!box) {
      if (other) nextArrival = Infinity;
      else fallback();
      return;
    }
    const gather = range(1850, 2350);
    const scatter = range(1850, 2400);
    const hold = range(4900, 6350);
    const photo = {item, box, gather, hold, scatter, born: null, draw: null};
    lastPhoto = item;
    lastPhotoPosition = {x: (box.x + box.w / 2) / stage.w, y: (box.y + box.h / 2) / stage.h};
    slot.photo = photo;
    // Erase the previous photograph before the frame reappears at a new position.
    slot.canvas.width = 1;
    slot.canvas.height = 1;
    slot.frame.style.setProperty('--item-x', px(box.x));
    slot.frame.style.setProperty('--item-y', px(box.y));
    slot.frame.style.setProperty('--item-width', px(box.w));
    slot.frame.style.setProperty('--item-height', px(box.h));
    slot.frame.dataset.photoPhase = 'loading';
    slot.frame.hidden = false;
    item.dataset.motionSlot = 'photo';
    item.loading = 'eager';
    item.decode().then(() => {
      if (slot.photo !== photo) return;
      try {
        photo.draw = window.createReviewPhotoDots(slot.canvas, item);
        photo.born = clock();
        photo.draw(0);
        queueTick();
      } catch {
        fallback();
      }
    }, () => {
      if (slot.photo !== photo) return;
      failedPhotos.add(item);
      clearSlot(slot);
      nextArrival = Math.min(nextArrival, clock());
      queueTick();
    });
    const interval = range(5100, 6450);
    // Leave room for a second photo to resolve in a longer desktop scene.
    const delay = photoSlots.length > 1 && !other ? Math.min(interval, activeReviews[0].duration * .45) : interval;
    nextArrival = now + delay;
  }

  function tick() {
    cancelTick();
    if (started === null || !activeReviews.length) return;
    const now = clock();
    let nextWake = Infinity;
    let transitioning = false;
    for (const slot of slots) {
      const photo = slot.photo;
      if (!photo?.draw) continue;
      const age = now - photo.born;
      const holdEnd = photo.gather + photo.hold;
      const end = holdEnd + photo.scatter;
      if (age >= end) {
        clearSlot(slot);
        continue;
      }
      const phase = age < photo.gather ? 'gather' : age < holdEnd ? 'hold' : 'scatter';
      try {
        if (phase === 'hold') {
          if (slot.frame.dataset.photoPhase !== 'hold') photo.draw(1);
          nextWake = Math.min(nextWake, photo.born + holdEnd);
        } else {
          const t = phase === 'gather' ? age / photo.gather : (end - age) / photo.scatter;
          photo.draw(Math.min(1, Math.max(0, t)));
          transitioning = true;
        }
        slot.frame.dataset.photoPhase = phase;
      } catch {
        fallback();
        return;
      }
    }
    if (sceneClosing && slots.every(slot => !slot.photo)) {
      showReviews(nextReview(activeReviews[0].item));
      return;
    }
    const free = photoSlots.find(slot => !slot.photo);
    if (free && !sceneClosing) {
      if (now >= nextArrival) {
        const review = activeReviews[0];
        const remaining = review.duration - review.animation.currentTime;
        // Let the current photo finish when a new one would barely start to appear.
        if (slots.some(slot => slot.photo) && review.animation.playState === 'running' && remaining < 3500) {
          nextArrival = now + Math.max(remaining, 100);
        } else {
          spawnPhoto(free, now);
        }
      }
      if (renderFailed) return;
      if (photoSlots.some(slot => !slot.photo)) nextWake = Math.min(nextWake, nextArrival);
    }
    if (transitioning) queueTick();
    else if (Number.isFinite(nextWake)) timer = setTimeout(queueTick, Math.max(16, nextWake - now));
  }

  function closeScene() {
    sceneClosing = true;
    // Finish the current dissolve from its actual opacity before placing the next scene.
    const now = clock();
    for (const slot of slots) {
      const photo = slot.photo;
      if (!photo) continue;
      if (!photo.draw) {
        clearSlot(slot);
        continue;
      }
      const age = Math.max(0, now - photo.born);
      const holdEnd = photo.gather + photo.hold;
      const progress = age < holdEnd ? Math.min(1, age / photo.gather) :
        Math.max(0, 1 - (age - holdEnd) / photo.scatter);
      photo.scatter = Math.min(photo.scatter, reviewFadeMs);
      photo.born = now - holdEnd - (1 - progress) * photo.scatter;
    }
    queueTick();
  }

  function syncReview() {
    if (sceneClosing) return;
    const focus = document.activeElement;
    const reading = heldReview || (viewport.contains(focus) && focus.matches(':focus-visible'));
    for (const {animation, duration} of activeReviews) {
      if (reading) {
        // Keep both cards legible when keyboard focus or a tap pauses the scene.
        const time = animation.currentTime || 0;
        animation.currentTime = Math.max(reviewFadeMs, Math.min(time, duration - reviewFadeMs));
      }
      if (reading || !visible || document.hidden) animation.pause();
      else if (animation.playState === 'paused') animation.play();
    }
  }

  function readingTime(item) {
    return item.querySelector('.review-body').textContent.trim().length < 120 ? 3000 : 6000;
  }

  function animateReview(item, duration, row) {
    item.dataset.motionSlot = row === 1 ? 'quote-second' : 'quote-main';
    item.tabIndex = 0;
    item.style.setProperty('--item-width', px(reviewWidth(item)));
    const {reserve, driftX, driftY} = reviewPath(item, row);
    const transform = fraction => 'translate(' + px(driftX * fraction) + ', ' + px(driftY * fraction) + ')';
    const fade = reviewFadeMs / duration;
    const animation = item.animate([
      {offset: 0, opacity: 0, transform: transform(0)},
      {offset: fade, opacity: 1, transform: transform(fade)},
      {offset: 1 - fade, opacity: 1, transform: transform(1 - fade)},
      {offset: 1, opacity: 0, transform: transform(1)},
    ], {duration, fill: 'both', easing: 'linear'});
    return {item, reserve, animation, duration};
  }

  function showReviews(first) {
    const previous = activeReviews.map(review => review.item);
    clearReviews();
    slots.forEach(clearSlot);
    const items = [first];
    const hold = readingTime(first);
    if (wideScreen.matches && reviews.length > 1) {
      // Pair pieces of similar length so each keeps its usual reading time.
      const others = reviews.filter(item => item !== first);
      const similar = others.filter(item => readingTime(item) === hold);
      const candidates = similar.length ? similar : others;
      const fresh = candidates.filter(item => !previous.includes(item));
      const pool = fresh.length ? fresh : candidates;
      items.push(pool[Math.floor(Math.random() * pool.length)]);
      cardsOnRight = !cardsOnRight;
    }
    const duration = Math.max(...items.map(readingTime)) + 2 * reviewFadeMs;
    activeReviews = items.map((item, i) => animateReview(item, duration, items.length > 1 ? i : undefined));
    sceneClosing = false;
    nextArrival = clock();
    activeReviews[0].animation.onfinish = closeScene;
    syncReview();
    queueTick();
  }

  function stop() {
    cancelTick();
    started = null;
    accumulated = 0;
    slots.forEach(clearSlot);
    clearReviews();
    section.removeAttribute('data-review-motion');
    viewport.style.removeProperty('--review-min-stage-height');
    sizeKey = '';
  }
  function fallback() {
    renderFailed = true;
    stop();
  }

  function syncPlayback() {
    if (activeReviews.length && visible && !document.hidden) {
      if (started === null) started = performance.now();
      queueTick();
    } else if (started !== null) {
      accumulated = clock();
      started = null;
      cancelTick();
    }
    syncReview();
  }

  function layout() {
    layoutFrame = 0;
    if (reduced.matches || renderFailed) {
      if (section.hasAttribute('data-review-motion')) stop();
      return;
    }
    if (!viewport.clientWidth) return;
    section.setAttribute('data-review-motion', '');
    stage = {x: 0, y: 0, w: collage.clientWidth, h: collage.clientHeight};
    const key = [stage.w, stage.h].join('/');
    if (key === sizeKey) return;
    photoSlots = stage.w >= 1600 ? slots : slots.slice(0, 1);
    let tallest = 0;
    for (const item of reviews) {
      item.dataset.motionSlot = 'quote-main';
      item.style.setProperty('--item-width', px(reviewWidth(item)));
      tallest = Math.max(tallest, item.offsetHeight);
      if (!activeReviews.some(review => review.item === item)) item.removeAttribute('data-motion-slot');
    }
    const padding = viewport.clientHeight - stage.h;
    const needed = padding + (wideScreen.matches ? tallest * 2 + 44 :
      stage.w < 500 ? tallest + stage.w * 1.25 + 18 :
      Math.max(tallest + 95, Math.min(stage.w * .72, 465)));
    viewport.style.setProperty('--review-min-stage-height', Math.ceil(needed) + 'px');
    stage.h = collage.clientHeight;
    if (stage.w < 1 || stage.h < 1) return;
    sizeKey = [stage.w, stage.h].join('/');
    const focused = activeReviews.find(review => review.item === document.activeElement);
    showReviews(focused?.item || activeReviews[0]?.item || nextReview());
    if (focused) focused.item.focus({preventScroll: true});
    syncPlayback();
  }
  function queueLayout() {
    if (!layoutFrame) layoutFrame = requestAnimationFrame(layout);
  }

  viewport.addEventListener('keydown', event => {
    if (!activeReviews.length || !['ArrowLeft', 'ArrowRight'].includes(event.key) ||
        event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const focused = activeReviews.find(review => review.item === event.target);
    const index = reviews.indexOf((focused || activeReviews[0]).item);
    const next = reviews[(index + step + reviews.length) % reviews.length];
    showReviews(next);
    next.focus({preventScroll: true});
    syncReview();
  });
  viewport.addEventListener('focusin', syncReview);
  viewport.addEventListener('focusout', () => requestAnimationFrame(syncReview));
  document.addEventListener('click', event => {
    if (!activeReviews.length || !event.detail) return;
    const item = event.target.closest('.review-card[data-motion-slot]');
    heldReview = item && heldReview !== item ? item : null;
    syncReview();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(viewport);
  new ResizeObserver(queueLayout).observe(viewport);
  window.addEventListener('resize', queueLayout);
  window.addEventListener('pageshow', queueLayout);
  document.addEventListener('visibilitychange', syncPlayback);
  reduced.addEventListener('change', queueLayout);
  document.fonts.ready.then(() => { sizeKey = ''; queueLayout(); });
  layout();
})();
