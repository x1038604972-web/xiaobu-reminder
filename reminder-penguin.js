(() => {
  const active = new WeakMap();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const headMask = new Path2D('M101 27H299V204H121C125 184 133 158 136 140C137 123 129 107 128 97L101 87Z');
  const ink = '#120d0a';
  const gold = '#eea309';
  const beats = [
    [0,0],[90,.85],[155,.82],[237,.12],[313,.9],[378,.88],[469,0],
    [510,.64],[588,.62],[675,0],[753,.85],[830,.84],[921,0],
    [1015,.67],[1095,.64],[1190,0],[1270,.87],[1350,.82],[1440,0],
    [1525,.68],[1600,.62],[1690,0],[1755,.72],[1825,.66],[1915,0]
  ];
  let spritePromise;

  function loadSprite() {
    if (!spritePromise) {
      spritePromise = new Promise(resolve => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => {
          spritePromise = undefined;
          resolve(null);
        };
        image.src = 'xiaobu-penguin.png';
      });
    }
    return spritePromise;
  }

  function drawBill(ctx, amount) {
    if (amount < .018) return;
    const tipX = 122 + 4 * amount;
    const tipY = 56 + 23 * amount;
    const bendY = 80 + 12 * amount;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.moveTo(117, 52);
    ctx.bezierCurveTo(127, 57, 143, 66, 156, 75);
    ctx.bezierCurveTo(163, 78, 161, 88, 154, bendY);
    ctx.bezierCurveTo(140, bendY + 1, tipX + 3, tipY + 7, tipX, tipY);
    ctx.closePath();
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tipX - 1, tipY);
    ctx.bezierCurveTo(tipX + 8, tipY + 2, 143, bendY - 3, 154, bendY - 4);
    ctx.bezierCurveTo(151, bendY + 3, 146, bendY + 6, 141, bendY + 4);
    ctx.bezierCurveTo(132, bendY + 2, tipX - 2, tipY + 8, tipX - 1, tipY);
    ctx.closePath();
    ctx.fillStyle = gold;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fill();
  }

  function draw(ctx, image, amount) {
    ctx.clearRect(0, 0, 200, 200);
    ctx.save();
    ctx.translate(100 + 194 * 1.07, 15 - 35 * 1.07 - 2 * amount);
    ctx.scale(-1.07, 1.07);
    ctx.save();
    ctx.clip(headMask);
    ctx.drawImage(image, 0, 0);
    ctx.restore();
    drawBill(ctx, amount);
    ctx.restore();
  }

  function stop(root) {
    if (!root) return;
    const scene = active.get(root);
    if (scene) {
      cancelAnimationFrame(scene.frame);
      scene.draw?.(0);
      active.delete(root);
    }
    root.classList.remove('penguin-speaking');
  }

  async function play(root) {
    if (!root) return;
    stop(root);
    const portrait = root.querySelector('.penguin-speaker');
    if (!portrait) return;
    const scene = {frame: 0};
    active.set(root, scene);
    const image = await loadSprite();
    if (active.get(root) !== scene || !portrait.isConnected) return;
    if (!image) {
      stop(root);
      return;
    }
    let canvas = portrait.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = canvas.height = 200;
      portrait.append(canvas);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      stop(root);
      return;
    }
    scene.draw = amount => draw(ctx, image, amount);
    scene.draw(0);
    portrait.classList.add('penguin-portrait-ready');
    if (reducedMotion.matches || document.hidden) {
      stop(root);
      return;
    }

    root.classList.add('penguin-speaking');
    const started = performance.now();
    let next = 1;
    function tick(now) {
      const elapsed = now - started;
      if (elapsed >= beats[beats.length - 1][0] || !portrait.isConnected ||
          reducedMotion.matches || document.hidden) {
        stop(root);
        return;
      }
      while (elapsed > beats[next][0]) next++;
      const [from, closed] = beats[next - 1];
      const [to, opened] = beats[next];
      const progress = Math.max(0, (elapsed - from) / (to - from));
      const weight = progress * progress * (3 - 2 * progress);
      scene.draw(closed + (opened - closed) * weight);
      scene.frame = requestAnimationFrame(tick);
    }
    scene.frame = requestAnimationFrame(tick);
  }

  window.xiaobuPenguinReminder = {play, stop};
})();
