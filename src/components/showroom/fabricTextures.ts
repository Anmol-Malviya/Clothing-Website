import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getFabricTexture(
  baseColor: string,
  accentColor: string,
  silhouette: string
): THREE.CanvasTexture {
  const key = `${baseColor}-${accentColor}-${silhouette}`;
  if (textureCache.has(key)) {
    return textureCache.get(key)!;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base silk/fabric fill
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical pleat & weave shading
  for (let x = 0; x < 512; x += 16) {
    const grad = ctx.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0.06)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.05)');
    grad.addColorStop(1, 'rgba(255,255,255,0.04)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 16, 512);
  }

  // Fine horizontal silk slub threads
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Intricate ethnic butti / floral motifs
  ctx.fillStyle = accentColor;
  ctx.globalAlpha = 0.28;
  for (let y = 40; y < 440; y += 64) {
    for (let x = 32; x < 512; x += 64) {
      const offsetX = (y / 64) % 2 === 0 ? 0 : 32;
      ctx.beginPath();
      ctx.arc(x + offsetX, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + offsetX, y - 8, 2, 0, Math.PI * 2);
      ctx.arc(x + offsetX, y + 8, 2, 0, Math.PI * 2);
      ctx.arc(x + offsetX - 8, y, 2, 0, Math.PI * 2);
      ctx.arc(x + offsetX + 8, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Rich Zari / Embroidery Hemline Border
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 456, 512, 12);
  ctx.fillRect(0, 480, 512, 24);

  // Scalloped border detail
  ctx.strokeStyle = baseColor;
  ctx.lineWidth = 2;
  for (let x = 0; x < 512; x += 24) {
    ctx.beginPath();
    ctx.arc(x + 12, 480, 8, 0, Math.PI);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  textureCache.set(key, texture);
  return texture;
}
