'use client';

import React, { useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';

interface GarmentImageProps {
  imageUrl: string;
  name: string;
  fallbackColor: string;
  fallbackAccent: string;
  opacity?: number;
  width?: number;
  height?: number;
  yOffset?: number;
}

function createPlaceholderTexture(
  name: string,
  baseColor: string,
  accentColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 680);

  // Subtle garment silhouette shape with transparent background
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.moveTo(180, 40);
  ctx.lineTo(332, 40);
  ctx.lineTo(360, 140);
  ctx.lineTo(320, 240);
  ctx.lineTo(410, 640);
  ctx.lineTo(102, 640);
  ctx.lineTo(192, 240);
  ctx.lineTo(152, 140);
  ctx.closePath();
  ctx.fill();

  // Zari border accent
  ctx.fillStyle = accentColor;
  ctx.fillRect(108, 608, 296, 24);

  // Placeholder label
  ctx.fillStyle = '#29221F';
  ctx.font = '500 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SAMPLE PHOTO', 256, 320);
  ctx.font = '400 16px sans-serif';
  ctx.fillText(name.slice(0, 22), 256, 350);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function GarmentImage({
  imageUrl,
  name,
  fallbackColor,
  fallbackAccent,
  opacity = 1,
  width = 0.72,
  height = 0.98,
  yOffset = 0.14,
}: GarmentImageProps) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [aspect, setAspect] = useState(width / height);

  const placeholderTex = useMemo(
    () =>
      typeof document !== 'undefined'
        ? createPlaceholderTexture(name, fallbackColor, fallbackAccent)
        : null,
    [name, fallbackColor, fallbackAccent]
  );

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(
      imageUrl,
      (loadedTex) => {
        if (!active) {
          loadedTex.dispose();
          return;
        }
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.minFilter = THREE.LinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        if (loadedTex.image && loadedTex.image.width && loadedTex.image.height) {
          setAspect(loadedTex.image.width / loadedTex.image.height);
        }
        setTexture(loadedTex);
      },
      undefined,
      () => {
        if (active) {
          setTexture(null);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [imageUrl]);

  const activeMap = texture ?? placeholderTex;
  const planeHeight = height;
  const planeWidth = planeHeight * aspect;

  return (
    <mesh position={[0, yOffset, 0.025]} renderOrder={2} castShadow receiveShadow>
      <planeGeometry args={[planeWidth, planeHeight]} />
      <meshStandardMaterial
        map={activeMap}
        transparent
        alphaTest={0.12}
        depthWrite={opacity >= 1}
        opacity={opacity}
        roughness={0.65}
        metalness={0.02}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
