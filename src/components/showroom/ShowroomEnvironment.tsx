'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ContactShadows } from '@react-three/drei';

function createStudioBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base slate-grey studio gradient (lighter center-left, deeper charcoal edges)
  const bgGrad = ctx.createRadialGradient(420, 260, 60, 512, 256, 650);
  bgGrad.addColorStop(0, '#5B6670');
  bgGrad.addColorStop(0.55, '#3E4852');
  bgGrad.addColorStop(1, '#1F252B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle diagonal studio light beam from top-left
  ctx.save();
  const beamGrad = ctx.createLinearGradient(0, 0, 520, 420);
  beamGrad.addColorStop(0, 'rgba(220, 228, 235, 0.22)');
  beamGrad.addColorStop(0.5, 'rgba(200, 210, 220, 0.08)');
  beamGrad.addColorStop(1, 'rgba(200, 210, 220, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(240, 0);
  ctx.lineTo(720, 512);
  ctx.lineTo(260, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function ShowroomEnvironment() {
  const backdropTex = useMemo(
    () => (typeof document !== 'undefined' ? createStudioBackdropTexture() : null),
    []
  );

  return (
    <group>
      {/* Slate-Charcoal Studio Background & Atmospheric Depth */}
      <color attach="background" args={['#262D34']} />
      <fog attach="fog" args={['#262D34', 9, 24]} />

      {/* Studio Lighting: Cool-white overhead key + front fill + rim */}
      <ambientLight intensity={0.9} color="#F4F5F3" />

      {/* Top-Left Diagonal Studio Key Light */}
      <directionalLight
        position={[-4.5, 7, 4.5]}
        intensity={1.5}
        color="#F8FAFC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />

      {/* Soft Front-Right Fill Light */}
      <directionalLight position={[4.5, 4, 4]} intensity={0.7} color="#D8E0E5" />

      {/* Subtle Cool Rim Light for Metallic Rack & Garment Separation */}
      <directionalLight position={[0, 5, -4.5]} intensity={0.75} color="#C3CCD1" />

      {/* Matte Concrete Slate Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#3A434C" roughness={0.86} metalness={0.05} />
      </mesh>

      {/* Slate-Grey Cyclorama Backdrop Wall with Diagonal Light Beam */}
      <mesh position={[0, 2.5, -5.5]} receiveShadow>
        <planeGeometry args={[28, 12]} />
        <meshBasicMaterial map={backdropTex} />
      </mesh>

      {/* Soft Contact Shadows on the floor */}
      <ContactShadows
        position={[0, -1.34, 0]}
        opacity={0.58}
        scale={12}
        blur={2.2}
        far={4}
        color="#0D1115"
      />
    </group>
  );
}
