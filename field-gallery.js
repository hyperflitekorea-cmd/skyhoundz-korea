(() => {
  const drawing = document.querySelector('#home-field-gallery .field-contours');
  if (!drawing) return;

  const section = drawing.closest('.home-reviews');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const turn = Math.PI * 2;
  // Separate trajectories enter and leave through different edges of the panel.
  const routes = [
    { seconds: 9, points: [[-220, 36], [40, 83], [159, 210], [261, 159], [219, 12], [292, -250]] },
    { seconds: 12, points: [[-230, 398], [82, 337], [237, 397], [376, 338], [441, 136], [623, -210]] },
    { seconds: 11, points: [[484, -260], [689, 56], [880, 138], [933, 292], [833, 371], [901, 457], [1260, 408]] },
    { seconds: 8.5, points: [[-220, 724], [1, 584], [163, 500], [389, 516], [572, 435], [662, 215], [809, -260]] },
    { seconds: 13, points: [[-210, 841], [115, 874], [263, 717], [413, 667], [570, 768], [533, 964], [640, 1210]] },
    { seconds: 10, points: [[75, 1250], [196, 975], [372, 894], [599, 922], [837, 789], [970, 573], [1240, 602]] },
    { seconds: 14, points: [[693, 1220], [726, 984], [873, 945], [959, 1020], [1240, 1126]] },
    { seconds: 9.7, points: [[1260, 235], [1088, 219], [977, 72], [837, 11], [768, -220]] }
  ];
  // The contours stretch to the section; outside this viewport one unit is one CSS pixel.
  drawing.removeAttribute('viewBox');
  const contours = document.createElementNS(ns, 'svg');
  contours.setAttribute('class', 'field-lines');
  contours.setAttribute('viewBox', '0 0 1000 1000');
  contours.setAttribute('preserveAspectRatio', 'none');

  function outline(route, routeIndex, angle) {
    const phase = routeIndex * 1.71;
    const time = routeIndex % 2 ? -angle : angle;
    const points = route.map(([x, y], i) => {
      if (i === 0 || i === route.length - 1) return [x, y];
      return [
        x + 63 * Math.sin(time + phase + i * .85) + 24 * Math.sin(2 * time + i * .42),
        y + 80 * Math.cos(time - phase - i * .62) + 22 * Math.sin(2 * time + phase + i)
      ];
    });

    // A smooth open spline through the moving knots; endpoints stay off canvas.
    let d = 'M' + points[0].join(' ');
    for (let i = 0; i < points.length - 1; i++) {
      const start = points[i];
      const end = points[i + 1];
      const prev = points[Math.max(i - 1, 0)];
      const next = points[Math.min(i + 2, points.length - 1)];
      const c1 = start.map((v, axis) => (v + (end[axis] - prev[axis]) / 6).toFixed(1));
      const c2 = end.map((v, axis) => (v - (next[axis] - start[axis]) / 6).toFixed(1));
      d += 'C' + c1.join(' ') + ' ' + c2.join(' ') + ' ' + end.map(v => v.toFixed(1)).join(' ');
    }
    return d;
  }

  const curves = document.createElementNS(ns, 'defs');
  const lines = document.createElementNS(ns, 'g');
  lines.setAttribute('class', 'field-line-base');
  const sweeps = [];
  const frames = 20;
  routes.forEach(({seconds, points}, index) => {
    const path = document.createElementNS(ns, 'path');
    path.id = 'field-contour-' + index;
    path.setAttribute('pathLength', '100');
    const shapes = Array.from({length: frames}, (_, i) => outline(points, index, turn * i / frames));
    path.setAttribute('d', shapes[0]);
    const morph = document.createElementNS(ns, 'animate');
    morph.setAttribute('attributeName', 'd');
    morph.setAttribute('values', [...shapes, shapes[0]].join(';'));
    morph.setAttribute('dur', seconds + 's');
    morph.setAttribute('repeatCount', 'indefinite');
    path.append(morph);
    curves.append(path);
    const line = document.createElementNS(ns, 'use');
    line.setAttribute('href', '#' + path.id);
    lines.append(line);

    // Both strokes follow the same live curve, including its animated bends.
    const sweep = document.createElementNS(ns, 'g');
    sweep.setAttribute('class', 'field-line-sweep');
    for (const part of ['trail', 'tip']) {
      const highlight = document.createElementNS(ns, 'use');
      highlight.setAttribute('href', '#' + path.id);
      highlight.setAttribute('class', 'field-line-' + part);
      sweep.append(highlight);
    }
    sweeps.push(sweep);
  });
  contours.append(curves, lines, ...sweeps);
  drawing.append(contours);

  let remainingCounts = [];
  let previousGroup = [];
  const activeSweeps = new Set();

  function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function startSweepGroup(restMs) {
    if (!remainingCounts.length) remainingCounts = [2, 3, 4];
    const count = pick(remainingCounts.filter(n => n !== previousGroup.length));
    remainingCounts = remainingCounts.filter(n => n !== count);
    const available = sweeps.filter(sweep => !previousGroup.includes(sweep));
    previousGroup = [];
    // CSS pauses the shared rest and the individual starts when the gallery is off screen.
    let delay = restMs;
    for (let i = 0; i < count; i++) {
      const sweep = available.splice(Math.floor(Math.random() * available.length), 1)[0];
      sweep.style.setProperty('--sweep-delay', Math.round(delay) + 'ms');
      sweep.classList.add('is-passing');
      activeSweeps.add(sweep);
      previousGroup.push(sweep);
      delay += 450 + Math.random() * 350;
    }
  }

  contours.addEventListener('animationend', event => {
    if (event.animationName !== 'field-line-pass' || !activeSweeps.delete(event.target)) return;
    event.target.classList.remove('is-passing');
    if (!activeSweeps.size && !reducedMotion.matches) startSweepGroup(1000 + Math.random() * 2000);
  });

  const snow = document.createElementNS(ns, 'g');
  snow.setAttribute('class', 'field-snow');
  // Interleave depths so the shorter mobile subset also contains nearby flakes.
  const snowLayers = [
    { radius: 1.1, spread: .8, seconds: 44, opacity: .68 },
    { radius: 2.3, spread: 1.2, seconds: 36, opacity: .86 },
    { radius: 4.5, spread: 2.2, seconds: 30, opacity: .93 }
  ];
  const depthOrder = [0, 1, 2, 0, 1];
  const startX = Math.random();
  const startY = Math.random();
  for (let i = 0; i < 72; i++) {
    const flake = document.createElementNS(ns, 'circle');
    const layer = snowLayers[depthOrder[i % depthOrder.length]];
    const seconds = layer.seconds + Math.random() * 7;
    const drift = (Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 18);
    // Spread initial positions across the scene, including on the very first frame.
    const x = (startX + i * .755 + Math.random() * .06) % 1;
    const y = (startY + i * .57 + Math.random() * .06) % 1;
    flake.setAttribute('cx', (100 * x).toFixed(2) + '%');
    flake.setAttribute('cy', (100 * y).toFixed(2) + '%');
    flake.setAttribute('r', (layer.radius + Math.random() * layer.spread).toFixed(2));
    flake.setAttribute('opacity', layer.opacity);
    if (layer.radius > 2) flake.setAttribute('fill', 'url(#field-snow-soft)');
    flake.style.setProperty('--snow-wind', drift.toFixed(1) + 'px');
    flake.style.animationDuration = seconds.toFixed(2) + 's';
    flake.style.animationDelay = (-y * seconds).toFixed(2) + 's';
    snow.append(flake);
  }
  drawing.append(snow);

  let onScreen = false;
  function updatePlayback() {
    const visible = onScreen && !document.hidden;
    section.toggleAttribute('data-in-view', visible);
    if (visible && !reducedMotion.matches) {
      contours.unpauseAnimations();
      if (!activeSweeps.size) startSweepGroup(350);
    } else {
      contours.pauseAnimations();
      if (reducedMotion.matches) {
        for (const sweep of activeSweeps) sweep.classList.remove('is-passing');
        activeSweeps.clear();
      }
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updatePlayback();
  });
  observer.observe(drawing);
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
})();
