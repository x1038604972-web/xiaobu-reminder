(() => {
  const active = new WeakMap();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const speechAnimations = new WeakMap();
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
  const catchphrases = {
    'zh-CN':{full:'咕咕嘎嘎',short:['咕咕','嘎嘎','咕嘎','咕','嘎'],comma:'，',start:/^(?:(?:咕咕嘎嘎|咕咕|嘎嘎|咕嘎|咕|嘎)[，,、！!：:。？?]\s*)+/u},
    ko:{full:'꾸꾸꽥꽥',short:['꾸꾸','꽥꽥','꾸꽥','꾸','꽥'],comma:', ',start:/^(?:(?:꾸꾸꽥꽥|꾸꾸|꽥꽥|꾸꽥|꾸|꽥)[,.!?:]\s*)+/u},
    ja:{full:'クークーガーガー',short:['クークー','ガーガー','クーガー','クー','ガー'],comma:'、',start:/^(?:(?:クークーガーガー|クークー|ガーガー|クーガー|クー|ガー)[、。！!？?]\s*)+/u},
    en:{full:'Coo-coo quack-quack',short:['Coo-coo','Quack-quack','Coo-quack','Coo','Quack'],comma:', ',start:/^(?:(?:coo-coo quack-quack|coo-coo|quack-quack|coo-quack|coo|quack)[,.!?:]\s*)+/iu},
    ru:{full:'Ку-ку кря-кря',short:['Ку-ку','Кря-кря','Ку-кря','Ку','Кря'],comma:', ',start:/^(?:(?:ку-ку кря-кря|ку-ку|кря-кря|ку-кря|ку|кря)[,.!?:]\s*)+/iu},
  };
  const sentenceBreak = /((?:[。！？!?；;]+|…{2,}|\.(?=\s|$))[」』”’）)]*[ \t]*(?:\r?\n[ \t]*)*|(?:\r?\n[ \t]*)+)/u;
  const listItem = /^(?:[-*•‣·]\s*|\d+(?:[.)]\s+|、\s*))/u;

  function formatSpeech(text, locale='zh-CN', {shortLine=false}={}) {
    const original = String(text ?? '');
    const style=catchphrases[locale];
    if(!style)return original;
    const {full,short,comma,start}=style;
    const body = original.trim().replace(start, '');
    if (!body) return original;

    const parts = body.split(sentenceBreak);
    const sentences = parts.filter((part, index) => index % 2 === 0 && part.trim() && !listItem.test(part.trimStart()));
    const long = !shortLine && (body.replace(/\s/g, '').length >= 38 || sentences.length >= 3);
    if (!long) {
      const index = Math.floor(Math.random() * (short.length + 1));
      return `${short[index] ?? full}${comma}${body}`;
    }

    if (sentences.length === 1) {
      const pause = parts[0].match(/^([\s\S]{15,}?[，,][ \t]*)([\s\S]{7,})$/u);
      if (pause) parts.splice(0, 1, pause[1], '', pause[2]);
    }
    let previous = full;
    return parts.map((part, index) => {
      if (index === 0) return `${full}${comma}${part}`;
      if (index % 2 || !part.trim() || listItem.test(part.trimStart())) return part;
      const choices = short.filter(word => word !== previous);
      previous = choices[Math.floor(Math.random() * choices.length)];
      return `${previous}${comma}${part.replace(start, '')}`;
    }).join('');
  }

  function typeSpeech(line, text, { delay=42, onComplete } = {}) {
    speechAnimations.get(line)?.stop();
    const letters = segmenter ? Array.from(segmenter.segment(text), part=>part.segment) : Array.from(text);
    if (reducedMotion.matches || document.hidden || letters.length < 2) {
      line.textContent=text;
      onComplete?.();
      return null;
    }

    const visible = document.createTextNode(letters[0]);
    const pending = document.createElement('span');
    pending.className='xiaobu-speech-unspoken';
    pending.setAttribute('aria-hidden','true');
    pending.textContent=letters.slice(1).join('');
    line.replaceChildren(visible,pending);
    line.setAttribute('aria-busy','true');
    const started=performance.now();
    const interval=Math.min(delay,2600/(letters.length-1));
    let shown=1;
    let frame;

    function settle(complete) {
      if(speechAnimations.get(line)!==animation) return;
      cancelAnimationFrame(frame);
      speechAnimations.delete(line);
      line.removeAttribute('aria-busy');
      if(visible.parentNode!==line) return;
      line.textContent=text;
      if(complete) onComplete?.();
    }
    function tick(now) {
      if(!line.isConnected || visible.parentNode!==line) {
        settle(false);
        return;
      }
      const count=Math.min(letters.length,Math.max(1,1+Math.floor((now-started)/interval)));
      if(reducedMotion.matches || count===letters.length) {
        settle(true);
        return;
      }
      if(count!==shown) {
        visible.data=letters.slice(0,count).join('');
        pending.textContent=letters.slice(count).join('');
        shown=count;
      }
      frame=requestAnimationFrame(tick);
    }
    const animation={ stop:()=>settle(false) };
    speechAnimations.set(line,animation);
    frame=requestAnimationFrame(tick);
    return ()=>settle(true);
  }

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

  function drawFullBody(ctx, image, amount) {
    ctx.clearRect(0, 0, 200, 200);
    ctx.save();
    ctx.translate(200, 0);
    ctx.scale(-200 / image.width, 200 / image.height);
    ctx.drawImage(image, 0, 0);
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
    root.querySelectorAll('[data-reminder-dialogue]').forEach(line=>speechAnimations.get(line)?.stop());
  }

  async function play(root) {
    if (!root) return;
    stop(root);
    root.querySelectorAll('[data-reminder-dialogue]').forEach(line=>typeSpeech(line,line.textContent,{delay:52}));
    const portrait = root.querySelector('.penguin-speaker, [data-penguin-full-body]');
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
    const render = portrait.hasAttribute('data-penguin-full-body') ? drawFullBody : draw;
    scene.draw = amount => render(ctx, image, amount);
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
  window.xiaobuSpeech = { type:typeSpeech, stop:line=>speechAnimations.get(line)?.stop(), format:formatSpeech };
})();
