import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1280;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#090b0e';
    ctx.fillRect(0, 0, width, height);

    const text = (value: string, x: number, y: number, size: number, color = '#d5d9de', font = '400') => {
      ctx.font = `${font} ${size}px "Spline Sans Mono", monospace`;
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(value, x, y);
    };

    ctx.fillStyle = '#101317';
    ctx.fillRect(0, 0, width, 54);
    ctx.fillStyle = '#858b93';
    ctx.beginPath();
    ctx.arc(32, 27, 5, 0, Math.PI * 2);
    ctx.arc(51, 27, 5, 0, Math.PI * 2);
    ctx.arc(70, 27, 5, 0, Math.PI * 2);
    ctx.fill();
    text('PRASHANT / AI LAB', 105, 27, 14, '#e1e4e8', '600');
    text('workspace   /   notebook-01', 935, 27, 12, '#89919a');
    ctx.fillStyle = '#252b32';
    ctx.fillRect(0, 54, width, 1);

    ctx.fillStyle = '#0d1013';
    ctx.fillRect(0, 55, 74, height - 55);
    ctx.fillStyle = '#b7c1cc';
    ctx.fillRect(0, 92, 2, 32);
    ['⌂', '⌘', '◉', '◇', '＋'].forEach((icon, index) => {
      text(icon, 28, 108 + index * 58, 18, index === 1 ? '#e1e5e9' : '#69717b');
    });

    const editor = { x: 92, y: 82, w: 690, h: 656 };
    drawRoundedRect(ctx, editor.x, editor.y, editor.w, editor.h, 10);
    ctx.fillStyle = '#0d1014';
    ctx.fill();
    ctx.strokeStyle = '#252b31';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#14181d';
    ctx.fillRect(editor.x, editor.y, editor.w, 42);
    text('model_experiment.py', editor.x + 20, editor.y + 21, 12, '#c6ccd3');
    text('main.py', editor.x + 197, editor.y + 21, 11, '#747d87');
    ctx.fillStyle = '#242a31';
    ctx.fillRect(editor.x, editor.y + 42, editor.w, 1);

    const code = [
      ['01', '#95a0ab', 'import', '#d2d8de', ' torch'],
      ['02', '#95a0ab', 'from', '#d2d8de', ' sklearn.model_selection'],
      ['03', '#78828d', ''],
      ['04', '#d2d8de', 'class', '#a8bdcf', ' LearningModel:'],
      ['05', '#78828d', '    # explore patterns, learn from data'],
      ['06', '#d2d8de', '    def', '#a8bdcf', ' __init__(self, features):'],
      ['07', '#d2d8de', '        self.features = features'],
      ['08', '#78828d', ''],
      ['09', '#d2d8de', '    def', '#a8bdcf', ' train(self, samples):'],
      ['10', '#d2d8de', '        model = torch.nn.Sequential('],
      ['11', '#d2d8de', '            torch.nn.Linear(64, 32),'],
      ['12', '#d2d8de', '            torch.nn.ReLU(),'],
      ['13', '#d2d8de', '            torch.nn.Linear(32, 1)'],
      ['14', '#d2d8de', '        )'],
      ['15', '#78828d', ''],
      ['16', '#d2d8de', '        return', '#b9c9b4', ' model.fit(samples)'],
      ['17', '#78828d', ''],
      ['18', '#8795a3', '>>> experiment.run(epochs=100)'],
    ];
    code.forEach((line, index) => {
      const y = editor.y + 78 + index * 29;
      text(line[0], editor.x + 19, y, 11, '#505862');
      text(line[2], editor.x + 64, y, 13, line[1]);
      if (line[4]) text(line[4], editor.x + 64 + ctx.measureText(line[2]).width, y, 13, line[3]);
    });
    ctx.fillStyle = 'rgba(188, 202, 215, .035)';
    ctx.fillRect(editor.x + 54, editor.y + 77 + 15 * 29, editor.w - 75, 28);
    ctx.fillStyle = '#aeb7c0';
    ctx.fillRect(editor.x + 401, editor.y + 77 + 15 * 29, 2, 18);

    const panel = { x: 806, y: 82, w: 386, h: 278 };
    drawRoundedRect(ctx, panel.x, panel.y, panel.w, panel.h, 10);
    ctx.fillStyle = '#0d1014';
    ctx.fill();
    ctx.strokeStyle = '#252b31';
    ctx.stroke();
    text('MODEL / TRAINING SIGNAL', panel.x + 20, panel.y + 26, 11, '#9ca5ae', '600');
    text('validation loss', panel.x + 20, panel.y + 60, 11, '#727c86');
    text('0.084', panel.x + panel.w - 75, panel.y + 60, 14, '#e1e4e7');
    ctx.strokeStyle = '#353c44';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const y = panel.y + 106 + i * 36;
      ctx.beginPath();
      ctx.moveTo(panel.x + 22, y);
      ctx.lineTo(panel.x + panel.w - 18, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(panel.x + 25, panel.y + 229);
    [[55, 205], [93, 191], [130, 195], [168, 157], [207, 165], [245, 127], [282, 137], [328, 102]].forEach(([x, y]) => ctx.lineTo(panel.x + x, panel.y + y));
    ctx.strokeStyle = '#c4ccd4';
    ctx.lineWidth = 3;
    ctx.stroke();
    text('EPOCH 01', panel.x + 20, panel.y + 257, 9, '#717982');
    text('EPOCH 100', panel.x + panel.w - 98, panel.y + 257, 9, '#717982');

    const insight = { x: 806, y: 378, w: 386, h: 360 };
    drawRoundedRect(ctx, insight.x, insight.y, insight.w, insight.h, 10);
    ctx.fillStyle = '#0d1014';
    ctx.fill();
    ctx.strokeStyle = '#252b31';
    ctx.stroke();
    text('EXPLORATION / EMBEDDINGS', insight.x + 20, insight.y + 28, 11, '#9ca5ae', '600');
    text('feature space', insight.x + 20, insight.y + 60, 11, '#727c86');
    const nodes = [
      [55, 143], [55, 220], [55, 292], [153, 125], [153, 184],
      [153, 248], [153, 310], [264, 170], [264, 255], [330, 212],
    ];
    const links = [[0,3],[0,4],[1,3],[1,4],[1,5],[2,5],[2,6],[3,7],[4,7],[4,8],[5,7],[5,8],[6,8],[7,9],[8,9]];
    ctx.strokeStyle = 'rgba(179, 193, 207, .24)';
    ctx.lineWidth = 1.5;
    links.forEach(([from, to]) => {
      ctx.beginPath();
      ctx.moveTo(insight.x + nodes[from][0], insight.y + nodes[from][1]);
      ctx.lineTo(insight.x + nodes[to][0], insight.y + nodes[to][1]);
      ctx.stroke();
    });
    nodes.forEach(([x, y], index) => {
      ctx.beginPath();
      ctx.arc(insight.x + x, insight.y + y, index === 9 ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = index === 9 ? '#d9e0e7' : '#8593a0';
      ctx.fill();
    });
    text('INPUT LAYER', insight.x + 20, insight.y + 335, 9, '#717982');
    text('HIDDEN LAYERS', insight.x + 130, insight.y + 335, 9, '#717982');
    text('OUTPUT', insight.x + 300, insight.y + 335, 9, '#717982');
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createKeyboardTexture(
  maxAnisotropy: number
): { colorMap: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const width = 1024;
  const height = 440;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d');

  const emCanvas = document.createElement('canvas');
  emCanvas.width = width;
  emCanvas.height = height;
  const eCtx = emCanvas.getContext('2d');

  if (ctx && eCtx) {
    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(0, 0, width, height);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, width, height);

    // Side speaker grilles
    ctx.fillStyle = '#050505';
    for (let side = 0; side < 2; side++) {
      const startX = side === 0 ? 22 : width - 92;
      for (let r = 0; r < 24; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.beginPath();
          ctx.arc(startX + c * 12, 34 + r * 15, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const kbX = 112;
    const kbY = 24;
    const kbW = width - 224;
    const kbH = height - 48;
    drawRoundedRect(ctx, kbX - 10, kbY - 10, kbW + 20, kbH + 20, 12);
    ctx.fillStyle = '#070707';
    ctx.fill();

    const rows = [
      { h: 36, keys: 14, widths: Array(14).fill(1) },
      { h: 56, keys: 14, widths: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.55] },
      { h: 56, keys: 14, widths: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.05] },
      { h: 56, keys: 13, widths: [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8] },
      { h: 56, keys: 12, widths: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35] },
      { h: 56, keys: 9, widths: [1.1, 1.1, 1.1, 1.4, 5.2, 1.4, 1, 1.1, 1] },
    ];

    const gap = 8;
    let curY = kbY;

    rows.forEach((row) => {
      const totalUnits = row.widths.reduce((a, b) => a + b, 0);
      const availW = kbW - gap * (row.widths.length - 1);
      const unitW = availW / totalUnits;
      let curX = kbX;

      row.widths.forEach((units) => {
        const kw = units * unitW;
        // Subtle red backlight halo around key edge
        drawRoundedRect(eCtx, curX - 1.5, curY - 1.5, kw + 3, row.h + 3, 7);
        eCtx.fillStyle = 'rgba(229, 9, 20, 0.32)';
        eCtx.fill();

        // Dark matte carbon keycap body
        drawRoundedRect(ctx, curX, curY, kw, row.h, 6);
        const keyGrad = ctx.createLinearGradient(curX, curY, curX, curY + row.h);
        keyGrad.addColorStop(0, '#202020');
        keyGrad.addColorStop(1, '#121212');
        ctx.fillStyle = keyGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(210, 220, 230, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Tiny glowing legend dot/bar in key center
        eCtx.fillStyle = '#D5DDE5';
        const barW = Math.min(kw * 0.28, 12);
        eCtx.fillRect(
          curX + kw / 2 - barW / 2,
          curY + row.h / 2 - 1,
          barW,
          2
        );

        curX += kw + gap;
      });

      curY += row.h + gap;
    });
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAnisotropy;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAnisotropy;

  return { colorMap, emissiveMap };
}

export function createAluminumRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#484848';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 6500; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const v = 56 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createLidLogoTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2 - 14;

    // Minimalist rounded square emblem in a restrained monochrome finish.
    drawRoundedRect(ctx, cx - 76, cy - 76, 152, 152, 34);
    ctx.fillStyle = 'rgba(20, 20, 20, 0.85)';
    ctx.fill();
    ctx.strokeStyle = '#BFC7D0';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Bold geometric PG monogram inside
    ctx.font = '800 84px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('P', cx - 26, cy + 4);
    ctx.fillStyle = '#BFC7D0';
    ctx.fillText('G', cx + 28, cy + 4);

    // Subtle silver underline bar
    ctx.fillStyle = '#BFC7D0';
    ctx.fillRect(cx - 48, cy + 52, 34, 5);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.font = '600 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('PRASHANT GAUTAM', cx, cy + 122);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createGroundShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(229, 9, 20, 0.34)');
    grad.addColorStop(0.45, 'rgba(90, 8, 14, 0.22)');
    grad.addColorStop(0.75, 'rgba(10, 10, 10, 0.12)');
    grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
