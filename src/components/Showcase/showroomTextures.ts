import * as THREE from 'three';

function createHiDpiCanvas(width: number, height: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

/**
 * Exterior entrance transom fascia background texture (paired with authentic emblem mesh).
 */
export function createEntranceSignTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createHiDpiCanvas(1536, 256);

  ctx.fillStyle = '#0e0f13';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle crimson bottom architectural light bar
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, 'rgba(227, 24, 55, 0.15)');
  grad.addColorStop(0.5, 'rgba(227, 24, 55, 0.95)');
  grad.addColorStop(1, 'rgba(227, 24, 55, 0.15)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, canvas.height - 6, canvas.width, 6);

  // MAHINDRA TRACTORS Title (shifted right cleanly to sit beside authentic Twin Peaks plane)
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 58px Montserrat, system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('MAHINDRA TRACTORS', 440, 96);

  // SRI SANKAR MOTORS · DUNGURIPALI Dealership Subtitle
  ctx.fillStyle = '#D4D6DC';
  ctx.font = '600 26px "JetBrains Mono", monospace';
  ctx.fillText('SRI SANKAR MOTORS  ·  DUNGURIPALI', 444, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Back showroom Mahindra Red illuminated feature wall texture (paired with authentic Twin Peaks mesh).
 */
export function createBackBrandWallTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createHiDpiCanvas(1536, 768);

  const rad = ctx.createRadialGradient(
    canvas.width * 0.5,
    canvas.height * 0.42,
    40,
    canvas.width * 0.5,
    canvas.height * 0.5,
    canvas.width * 0.62
  );
  rad.addColorStop(0, '#eb243f');
  rad.addColorStop(0.5, '#c91224');
  rad.addColorStop(1, '#7a0914');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Architectural panel seams
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.lineWidth = 3;
  for (const xPos of [256, 512, 1024, 1280]) {
    ctx.beginPath();
    ctx.moveTo(xPos, 0);
    ctx.lineTo(xPos, canvas.height);
    ctx.stroke();
  }

  // MAHINDRA Wordmark (lower half, sitting cleanly under the 3D authentic Twin Peaks emblem)
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 84px Montserrat, system-ui, sans-serif';
  ctx.fillText('MAHINDRA', canvas.width / 2, 415);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.fillText('SRI SANKAR MOTORS  ·  DUNGURIPALI', canvas.width / 2, 495);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Reception desk front fascia texture.
 */
export function createReceptionSignTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createHiDpiCanvas(1024, 256);
  ctx.fillStyle = '#111216';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#E31837';
  ctx.fillRect(0, 0, canvas.width, 8);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 38px Montserrat, system-ui, sans-serif';
  ctx.fillText('SRI SANKAR MOTORS', canvas.width / 2, 106);

  ctx.fillStyle = '#D4D6DC';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('DUNGURIPALI  ·  TRACTOR SHOWROOM', canvas.width / 2, 168);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Brushed dark obsidian floor plaque texture placed in front of each tractor podium.
 */
export function createNameplateTexture(
  modelName: string,
  hp: string,
  drive: string
): THREE.CanvasTexture {
  const { canvas, ctx } = createHiDpiCanvas(768, 256);

  ctx.fillStyle = '#101116';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

  ctx.fillStyle = '#E31837';
  ctx.fillRect(0, 0, canvas.width, 14);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 44px Montserrat, system-ui, sans-serif';
  ctx.fillText(modelName.toUpperCase(), canvas.width / 2, 102);

  ctx.fillStyle = '#E31837';
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.fillText(`${hp}  ·  ${drive}`, canvas.width / 2, 178);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Soft radial ground contact shadow underneath tyres on podiums.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createHiDpiCanvas(512, 512);
  const grad = ctx.createRadialGradient(256, 256, 28, 256, 256, 240);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.88)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.45)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}
