import * as THREE from 'three';
import type { CourseBook } from '../data/yojoLibrary';

const FONT_SERIF = '"Noto Serif SC", "Fraunces", Georgia, serif';
const FONT_SANS = '"Noto Sans SC", "Plus Jakarta Sans", sans-serif';
const FONT_MONO = '"JetBrains Mono", monospace';

export function createWoodTexture(
  baseHex = '#3c2416',
  grainHex = '#1b0e07',
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const shade = ((i % 3) - 1) * 7;
    ctx.fillStyle = `rgba(${shade > 0 ? 255 : 0}, ${shade > 0 ? 210 : 0}, ${shade > 0 ? 170 : 0}, ${Math.abs(shade) / 255})`;
    ctx.fillRect(0, i * plankH, 512, plankH);
    ctx.fillStyle = 'rgba(8, 4, 2, 0.38)';
    ctx.fillRect(0, i * plankH, 512, 2);
  }

  ctx.strokeStyle = grainHex;
  ctx.globalAlpha = 0.34;
  for (let y = 0; y < 512; y += 2.2) {
    ctx.beginPath();
    ctx.lineWidth = 0.7 + (y % 5) * 0.28;
    for (let x = 0; x <= 512; x += 14) {
      const wave =
        Math.sin(x * 0.019 + y * 0.065) * 3.0 +
        Math.cos(x * 0.009 - y * 0.032) * 1.9;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Photorealistic Baked-AO Architectural Bookshelf Bay Texture (1024x1024)
 * Simulates warm recessed LED cove lighting, deep cubby ambient occlusion,
 * varied leather/linen book rows, gold-foil spine lettering, and ceramic/brass accents.
 */
export function createBakedBookshelfTexture(
  seed = 1,
  maxAnisotropy = 8,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Deterministic pseudo-random helper
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  // Outer dark walnut frame
  ctx.fillStyle = '#1f130c';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#d8d8d8';
  bCtx.fillRect(0, 0, 512, 512);

  const cols = 4;
  const rows = 5;
  const padOuter = 16;
  const divW = 14;
  const shelfH = 16;
  const cellW = (size - padOuter * 2 - divW * (cols - 1)) / cols;
  const cellH = (size - padOuter * 2 - shelfH * (rows - 1)) / rows;

  const bookColors = [
    '#3d271c',
    '#223442',
    '#5e241d',
    '#2d4034',
    '#6c4f2e',
    '#2f242c',
    '#4d3826',
    '#1f2226',
    '#7c5e3a',
    '#543326',
    '#876d4b',
    '#2c3036',
    '#613328',
  ];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = padOuter + c * (cellW + divW);
      const cy = padOuter + r * (cellH + shelfH);

      // 1) Deep recessed cubby background with warm top-down LED light gradient + bottom AO
      const bgGrad = ctx.createLinearGradient(cx, cy, cx, cy + cellH);
      bgGrad.addColorStop(0, '#4f331b');
      bgGrad.addColorStop(0.18, '#2b1b10');
      bgGrad.addColorStop(0.7, '#160d08');
      bgGrad.addColorStop(1, '#0c0705');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(cx, cy, cellW, cellH);

      // Recessed cavity in bump map
      bCtx.fillStyle = '#303030';
      bCtx.fillRect(cx / 2, cy / 2, cellW / 2, cellH / 2);

      // Warm overhead LED light glow halo on top of cubby back
      const glow = ctx.createRadialGradient(
        cx + cellW * 0.5,
        cy + 14,
        10,
        cx + cellW * 0.5,
        cy + 36,
        cellW * 0.65,
      );
      glow.addColorStop(0, 'rgba(255, 206, 128, 0.45)');
      glow.addColorStop(0.55, 'rgba(235, 165, 78, 0.14)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx, cy, cellW, cellH);

      // 2) Populate cubby: either rich varied vertical books or small gallery niche (15% chance)
      const isCuratedNiche = rand() < 0.14;
      if (isCuratedNiche) {
        // Horizontal stacked books on left
        let stackY = cy + cellH - 2;
        for (let st = 0; st < 3; st++) {
          const bh = 12 + Math.floor(rand() * 7);
          const bw = cellW * (0.42 + rand() * 0.14);
          stackY -= bh;
          ctx.fillStyle = bookColors[Math.floor(rand() * bookColors.length)];
          ctx.fillRect(cx + 12, stackY, bw, bh - 1);
          ctx.fillStyle = 'rgba(235, 198, 125, 0.45)';
          ctx.fillRect(cx + 16, stackY + bh * 0.42, bw * 0.6, 1.5);
        }
        // Subtle architectural ceramic vase or framed print on right
        const vx = cx + cellW * 0.72;
        const vy = cy + cellH - 54;
        const vaseGrad = ctx.createLinearGradient(vx - 16, vy, vx + 16, vy);
        vaseGrad.addColorStop(0, '#1e1612');
        vaseGrad.addColorStop(0.4, '#6e5842');
        vaseGrad.addColorStop(1, '#1a120e');
        ctx.fillStyle = vaseGrad;
        ctx.beginPath();
        ctx.ellipse(vx, vy + 28, 16, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(vx - 7, vy - 4, 14, 14);
      } else {
        let bx = cx + 5;
        const maxX = cx + cellW - 5;
        while (bx < maxX - 10) {
          const bw = Math.min(maxX - bx, 11 + Math.floor(rand() * 14));
          if (rand() < 0.06) {
            // Subtle natural breathing gap between book clusters
            bx += 10 + rand() * 14;
            continue;
          }
          const bh = cellH * (0.58 + rand() * 0.31);
          const by = cy + cellH - bh;
          const col = bookColors[Math.floor(rand() * bookColors.length)];

          // Cylindrical spine shading for real physical volume
          const sGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
          sGrad.addColorStop(0, shadeColor(col, -28));
          sGrad.addColorStop(0.28, shadeColor(col, 12));
          sGrad.addColorStop(0.72, col);
          sGrad.addColorStop(1, shadeColor(col, -34));
          ctx.fillStyle = sGrad;
          ctx.fillRect(bx, by, bw - 1, bh);

          // Bump map elevation per book spine
          bCtx.fillStyle = '#a0a0a0';
          bCtx.fillRect(bx / 2, by / 2, Math.max(1, (bw - 1) / 2), bh / 2);

          // Warm LED rim highlight on top edge of book
          ctx.fillStyle = 'rgba(255, 218, 152, 0.32)';
          ctx.fillRect(bx + 1, by, bw - 2, 2.5);

          // Gold foil spine bands & title ticks
          if (rand() < 0.72) {
            ctx.fillStyle =
              rand() < 0.5 ? 'rgba(222, 178, 102, 0.65)' : 'rgba(242, 232, 212, 0.42)';
            ctx.fillRect(bx + 2, by + 10, bw - 5, 2);
            ctx.fillRect(bx + 2, by + 16, bw - 5, 1.5);
            if (bh > 95) {
              ctx.fillRect(bx + bw * 0.36, by + 28, Math.max(2, bw * 0.24), bh * 0.32);
            }
            ctx.fillRect(bx + 2, cy + cellH - 14, bw - 5, 2);
          }

          bx += bw + 0.5;
        }
      }

      // 3) Strong soft Ambient Occlusion shadow vignette around inside of cubby frame
      const aoLeft = ctx.createLinearGradient(cx, cy, cx + 18, cy);
      aoLeft.addColorStop(0, 'rgba(5, 3, 2, 0.78)');
      aoLeft.addColorStop(1, 'rgba(5, 3, 2, 0)');
      ctx.fillStyle = aoLeft;
      ctx.fillRect(cx, cy, 18, cellH);

      const aoRight = ctx.createLinearGradient(cx + cellW - 18, cy, cx + cellW, cy);
      aoRight.addColorStop(0, 'rgba(5, 3, 2, 0)');
      aoRight.addColorStop(1, 'rgba(5, 3, 2, 0.78)');
      ctx.fillStyle = aoRight;
      ctx.fillRect(cx + cellW - 18, cy, 18, cellH);

      const aoBot = ctx.createLinearGradient(cx, cy + cellH - 16, cx, cy + cellH);
      aoBot.addColorStop(0, 'rgba(5, 3, 2, 0)');
      aoBot.addColorStop(1, 'rgba(5, 3, 2, 0.72)');
      ctx.fillStyle = aoBot;
      ctx.fillRect(cx, cy + cellH - 16, cellW, 16);

      // 4) Crisp warm golden under-shelf LED light bar at very top of cubby
      ctx.fillStyle = '#ffe5b0';
      ctx.fillRect(cx + 6, cy + 2, cellW - 12, 3.5);
    }
  }

  // Shelf wood edge bevel highlights
  ctx.fillStyle = '#4a2e1d';
  for (let r = 1; r < rows; r++) {
    const sy = padOuter + r * (cellH + shelfH) - shelfH;
    ctx.fillRect(padOuter, sy, size - padOuter * 2, 3);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Architectural Honed Charcoal-Concrete / Slate Floor Texture (1024x1024)
 */
export function createHonedStoneFloorTexture(
  maxAnisotropy = 8,
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#26211e';
  ctx.fillRect(0, 0, size, size);

  // Subtle organic concrete/travertine mineral clouds
  for (let i = 0; i < 65; i++) {
    const x = (i * 173.1) % size;
    const y = (i * 297.7) % size;
    const rad = 55 + (i % 7) * 26;
    const g = ctx.createRadialGradient(x, y, 4, x, y, rad);
    g.addColorStop(
      0,
      i % 2 === 0 ? 'rgba(95, 82, 68, 0.14)' : 'rgba(12, 9, 7, 0.18)',
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Fine mineral grain
  for (let i = 0; i < 5500; i++) {
    const x = (i * 197.3) % size;
    const y = (i * 353.7) % size;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(230,210,185,0.03)' : 'rgba(10,7,5,0.05)';
    ctx.fillRect(x, y, 3, 1.5);
  }

  // Large architectural stone slab grid (4x4 slabs per tile)
  const step = size / 4;
  ctx.strokeStyle = 'rgba(10, 7, 5, 0.55)';
  ctx.lineWidth = 3;
  for (let k = 0; k <= 4; k++) {
    ctx.beginPath();
    ctx.moveTo(k * step, 0);
    ctx.lineTo(k * step, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, k * step);
    ctx.lineTo(size, k * step);
    ctx.stroke();
  }

  // Subtle brass inlay accent line along primary seam
  ctx.strokeStyle = 'rgba(204, 158, 86, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, size - 4, size - 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 6);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Alpha-Masked Organic Botanical Olive/Ficus Sprig Texture (ZERO low-poly blobs!)
 */
export function createBotanicalFoliageTexture(
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  let s = 4123;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  // Delicate woody inner twigs
  ctx.strokeStyle = '#332419';
  ctx.lineCap = 'round';
  for (let b = 0; b < 9; b++) {
    const startX = 256 + (rand() - 0.5) * 40;
    const startY = 470;
    const endX = 95 + rand() * 320;
    const endY = 65 + rand() * 240;
    ctx.lineWidth = 3.5 + rand() * 2.5;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(
      (startX + endX) * 0.5 + (rand() - 0.5) * 70,
      (startY + endY) * 0.5,
      endX,
      endY,
    );
    ctx.stroke();
  }

  // 220 delicate tapered olive/ficus leaves in layered shadow/mid/warm-lit greens
  const leafColors = [
    '#1b301d',
    '#243e25',
    '#2e4d2d',
    '#395c34',
    '#496b3d',
    '#5e7844',
  ];
  for (let i = 0; i < 230; i++) {
    const angleDist = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand()) * 175;
    const lx = 256 + Math.cos(angleDist) * rad;
    const ly = 248 + Math.sin(angleDist) * rad * 0.96;
    const rot = angleDist + (rand() - 0.5) * 1.1;
    const len = 14 + rand() * 19;
    const wid = 5.5 + rand() * 6.5;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = leafColors[Math.floor(rand() * leafColors.length)];
    ctx.beginPath();
    ctx.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
    ctx.fill();
    // Subtle central leaf vein
    ctx.strokeStyle = 'rgba(180, 200, 130, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-len * 0.7, 0);
    ctx.lineTo(len * 0.7, 0);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Curved Steel-and-Glass Skylight Barrel Vault Texture (Matches Screenshot 1 Glass Dome!)
 */
export function createGlassVaultTexture(
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Dusk twilight architectural sky gradient seen through glass atrium roof
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#3e4e5c');
  grad.addColorStop(0.45, '#2b3640');
  grad.addColorStop(0.8, '#29221d');
  grad.addColorStop(1, '#1a1410');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle exterior foliage silhouette behind skylight panes
  for (let i = 0; i < 24; i++) {
    const x = (i * 89.3) % size;
    const y = 340 + ((i * 53.7) % 160);
    const r = 34 + (i % 5) * 14;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, 'rgba(20, 32, 24, 0.55)');
    g.addColorStop(1, 'rgba(20, 32, 24, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Steel mullion window grid
  ctx.strokeStyle = '#151210';
  ctx.lineWidth = 10;
  for (let x = 0; x <= size; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  ctx.lineWidth = 7;
  for (let y = 0; y <= size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createTravertineFloorTexture(
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  return createHonedStoneFloorTexture(maxAnisotropy);
}

export function createPlasterTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#332c28';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 3600; i++) {
    const x = (i * 93.7) % 512;
    const y = (i * 211.3) % 512;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(235,215,190,0.04)' : 'rgba(10,7,5,0.08)';
    ctx.fillRect(x, y, 4, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createLatticeScreenTexture(
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 340);
  grad.addColorStop(0, '#ffe1a8');
  grad.addColorStop(0.55, '#c99352');
  grad.addColorStop(1, '#6e4520');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = '#1e120c';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 498, 498);

  const cell = 128;
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      const ox = gx * cell;
      const oy = gy * cell;
      ctx.lineWidth = 8;
      ctx.strokeRect(ox, oy, cell, cell);
      ctx.lineWidth = 5;
      ctx.strokeRect(ox + 22, oy + 22, cell - 44, cell - 44);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createCaissonDomeTexture(
  maxAnisotropy = 4,
): THREE.CanvasTexture {
  return createGlassVaultTexture(maxAnisotropy);
}

/**
 * Architectural Dark-Walnut & Gold Frieze Plaque (Matches "免费三节 FREE 3 LESSONS" & "Part 3 设计师" in Ref Images)
 */
export function createGrandPavilionPlaqueTexture(
  title: string,
  subtitle: string,
  maxAnisotropy = 8,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 320);
  grad.addColorStop(0, '#1e1612');
  grad.addColorStop(0.5, '#15100c');
  grad.addColorStop(1, '#1b1410');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 320);

  // Subtle vertical wood grain slats
  ctx.fillStyle = 'rgba(255, 225, 185, 0.025)';
  for (let x = 0; x < 1024; x += 24) {
    ctx.fillRect(x, 0, 2, 320);
  }

  // Minimalist luxury hairline gold border
  ctx.strokeStyle = 'rgba(218, 174, 102, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 988, 284);

  // Main architectural serif headline (measured so seal stamp never overlaps)
  ctx.font = `600 84px ${FONT_SERIF}`;
  const titleW = ctx.measureText(title).width;
  const sealW = 42;
  const sealGap = 24;
  const totalHeadW = titleW + sealGap + sealW;
  const headStartX = (1024 - totalHeadW) / 2;

  ctx.fillStyle = '#f6ebd9';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, headStartX, 132);

  // Small vermilion scholar seal stamp neatly flanking the title
  const sealX = headStartX + titleW + sealGap;
  ctx.fillStyle = '#a83426';
  ctx.fillRect(sealX, 108, sealW, 46);
  ctx.strokeStyle = '#e5be78';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(sealX + 4, 112, sealW - 8, 38);
  ctx.fillStyle = '#f9eed9';
  ctx.textAlign = 'center';
  ctx.font = `700 20px ${FONT_SERIF}`;
  ctx.fillText('藏', sealX + sealW / 2, 132);

  // Subtitle + auto-spaced flanking gold lines
  ctx.font = `500 24px ${FONT_MONO}`;
  const subW = ctx.measureText(subtitle).width;
  const lineGap = 28;
  const leftLineEnd = Math.max(86, 512 - subW / 2 - lineGap);
  const rightLineStart = Math.min(938, 512 + subW / 2 + lineGap);
  const lineLen = Math.max(40, leftLineEnd - 86);

  ctx.fillStyle = 'rgba(218, 174, 102, 0.72)';
  ctx.fillRect(leftLineEnd - lineLen, 232, lineLen, 2);
  ctx.fillRect(rightLineStart, 232, lineLen, 2);

  ctx.fillStyle = '#d9b578';
  ctx.textAlign = 'center';
  ctx.fillText(subtitle, 512, 232);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createWingSignTexture(
  title: string,
  subtitle: string,
  accentHex = '#d8a962',
  maxAnisotropy = 8,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 192);
  grad.addColorStop(0, '#1e1612');
  grad.addColorStop(1, '#120d0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 192);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 748, 172);
  ctx.strokeStyle = 'rgba(235, 206, 152, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(20, 20, 728, 152);

  ctx.fillStyle = '#993226';
  ctx.fillRect(34, 58, 28, 76);
  ctx.fillStyle = '#f6e7ce';
  ctx.font = `600 15px ${FONT_SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('卷', 48, 82);
  ctx.fillText('宗', 48, 110);

  ctx.fillStyle = '#f8efe0';
  ctx.font = `600 42px ${FONT_SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 396, 78);

  ctx.fillStyle = accentHex;
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillText(subtitle, 396, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createBookSpineTexture(
  book: CourseBook,
  progressRatio = 0,
  maxAnisotropy = 8,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 192, 0);
  grad.addColorStop(0, shadeColor(book.spineColor, -28));
  grad.addColorStop(0.22, book.spineColor);
  grad.addColorStop(0.78, book.spineColor);
  grad.addColorStop(1, shadeColor(book.spineColor, -32));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 192, 768);

  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let y = 0; y < 768; y += 6) {
    ctx.fillRect(0, y, 192, 1);
  }

  ctx.fillStyle = book.accentColor;
  ctx.fillRect(14, 34, 164, 5);
  ctx.fillRect(14, 46, 164, 2);
  ctx.fillRect(14, 690, 164, 2);
  ctx.fillRect(14, 700, 164, 5);

  ctx.fillStyle = book.accentColor;
  ctx.font = `600 28px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(book.callNumber, 96, 86);

  const cleanTitle = book.title
    .replace(/^第[一二三四]章\s*[·・]\s*/, '')
    .replace(/^A0[14]\s*[·・]\s*/, '')
    .slice(0, 11);

  ctx.strokeStyle = 'rgba(240, 214, 160, 0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(38, 134, 116, 474);

  ctx.fillStyle = '#faf3e6';
  const charCount = cleanTitle.length;
  const fontSize = charCount > 9 ? 34 : 38;
  ctx.font = `600 ${fontSize}px ${FONT_SERIF}`;
  const startY = 150;
  const usableH = 445;
  const stepY = Math.min(46, usableH / Math.max(charCount, 1));
  const offsetY = startY + (usableH - stepY * charCount) * 0.5;

  for (let i = 0; i < charCount; i++) {
    ctx.fillText(cleanTitle[i], 96, offsetY + i * stepY + stepY * 0.5);
  }

  const shortPrice = book.priceLabel.split('·')[0].trim().slice(0, 8);
  ctx.fillStyle = 'rgba(246, 236, 218, 0.88)';
  ctx.font = `500 22px ${FONT_MONO}`;
  ctx.fillText(shortPrice, 96, 650);

  if (progressRatio > 0) {
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.fillRect(28, 722, 136, 10);
    ctx.fillStyle = '#f3cd78';
    ctx.fillRect(28, 722, Math.round(136 * Math.min(1, progressRatio)), 10);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createBookCoverTexture(
  book: CourseBook,
  maxAnisotropy = 8,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = book.spineColor;
  ctx.fillRect(0, 0, 512, 768);

  const grad = ctx.createLinearGradient(0, 0, 512, 768);
  grad.addColorStop(0, 'rgba(255,255,255,0.06)');
  grad.addColorStop(1, 'rgba(0,0,0,0.24)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  ctx.strokeStyle = book.accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, 444, 700);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, 420, 676);

  ctx.fillStyle = book.accentColor;
  ctx.font = `600 22px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(`YOJO 藏经阁  ·  ${book.callNumber}`, 256, 110);

  ctx.fillStyle = '#f8f2e7';
  ctx.font = `600 42px ${FONT_SERIF}`;
  const lines = wrapText(book.title, 9);
  lines.forEach((line, idx) => {
    ctx.fillText(line, 256, 290 + idx * 62);
  });

  ctx.fillStyle = book.accentColor;
  ctx.fillRect(196, 490, 120, 3);

  ctx.fillStyle = 'rgba(244, 237, 226, 0.84)';
  ctx.font = `500 26px ${FONT_SANS}`;
  ctx.fillText(book.tierName, 256, 560);

  ctx.fillStyle = book.accentColor;
  ctx.font = `600 30px ${FONT_MONO}`;
  ctx.fillText(book.priceLabel, 256, 615);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    12,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, 'rgba(8, 5, 3, 0.72)');
  grad.addColorStop(0.55, 'rgba(8, 5, 3, 0.32)');
  grad.addColorStop(1, 'rgba(8, 5, 3, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function wrapText(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let cursor = 0;
  while (cursor < text.length && lines.length < 3) {
    lines.push(text.slice(cursor, cursor + maxChars));
    cursor += maxChars;
  }
  return lines;
}

function shadeColor(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (num & 255) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}
