(() => {
  const cell = 192;
  const stepTime = 0.45;
  const walkStart = 0.25;
  const walkEnd = walkStart + 5 * stepTime;
  const landed = 2.88;
  const duration = 3.15;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const footprint = new Path2D('M-6 0C-6-2-4-4-2-4C-1-4 0-5 1-5C3-5 3-3 4-2C5-2 6-1 6 1C6 3 2 4-1 3C-4 4-6 2-6 0Z');
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);

  window.playXiaobuBoot = async (splash, reserveTime) => {
    if (motion.matches || document.hidden) return;
    const canvas = splash.querySelector('.boot-walk');
    const mark = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const sprites = new Image();
    sprites.src = canvas.dataset.sprites;
    try {
      await sprites.decode();
    } catch {
      return;
    }
    if (motion.matches || document.hidden || !reserveTime(duration * 1000)) return;

    function draw(time) {
      const size = mark.clientWidth;
      const unit = size / 154;
      const width = Math.min(splash.clientWidth, 402 * unit);
      const height = 160 * unit;
      const pixelRatio = Math.min(devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
      }
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const center = width / 2;
      const travel = Math.min(135 * unit, Math.max(0, center - size * 0.35));
      const start = center - travel;
      const ground = size * 352 / 384;
      ctx.fillStyle = '#ae9263';
      for (let i = 0; i < 5; i++) {
        const age = time - (walkStart + (i + 0.7) * stepTime);
        if (age < 0 || age > 0.84) continue;
        const firstSide = i % 2 === 0;
        ctx.save();
        ctx.globalAlpha = 0.63 * clamp(age / 0.08) * (1 - ease(clamp((age - 0.43) / 0.41)));
        ctx.translate(start + (9 + i * 24) * travel / 135, ground + (firstSide ? -1 : 7) * unit);
        ctx.rotate(firstSide ? -0.12 : 0.18);
        ctx.scale(unit, unit);
        ctx.fill(footprint);
        ctx.restore();
      }

      if (time < landed) {
        const frame = Math.min(57, Math.floor(time * 20));
        const x = start + travel * clamp((time - walkStart) / (walkEnd - walkStart));
        ctx.drawImage(sprites, (frame % 8) * cell, Math.floor(frame / 8) * cell, cell, cell,
          x - size / 2, 0, size, size);
      } else {
        splash.classList.add('walk-landed');
      }
      splash.style.setProperty('--boot-orbit-opacity', ease(clamp((time - 2.4) / 0.48)));
      splash.style.setProperty('--boot-word-opacity', ease(clamp((time - 2.47) / 0.47)));
    }

    const startTime = performance.now();
    splash.classList.add('walk-playing');
    canvas.hidden = false;
    function tick(timestamp) {
      const elapsed = Math.max(0, (timestamp - startTime) / 1000);
      if (elapsed >= duration || motion.matches || splash.classList.contains('off')) {
        canvas.hidden = true;
        splash.classList.remove('walk-playing', 'walk-landed');
        return;
      }
      draw(elapsed);
      requestAnimationFrame(tick);
    }
    tick(startTime);
  };
})();
