'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { FashionProduct, CameraPreset } from '@/types/fashion';
import { GarmentMesh } from './GarmentMesh';

interface MannequinProps {
  dressedProduct: FashionProduct | null;
  dressedColorHex?: string;
  dressedAccentHex?: string;
  showDressedGarment: boolean;
  interactive: boolean;
  cameraPreset: CameraPreset;
  resetTrigger: number;
}

export function Mannequin({
  dressedProduct,
  dressedColorHex,
  dressedAccentHex,
  showDressedGarment,
  interactive,
  cameraPreset,
  resetTrigger,
}: MannequinProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotationY = useRef(-0.28);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);

  useEffect(() => {
    if (cameraPreset === 'front') targetRotationY.current = -0.15;
    else if (cameraPreset === 'side') targetRotationY.current = Math.PI / 2 - 0.15;
    else if (cameraPreset === 'back') targetRotationY.current = Math.PI - 0.15;
    else if (cameraPreset === 'showroom') targetRotationY.current = -0.28;
  }, [cameraPreset, resetTrigger]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotationY.current,
      Math.min(1, delta * 6)
    );
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    isDragging.current = true;
    lastPointerX.current = e.clientX;
    (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive || !isDragging.current) return;
    const dx = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;
    targetRotationY.current += dx * 0.012;
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const porcelainMat = {
    color: '#F3ECE1',
    roughness: 0.52,
    metalness: 0.04,
  };

  return (
    <group
      ref={groupRef}
      position={[1.15, -0.35, 0.2]}
      rotation={[0, -0.28, 0]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Champagne-Gold Circular Plinth */}
      <mesh position={[0, -0.98, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.42, 0.45, 0.04, 48]} />
        <meshStandardMaterial color="#E5D8C3" roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[0, -0.955, 0]}>
        <torusGeometry args={[0.42, 0.008, 12, 48]} />
        <meshStandardMaterial color="#B49A72" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Stand Pole */}
      <mesh position={[0, -0.52, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.026, 0.9, 16]} />
        <meshStandardMaterial color="#C8AE86" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Sculptural Female Mannequin Body */}
      <group position={[0, 0.1, 0]}>
        {/* Pelvis / Hips */}
        <mesh position={[0, -0.02, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.115, 0.155, 0.26, 28]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Waist & Ribcage */}
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.142, 0.112, 0.28, 28]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Shoulders */}
        <mesh position={[0, 0.38, 0]} scale={[1.35, 0.5, 0.72]} castShadow>
          <sphereGeometry args={[0.125, 24, 24]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.48, 0]} castShadow>
          <cylinderGeometry args={[0.042, 0.052, 0.14, 20]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Faceless Minimalist Head */}
        <mesh position={[0, 0.62, 0]} scale={[0.85, 1.15, 0.95]} castShadow>
          <sphereGeometry args={[0.095, 28, 28]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Subtle Arms */}
        <mesh position={[-0.18, 0.22, 0]} rotation={[0, 0, 0.14]} castShadow>
          <cylinderGeometry args={[0.032, 0.024, 0.44, 16]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>
        <mesh position={[0.18, 0.22, 0]} rotation={[0, 0, -0.14]} castShadow>
          <cylinderGeometry args={[0.032, 0.024, 0.44, 16]} />
          <meshStandardMaterial {...porcelainMat} />
        </mesh>

        {/* Fitted Garment on Mannequin */}
        {dressedProduct && showDressedGarment && (
          <group position={[0, 0.02, 0]}>
            <GarmentMesh
              silhouette={dressedProduct.silhouette}
              color={dressedColorHex || dressedProduct.hex}
              accentColor={dressedAccentHex || dressedProduct.accentHex}
              mode="fitted"
            />
          </group>
        )}
      </group>
    </group>
  );
}
