import * as THREE from 'three';
import { profileData } from '@/data/profileData';

const CARD_WIDTH = 1024;
const CARD_HEIGHT = 1536;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

async function loadFirstAvailableImage(urls: string[]): Promise<HTMLImageElement | null> {
  for (const url of urls) {
    if (!url) continue;
    try {
      return await loadImage(url);
    } catch {
      // Try next fallback URL
    }
  }
  return null;
}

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

function drawCardFront(ctx: CanvasRenderingContext2D, portrait: HTMLImageElement | null) {
  const { shortName, fullName, lanyard } = profileData;

  // Base editorial cream background
  ctx.fillStyle = '#F3EDE2';
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.05)';
  ctx.lineWidth = 2;
  for (let x = 128; x < CARD_WIDTH; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CARD_HEIGHT);
    ctx.stroke();
  }

  // Lanyard slot punch indicator at top center
  ctx.fillStyle = '#0F172A';
  drawRoundedRect(ctx, CARD_WIDTH / 2 - 70, 38, 140, 26, 13);
  ctx.fill();

  // Top-left role badge
  ctx.fillStyle = '#0F172A';
  drawRoundedRect(ctx, 64, 96, 210, 54, 10);
  ctx.fill();
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(lanyard.badgeRole, 169, 124);

  // Top-right geometric monogram badge
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, CARD_WIDTH - 144, 92, 80, 62, 12);
  ctx.stroke();
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 32px "Space Grotesk", sans-serif';
  ctx.fillText('RV', CARD_WIDTH - 104, 124);

  // Giant bold DEVELOPER typography behind the subject
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 232px "Bebas Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(lanyard.heroWord, CARD_WIDTH / 2, 195);

  // Decorative dark accent card on left behind portrait
  ctx.fillStyle = '#1E293B';
  drawRoundedRect(ctx, 68, 430, 220, 300, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(96, 476);
  ctx.lineTo(256, 476);
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('ID // 024', 96, 505);
  ctx.fillStyle = '#60A5FA';
  ctx.fillText('NET + WEB', 96, 540);

  // Vertical side label inside thin-bordered box
  ctx.save();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, CARD_WIDTH - 134, 430, 66, 560, 12);
  ctx.stroke();
  ctx.translate(CARD_WIDTH - 101, 710);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#0F172A';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(lanyard.verticalLabel, 0, 0);
  ctx.restore();

  // Portrait layer (cutout PNG or framed photo fallback)
  const px = 172;
  const py = 330;
  const pw = 680;
  const ph = 780;

  if (portrait) {
    ctx.save();
    drawRoundedRect(ctx, px, py, pw, ph, 28);
    ctx.clip();

    const imgRatio = portrait.width / portrait.height;
    const boxRatio = pw / ph;
    let drawW = pw;
    let drawH = ph;
    let offsetX = px;
    let offsetY = py;

    if (imgRatio > boxRatio) {
      drawW = ph * imgRatio;
      offsetX = px - (drawW - pw) / 2;
    } else {
      drawH = pw / imgRatio;
      offsetY = py - (drawH - ph) * 0.2;
    }

    ctx.drawImage(portrait, offsetX, offsetY, drawW, drawH);
    ctx.restore();

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 5;
    drawRoundedRect(ctx, px, py, pw, ph, 28);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#1E293B';
    drawRoundedRect(ctx, px, py, pw, ph, 28);
    ctx.fill();
    ctx.fillStyle = '#F3EDE2';
    ctx.font = '700 180px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RV', CARD_WIDTH / 2, py + ph / 2);
  }

  // Name badge overlapping lower chest
  ctx.fillStyle = '#0F172A';
  drawRoundedRect(ctx, 132, 1080, CARD_WIDTH - 264, 96, 16);
  ctx.fill();
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 36px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(shortName.toUpperCase(), CARD_WIDTH / 2, 1116);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(fullName, CARD_WIDTH / 2, 1152);

  // Dark footer (bottom ~18%)
  const footerY = Math.round(CARD_HEIGHT * 0.82);
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, footerY, CARD_WIDTH, CARD_HEIGHT - footerY);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 68px "Bebas Neue", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('PORTFOLIO', 64, footerY + (CARD_HEIGHT - footerY) / 2 + 4);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(lanyard.footerMotto, CARD_WIDTH - 64, footerY + (CARD_HEIGHT - footerY) / 2);

  // Outer frame border
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, CARD_WIDTH - 10, CARD_HEIGHT - 10);
}

