import * as THREE from 'three';

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

/**
 * Side hood/bonnet decal matching the reference Mahindra 575 DI artwork.
 */
export function createHoodDecalTexture(mirrored = false): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(1024, 256);

  // Clean Mahindra Red base matched to clearcoat body paint
  ctx.fillStyle = '#cf0d1d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (mirrored) {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }

  // Subtle dark lower louver accent matching reference photo hood contour
  ctx.fillStyle = '#18191e';
  ctx.beginPath();
  ctx.moveTo(110, 146);
  ctx.lineTo(790, 146);
  ctx.lineTo(840, 184);
  ctx.lineTo(95, 184);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 58px Montserrat, system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText('mahindra 575 DI', canvas.width / 2 - 10, 108);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Analog dashboard instrument cluster gauge face.
 */
export function createDashboardTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = '#111216';
  ctx.fillRect(0, 0, 512, 256);

  // Main Tachometer Dial
  ctx.strokeStyle = '#d1d5db';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 128, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#090a0d';
  ctx.fill();

  // RPM tick marks & needle
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
    ctx.strokeStyle = i >= 8 ? '#E31837' : '#e5e7eb';
    ctx.lineWidth = i % 2 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * 66, 128 + Math.sin(a) * 66);
    ctx.lineTo(256 + Math.cos(a) * 84, 128 + Math.sin(a) * 84);
    ctx.stroke();
  }
  ctx.strokeStyle = '#E31837';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(256, 128);
  ctx.lineTo(210, 82);
  ctx.stroke();

  // Fuel & Temp side gauges
  for (const cx of [88, 424]) {
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, 134, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#E31837';
    ctx.beginPath();
    ctx.moveTo(cx, 134);
    ctx.lineTo(cx + 16, 108);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Honeycomb radiator & front grille mesh texture.
 */
export function createGrilleMeshTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#0c0d10';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#252830';
  ctx.lineWidth = 3;
  for (let y = 0; y < 256; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  for (let x = 0; x < 256; x += 14) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}
