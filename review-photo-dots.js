(() => {
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  const mix = (a, b, amount) => a + (b - a) * amount;

  function randomForPhoto(image) {
    const name = (image.currentSrc || image.src).split('/').pop();
    let seed = 2166136261;
    for (let i = 0; i < name.length; i++) seed = Math.imul(seed ^ name.charCodeAt(i), 16777619);
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function noiseLayer(width, height, spacing, random) {
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const values = Float32Array.from({length: cols * rows}, random);
    return (x, y) => {
      const gx = x / spacing;
      const gy = y / spacing;
      const left = Math.floor(gx);
      const top = Math.floor(gy);
      const position = top * cols + left;
      const across = smooth(gx - left);
      return mix(
        mix(values[position], values[position + 1], across),
        mix(values[position + cols], values[position + cols + 1], across),
        smooth(gy - top)
      );
    };
  }

  function createMist(width, height, image) {
    const mask = document.createElement('canvas');
    // One grain spans roughly 1.35 CSS pixels, independent of screen density.
    mask.width = Math.max(1, Math.ceil(width / 1.35));
    mask.height = Math.max(1, Math.ceil(height / 1.35));
    const context = mask.getContext('2d');
    const pixels = context.createImageData(mask.width, mask.height);
    const onset = new Uint8Array(mask.width * mask.height);
    const alpha = new Uint8ClampedArray(256);
    const random = randomForPhoto(image);
    const shorter = Math.min(mask.width, mask.height);
    const wide = noiseLayer(mask.width, mask.height, Math.max(8, shorter * .34), random);
    const fine = noiseLayer(mask.width, mask.height, Math.max(4, shorter * .12), random);
    const feather = Math.max(1, shorter * .15);

    for (let y = 0; y < mask.height; y++) {
      for (let x = 0; x < mask.width; x++) {
        const edge = Math.min(x, y, mask.width - 1 - x, mask.height - 1 - y);
        const veil = 1 - smooth(Math.min(1, edge / feather));
        // Broad pockets of mist resolve at different times. Individual grains
        // stay anchored so the transitions do not sparkle or flicker.
        const threshold = wide(x, y) * .37 + fine(x, y) * .16 + random() * .32 + veil * .19;
        onset[y * mask.width + x] = Math.round(255 * threshold);
      }
    }

    return function paint(contextOut, progress, outputWidth, outputHeight) {
      const time = progress + .09 * Math.sin(progress * Math.PI * 2);
      for (let i = 0; i < alpha.length; i++) {
        alpha[i] = 255 * smooth(clamp((1.27 * time - i / 255) / .27));
      }
      const data = pixels.data;
      for (let i = 0, a = 3; i < onset.length; i++, a += 4) data[a] = alpha[onset[i]];
      context.putImageData(pixels, 0, 0);
      // Compose with a generated alpha mask only. Local files and remote photos
      // work without ever reading pixels from the photograph.
      contextOut.globalCompositeOperation = 'destination-in';
      contextOut.drawImage(mask, 0, 0, outputWidth, outputHeight);
      contextOut.globalCompositeOperation = 'source-over';
    };
  }

  window.createReviewPhotoDots = function createReviewPhotoDots(canvas, image) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('A 2D canvas is required for photo mist.');
    let mist;
    let width = 0;
    let height = 0;
    let lastProgress;

    return function draw(progress) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const t = clamp(progress);
      const displayDensity = window.devicePixelRatio || 1;
      const density = t === 1 ? displayDensity : Math.min(displayDensity, 1.25);
      const pixelWidth = Math.max(1, Math.round(w * density));
      const pixelHeight = Math.max(1, Math.round(h * density));
      if (w !== width || h !== height) {
        width = w;
        height = h;
        mist = undefined;
        lastProgress = undefined;
      }
      if (pixelWidth !== canvas.width || pixelHeight !== canvas.height) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        lastProgress = undefined;
      }
      if (t === lastProgress) return;
      lastProgress = t;
      context.clearRect(0, 0, pixelWidth, pixelHeight);
      if (t === 0) return;
      context.drawImage(image, 0, 0, pixelWidth, pixelHeight);
      if (t === 1) return;
      if (!mist) mist = createMist(width, height, image);
      mist(context, t, pixelWidth, pixelHeight);
    };
  };
})();