function drawCardBack(ctx: CanvasRenderingContext2D) {
  const { fullName, shortName, roles } = profileData;

  ctx.fillStyle = '#0B1120';
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
  ctx.lineWidth = 6;
  ctx.strokeRect(32, 32, CARD_WIDTH - 64, CARD_HEIGHT - 64);

  ctx.fillStyle = '#F3EDE2';
  ctx.font = '700 96px "Bebas Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(shortName.toUpperCase(), CARD_WIDTH / 2, CARD_HEIGHT / 2 - 80);

  ctx.fillStyle = '#60A5FA';
  ctx.font = '500 28px "JetBrains Mono", monospace';
  ctx.fillText(roles.join('  •  ').toUpperCase(), CARD_WIDTH / 2, CARD_HEIGHT / 2 + 10);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(fullName, CARD_WIDTH / 2, CARD_HEIGHT / 2 + 80);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText('github.com/diantitorafa24', CARD_WIDTH / 2, CARD_HEIGHT - 140);
}

/**
 * Creates Three.js textures for the 3D ID card front, back, and lanyard strap.
 * Automatically updates the front texture once the portrait image loads.
 */
export function createLanyardTextures() {
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = CARD_WIDTH;
  frontCanvas.height = CARD_HEIGHT;
  const frontCtx = frontCanvas.getContext('2d');

  if (frontCtx) {
    drawCardFront(frontCtx, null);
  }

  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = 8;

  loadFirstAvailableImage([
    profileData.lanyard.avatarCutoutUrl,
    profileData.aboutImages.defaultUrl,
  ]).then((img) => {
    if (img && frontCtx) {
      drawCardFront(frontCtx, img);
      frontTexture.needsUpdate = true;
    }
  });

  const backCanvas = document.createElement('canvas');
  backCanvas.width = CARD_WIDTH;
  backCanvas.height = CARD_HEIGHT;
  const backCtx = backCanvas.getContext('2d');
  if (backCtx) {
    drawCardBack(backCtx);
  }
  const backTexture = new THREE.CanvasTexture(backCanvas);
  backTexture.colorSpace = THREE.SRGBColorSpace;
  backTexture.anisotropy = 8;

  const strapCanvas = document.createElement('canvas');
  strapCanvas.width = 256;
  strapCanvas.height = 1024;
  const strapCtx = strapCanvas.getContext('2d');
  if (strapCtx) {
    strapCtx.fillStyle = '#0B1120';
    strapCtx.fillRect(0, 0, 256, 1024);

    strapCtx.save();
    strapCtx.translate(128, 512);
    strapCtx.rotate(-Math.PI / 2);
    strapCtx.fillStyle = '#94A3B8';
    strapCtx.font = '700 42px "Space Grotesk", sans-serif';
    strapCtx.textAlign = 'center';
    strapCtx.textBaseline = 'middle';
    strapCtx.fillText(`◆  ${profileData.shortName.toUpperCase()}  ◆  PORTFOLIO`, 0, 0);
    strapCtx.restore();
  }
  const strapTexture = new THREE.CanvasTexture(strapCanvas);
  strapTexture.colorSpace = THREE.SRGBColorSpace;
  strapTexture.wrapS = THREE.RepeatWrapping;
  strapTexture.wrapT = THREE.RepeatWrapping;
  strapTexture.repeat.set(1, 3);

  return { frontTexture, backTexture, strapTexture };
}
