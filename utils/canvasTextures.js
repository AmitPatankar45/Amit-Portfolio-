import * as THREE from 'three';

const textureCache = new Map();

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Generates crisp procedural 256x256 CanvasTextures for 3D orbiting tech badges
 * without relying on external network assets.
 */
export function getTechBadgeTexture(type) {
  if (textureCache.has(type)) {
    return textureCache.get(type);
  }

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  const configs = {
    react: {
      bgTop: '#0d1b26',
      bgBottom: '#070d14',
      border: '#61dafb',
      glow: 'rgba(97, 218, 251, 0.35)',
    },
    js: {
      bgTop: '#f7df1e',
      bgBottom: '#d4b800',
      border: '#fff078',
      glow: 'rgba(247, 223, 30, 0.35)',
    },
    three: {
      bgTop: '#1a1412',
      bgBottom: '#090707',
      border: '#ff7a29',
      glow: 'rgba(255, 122, 41, 0.35)',
    },
    node: {
      bgTop: '#142616',
      bgBottom: '#0a140b',
      border: '#68a063',
      glow: 'rgba(104, 160, 99, 0.35)',
    },
    db: {
      bgTop: '#24140d',
      bgBottom: '#110805',
      border: '#ff8a47',
      glow: 'rgba(255, 138, 71, 0.35)',
    },
    code: {
      bgTop: '#24100b',
      bgBottom: '#0f0705',
      border: '#ff5e14',
      glow: 'rgba(255, 94, 20, 0.4)',
    },
    html: {
      bgTop: '#e34f26',
      bgBottom: '#b23212',
      border: '#ff8a65',
      glow: 'rgba(227, 79, 38, 0.35)',
    },
    css: {
      bgTop: '#264de4',
      bgBottom: '#1732a3',
      border: '#6b8cff',
      glow: 'rgba(38, 77, 228, 0.35)',
    },
    figma: {
      bgTop: '#1b1418',
      bgBottom: '#0d090b',
      border: '#ff7262',
      glow: 'rgba(242, 78, 30, 0.35)',
    },
  };

  const cfg = configs[type] || configs.code;

  // Background tile
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, cfg.bgTop);
  grad.addColorStop(1, cfg.bgBottom);

  drawRoundedRect(ctx, 16, 16, size - 32, size - 32, 46);
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner gloss highlight
  const gloss = ctx.createLinearGradient(0, 16, 0, size * 0.55);
  gloss.addColorStop(0, 'rgba(255,255,255,0.22)');
  gloss.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gloss;
  ctx.fill();

  // Outer glowing stroke
  ctx.lineWidth = 6;
  ctx.strokeStyle = cfg.border;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (type === 'react') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.strokeStyle = '#61dafb';
    ctx.lineWidth = 8;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, 68, 25, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#61dafb';
    ctx.fill();
    ctx.restore();
  } else if (type === 'js') {
    ctx.fillStyle = '#111111';
    ctx.font = '800 104px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('JS', size / 2 + 12, size / 2 + 16);
  } else if (type === 'three') {
    ctx.save();
    ctx.translate(size / 2, size / 2 - 8);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    // Nested triangles representing Three.js geometry
    const drawTri = (r) => {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    };
    drawTri(64);
    ctx.strokeStyle = '#ff7a29';
    drawTri(34);
    ctx.restore();
    ctx.fillStyle = '#ffd2b3';
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText('THREE', size / 2, size - 46);
  } else if (type === 'node') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.strokeStyle = '#73c06c';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * 68;
      const py = Math.sin(a) * 68;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#8be082';
    ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('JS', size / 2, size / 2 + 4);
  } else if (type === 'db') {
    ctx.strokeStyle = '#ff9852';
    ctx.fillStyle = 'rgba(255, 94, 20, 0.25)';
    ctx.lineWidth = 7;
    // Three stacked cylinder discs
    const ys = [86, 126, 166];
    ys.forEach((cy, idx) => {
      ctx.beginPath();
      ctx.ellipse(size / 2, cy, 52, 16, 0, 0, Math.PI * 2);
      if (idx === 0) ctx.fill();
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(size / 2 - 52, 86);
    ctx.lineTo(size / 2 - 52, 166);
    ctx.moveTo(size / 2 + 52, 86);
    ctx.lineTo(size / 2 + 52, 166);
    ctx.stroke();
  } else if (type === 'code') {
    ctx.fillStyle = '#ff8a47';
    ctx.font = '800 78px "JetBrains Mono", monospace';
    ctx.fillText('</>', size / 2, size / 2 + 4);
  } else if (type === 'html') {
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 108px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('5', size / 2, size / 2 + 10);
  } else if (type === 'css') {
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 108px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('3', size / 2, size / 2 + 10);
  } else if (type === 'figma') {
    const colors = ['#f24e1e', '#ff7262', '#a259ff', '#1abcfe', '#0acf83'];
    const dots = [
      [108, 82],
      [148, 82],
      [108, 124],
      [148, 124],
      [108, 166],
    ];
    dots.forEach(([x, y], i) => {
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fillStyle = colors[i];
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  textureCache.set(type, texture);
  return texture;
}

/**
 * Generates a crisp floating glass terminal/code panel texture for 3D space.
 */
export function getGlassPanelTexture(variant = 'code') {
  const key = `panel-${variant}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const width = 360;
  const height = 220;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, width, height);

  drawRoundedRect(ctx, 4, 4, width - 8, height - 8, 22);
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, 'rgba(34, 16, 11, 0.86)');
  bg.addColorStop(1, 'rgba(12, 9, 9, 0.92)');
  ctx.fillStyle = bg;
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 118, 45, 0.55)';
  ctx.stroke();

  // Window dots
  ['#ff5e14', '#ffb347', '#ffffff'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 18, 26, 5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.globalAlpha = i === 2 ? 0.35 : 0.9;
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  if (variant === 'code') {
    const lines = [
      { text: 'const scene = new THREE.Scene()', color: '#ffb347' },
      { text: 'mesh.rotation.y += delta * 0.6', color: '#ffffff' },
      { text: 'shader.uniforms.uGlow = 1.4', color: '#ff7a29' },
      { text: 'renderer.render(scene, cam)', color: '#9ca3af' },
    ];
    ctx.font = '500 15px "JetBrains Mono", monospace';
    lines.forEach((line, idx) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 24, 72 + idx * 32);
    });
  } else {
    ctx.fillStyle = '#ff8a47';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WEBGL PIPELINE', 24, 72);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px "Space Grotesk", sans-serif';
    ctx.fillText('60 FPS', 24, 130);
    // Mini bar chart
    [0.45, 0.72, 0.6, 0.95, 0.82, 1.0].forEach((val, idx) => {
      ctx.fillStyle = idx >= 3 ? '#ff5e14' : 'rgba(255, 179, 71, 0.45)';
      const h = val * 44;
      drawRoundedRect(ctx, 24 + idx * 48, 194 - h, 30, h, 6);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

export function disposeCachedTextures() {
  textureCache.forEach((tex) => tex.dispose());
  textureCache.clear();
}
