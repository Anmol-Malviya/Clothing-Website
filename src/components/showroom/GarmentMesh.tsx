'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { GarmentSilhouette } from '@/types/fashion';
import { getFabricTexture } from './fabricTextures';

interface GarmentMeshProps {
  silhouette: GarmentSilhouette;
  color: string;
  accentColor: string;
  mode?: 'hanging' | 'fitted';
  opacity?: number;
  emissiveIntensity?: number;
}

export function ChampagneHanger() {
  return (
    <group position={[0, 0.56, 0]}>
      {/* Polished Metallic Hook */}
      <mesh position={[0, 0.085, 0]}>
        <torusGeometry args={[0.032, 0.0065, 14, 28, Math.PI * 1.45]} />
        <meshStandardMaterial color="#C3CCD1" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Metallic Hook Collar */}
      <mesh position={[0, 0.042, 0]}>
        <cylinderGeometry args={[0.012, 0.014, 0.028, 16]} />
        <meshStandardMaterial color="#AAB4B8" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Sculpted Matte-Black Wooden Center Neck */}
      <mesh position={[0, 0.015, 0]} castShadow>
        <boxGeometry args={[0.065, 0.038, 0.024]} />
        <meshStandardMaterial color="#181C20" roughness={0.45} metalness={0.15} />
      </mesh>
      {/* Left & Right Thick Contoured Boutique Shoulders (tucked behind garment) */}
      <mesh position={[-0.055, -0.022, 0]} rotation={[0, 0, 0.36]} castShadow>
        <boxGeometry args={[0.11, 0.028, 0.02]} />
        <meshStandardMaterial color="#181C20" roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0.055, -0.022, 0]} rotation={[0, 0, -0.36]} castShadow>
        <boxGeometry args={[0.11, 0.028, 0.02]} />
        <meshStandardMaterial color="#181C20" roughness={0.45} metalness={0.15} />
      </mesh>
    </group>
  );
}

export function GarmentMesh({
  silhouette,
  color,
  accentColor,
  mode = 'hanging',
  opacity = 1,
  emissiveIntensity = 0,
}: GarmentMeshProps) {
  const fabricTexture = useMemo(
    () =>
      typeof document !== 'undefined'
        ? getFabricTexture(color, accentColor, silhouette)
        : null,
    [color, accentColor, silhouette]
  );

  const fabricMat = useMemo(
    () => ({
      color: '#ffffff',
      map: fabricTexture,
      roughness: 0.48,
      metalness: 0.08,
      transparent: opacity < 1,
      opacity,
      emissive: accentColor,
      emissiveIntensity,
      side: THREE.DoubleSide as THREE.Side,
    }),
    [fabricTexture, accentColor, opacity, emissiveIntensity]
  );

  const trimMat = useMemo(
    () => ({
      color: accentColor,
      roughness: 0.35,
      metalness: 0.55,
      transparent: opacity < 1,
      opacity,
    }),
    [accentColor, opacity]
  );

  const scaleFactor = mode === 'fitted' ? 1.0 : 0.92;

  return (
    <group scale={[scaleFactor, scaleFactor, scaleFactor]}>
      {/* Bodice / Upper Torso */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.125, 0.36, 24, 1, true]} />
        <meshStandardMaterial {...fabricMat} />
      </mesh>

      {/* Neckline Embroidery Trim */}
      <mesh position={[0, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.145, 0.012, 10, 28]} />
        <meshStandardMaterial {...trimMat} />
      </mesh>

      {/* Waistband / Zari Belt */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.128, 0.132, 0.045, 24]} />
        <meshStandardMaterial {...trimMat} />
      </mesh>

      {/* Sleeves */}
      <mesh position={[-0.18, 0.33, 0]} rotation={[0, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.048, 0.04, 0.22, 16]} />
        <meshStandardMaterial {...fabricMat} />
      </mesh>
      <mesh position={[0.18, 0.33, 0]} rotation={[0, 0, -0.42]} castShadow>
        <cylinderGeometry args={[0.048, 0.04, 0.22, 16]} />
        <meshStandardMaterial {...fabricMat} />
      </mesh>

      {/* Silhouette-Specific Lower Drape */}
      {silhouette === 'anarkali' && (
        <group>
          {/* Flared Floor-Length Skirt */}
          <mesh position={[0, -0.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.44, 0.96, 32, 4, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Hemline Zardozi Border */}
          <mesh position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.435, 0.014, 10, 36]} />
            <meshStandardMaterial {...trimMat} />
          </mesh>
        </group>
      )}

      {silhouette === 'saree' && (
        <group>
          {/* Pleated Saree Skirt */}
          <mesh position={[0, -0.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.24, 0.96, 28, 2, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Draped Diagonal Pallu */}
          <mesh
            position={[0.04, 0.24, 0.13]}
            rotation={[0.12, 0, -0.58]}
            castShadow
          >
            <boxGeometry args={[0.16, 0.62, 0.025]} />
            <meshStandardMaterial {...trimMat} />
          </mesh>
          {/* Pallu Gold Border */}
          <mesh position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.238, 0.015, 10, 32]} />
            <meshStandardMaterial {...trimMat} />
          </mesh>
        </group>
      )}

      {silhouette === 'ethnic-suit' && (
        <group>
          {/* Straight Kurta Hem */}
          <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.18, 0.62, 24, 1, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Palazzo Legs */}
          <mesh position={[-0.085, -0.62, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.11, 0.48, 18]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          <mesh position={[0.085, -0.62, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.11, 0.48, 18]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
        </group>
      )}

      {silhouette === 'indo-western' && (
        <group>
          {/* Sculpted Dhoti Drape */}
          <mesh position={[0, -0.28, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.22, 0.72, 24, 2, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Sheer Cape */}
          <mesh position={[0, -0.1, -0.14]} rotation={[0.08, 0, 0]} castShadow>
            <boxGeometry args={[0.42, 1.15, 0.015]} />
            <meshStandardMaterial
              color={color}
              roughness={0.4}
              transparent
              opacity={0.72 * opacity}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {silhouette === 'kurti' && (
        <group>
          {/* Relaxed A-Line Kurti */}
          <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.21, 0.56, 24, 1, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Chikankari Yoke Accent */}
          <mesh position={[0, 0.34, 0.13]} castShadow>
            <boxGeometry args={[0.12, 0.18, 0.015]} />
            <meshStandardMaterial {...trimMat} />
          </mesh>
        </group>
      )}

      {silhouette === 'co-ord' && (
        <group>
          {/* Tailored Tunic */}
          <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.16, 0.38, 24, 1, true]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          {/* Pleated Trousers */}
          <mesh position={[-0.075, -0.56, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.085, 0.56, 18]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
          <mesh position={[0.075, -0.56, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.085, 0.56, 18]} />
            <meshStandardMaterial {...fabricMat} />
          </mesh>
        </group>
      )}
    </group>
  );
}
