'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import gsap from 'gsap';
import { FashionProduct, ShowroomPhase } from '@/types/fashion';
import { ChampagneHanger } from './GarmentMesh';
import { GarmentImage } from './GarmentImage';

interface ClothingRailProps {
  products: FashionProduct[];
  selectedProductId: string | null;
  hoveredProductId: string | null;
  phase: ShowroomPhase;
  onHoverProduct: (product: FashionProduct | null) => void;
  onSelectProduct: (product: FashionProduct, worldPos: THREE.Vector3) => void;
}

export function ClothingRail({
  products,
  selectedProductId,
  hoveredProductId,
  phase,
  onHoverProduct,
  onSelectProduct,
}: ClothingRailProps) {
  const garmentRefs = useRef<(THREE.Group | null)[]>([]);

  const isTransitioning =
    phase === 'GARMENT_SELECTED' ||
    phase === 'GARMENT_DETACHING' ||
    phase === 'GARMENT_TRANSITIONING' ||
    phase === 'GARMENT_ALIGNING' ||
    phase === 'MANNEQUIN_DRESSING';

  const isPresenting = phase === 'PRODUCT_PRESENTATION';

  // Subtle organic idle sway & micro-bob on individual garments
  useFrame(({ clock }) => {
    if (isTransitioning || isPresenting) return;
    const t = clock.getElapsedTime();
    garmentRefs.current.forEach((group, idx) => {
      if (!group) return;
      group.rotation.z = Math.sin(t * 0.75 + idx * 1.15) * 0.012;
    });
  });

  // Smooth GSAP hover/unhover choreography
  useEffect(() => {
    garmentRefs.current.forEach((group, idx) => {
      if (!group) return;
      const product = products[idx];
      if (!product) return;
      const isHovered = hoveredProductId === product.id;
      gsap.to(group.position, {
        y: isHovered ? 0.04 : 0,
        z: isHovered ? 0.16 : 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(group.scale, {
        x: isHovered ? 1.055 : 1,
        y: isHovered ? 1.055 : 1,
        z: isHovered ? 1.055 : 1,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  }, [hoveredProductId, products]);

  const rackWidth = 4.2;
  const halfWidth = rackWidth / 2;
  const rodY = 0.92;
  const floorY = -1.33;
  const poleHeight = rodY - floorY;
  const poleCenterY = (rodY + floorY) / 2;

  const metalMat = {
    color: '#1B2229',
    roughness: 0.35,
    metalness: 0.85,
  };

  const goldAccentMat = {
    color: '#AAB4B8',
    roughness: 0.28,
    metalness: 0.9,
  };

  return (
    <group position={[0.48, 0, -0.8]}>
      {/* Left Vertical Support Pole */}
      <mesh position={[-halfWidth, poleCenterY, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.032, 0.032, poleHeight, 24]} />
        <meshStandardMaterial {...metalMat} />
      </mesh>

      {/* Right Vertical Support Pole */}
      <mesh position={[halfWidth, poleCenterY, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.032, 0.032, poleHeight, 24]} />
        <meshStandardMaterial {...metalMat} />
      </mesh>

      {/* Industrial Corner Joint Collars */}
      <mesh position={[-halfWidth, rodY, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.044, 0.09, 20]} />
        <meshStandardMaterial {...goldAccentMat} />
      </mesh>
      <mesh position={[halfWidth, rodY, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.044, 0.09, 20]} />
        <meshStandardMaterial {...goldAccentMat} />
      </mesh>

      {/* Left Floor Base Plate */}
      <mesh position={[-halfWidth, floorY + 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.04, 0.58]} />
        <meshStandardMaterial {...metalMat} />
      </mesh>

      {/* Right Floor Base Plate */}
      <mesh position={[halfWidth, floorY + 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.04, 0.58]} />
        <meshStandardMaterial {...metalMat} />
      </mesh>

      {/* Top Horizontal Hanging Rod (Brushed Black Steel) */}
      <mesh
        position={[0, rodY, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.028, 0.028, rackWidth + 0.14, 24]} />
        <meshStandardMaterial color="#222A32" roughness={0.3} metalness={0.88} />
      </mesh>

      {/* Side-by-Side Hanging Garments */}
      {products.map((product, index) => {
        const spacing = 3.2 / Math.max(1, products.length - 1);
        const x = -1.6 + index * spacing;
        const isHovered = hoveredProductId === product.id;
        const isSelected = selectedProductId === product.id;
        const isDimmed =
          (isTransitioning || isPresenting || hoveredProductId !== null) &&
          !isHovered &&
          !isSelected;

        // Hide the garment on the rack while it is actively flying or presented
        const hideOnRack =
          isSelected && (isTransitioning || isPresenting);

        return (
          <group
            key={product.id}
            position={[x, 0.28, 0]}
            rotation={[0, 0.08, 0]}
            visible={!hideOnRack}
            onPointerOver={(e) => {
              e.stopPropagation();
              if (!isTransitioning && !isPresenting) {
                document.body.style.cursor = 'pointer';
                onHoverProduct(product);
              }
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'auto';
              if (hoveredProductId === product.id) {
                onHoverProduct(null);
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isTransitioning) return;
              const worldPos = new THREE.Vector3();
              e.object.getWorldPosition(worldPos);
              onSelectProduct(product, worldPos);
            }}
          >
            <group
              ref={(el) => {
                garmentRefs.current[index] = el;
              }}
            >
              <group position={[0, 0, -0.015]}>
                <ChampagneHanger />
              </group>
              <GarmentImage
                imageUrl={product.image}
                name={product.name}
                fallbackColor={product.hex}
                fallbackAccent={product.accentHex}
                opacity={isDimmed ? 0.45 : 1}
                yOffset={
                  product.id === 'mayra-006'
                    ? 0.16
                    : product.id === 'mayra-002'
                    ? 0.13
                    : 0.14
                }
              />

              {/* Hover Floating Label */}
              {isHovered && (
                <Html
                  position={[0, 0.82, 0]}
                  center
                  distanceFactor={5}
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="whitespace-nowrap rounded-lg border border-[#3E4B55] bg-[#1B2229]/95 px-3 py-1.5 text-center shadow-sm backdrop-blur-sm">
                    <p className="text-[10px] font-medium tracking-[0.18em] text-[#84919A] uppercase">
                      {product.category}
                    </p>
                    <p className="font-serif text-sm font-medium text-[#F4F5F3]">
                      {product.name}
                    </p>
                  </div>
                </Html>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
