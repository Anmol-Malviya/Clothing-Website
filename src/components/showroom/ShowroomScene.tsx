'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useThree, ThreeEvent } from '@react-three/fiber';
import gsap from 'gsap';
import { FashionProduct, ShowroomPhase, CameraPreset } from '@/types/fashion';
import { ShowroomEnvironment } from './ShowroomEnvironment';
import { ClothingRail } from './ClothingRail';
import { ChampagneHanger } from './GarmentMesh';
import { GarmentImage } from './GarmentImage';

interface ShowroomSceneProps {
  products: FashionProduct[];
  selectedProduct: FashionProduct | null;
  selectedVariantHex?: string;
  selectedVariantAccentHex?: string;
  hoveredProduct: FashionProduct | null;
  phase: ShowroomPhase;
  cameraPreset: CameraPreset;
  zoomLevel: number;
  resetTrigger: number;
  reducedMotion: boolean;
  onHoverProduct: (product: FashionProduct | null) => void;
  onSelectProduct: (product: FashionProduct, worldPos?: THREE.Vector3) => void;
  onPhaseChange: (phase: ShowroomPhase) => void;
}

const PRESENTATION_TARGET = new THREE.Vector3(-0.06, -0.02, 1.45);

function CameraRig({
  phase,
  cameraPreset,
  zoomLevel,
  reducedMotion,
}: {
  phase: ShowroomPhase;
  cameraPreset: CameraPreset;
  zoomLevel: number;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const lookAtTarget = useRef(new THREE.Vector3(-0.2, 0.05, -0.8));

  useEffect(() => {
    const duration = reducedMotion ? 0.25 : 1.25;
    let targetPos = new THREE.Vector3(-0.15, 0.45, 5.1);
    let targetLook = new THREE.Vector3(-0.2, 0.05, -0.8);

    if (
      phase === 'GARMENT_SELECTED' ||
      phase === 'GARMENT_DETACHING' ||
      phase === 'GARMENT_TRANSITIONING'
    ) {
      targetPos = new THREE.Vector3(0.05, 0.35, 4.4);
      targetLook = new THREE.Vector3(0.0, 0.05, 0.2);
    } else if (phase === 'PRODUCT_PRESENTATION') {
      const zOffset = cameraPreset === 'detail' ? 3.5 : 4.35 / zoomLevel;
      targetPos = new THREE.Vector3(0.16, 0.28, zOffset);
      targetLook = new THREE.Vector3(0.16, 0.14, 1.45);
    }

    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration,
        ease: 'power3.inOut',
      },
      0
    );
    tl.to(
      lookAtTarget.current,
      {
        x: targetLook.x,
        y: targetLook.y,
        z: targetLook.z,
        duration,
        ease: 'power3.inOut',
        onUpdate: () => {
          camera.lookAt(lookAtTarget.current);
        },
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [phase, cameraPreset, zoomLevel, reducedMotion, camera]);

  return null;
}

export function ShowroomScene({
  products,
  selectedProduct,
  selectedVariantHex,
  selectedVariantAccentHex,
  hoveredProduct,
  phase,
  cameraPreset,
  zoomLevel,
  resetTrigger,
  reducedMotion,
  onHoverProduct,
  onSelectProduct,
  onPhaseChange,
}: ShowroomSceneProps) {
  const heroGarmentRef = useRef<THREE.Group>(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const startPosRef = useRef(new THREE.Vector3(-0.25, 0.28, -0.8));
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);

  const handleSelectFromRack = (product: FashionProduct, worldPos: THREE.Vector3) => {
    startPosRef.current.copy(worldPos);
    onSelectProduct(product, worldPos);
  };

  // Run forward cinematic transformation when a product is selected
  useEffect(() => {
    if (!selectedProduct) {
      setHeroVisible(false);
      return;
    }

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
    }

    const obj = heroGarmentRef.current;
    if (!obj) return;

    if (reducedMotion) {
      obj.position.copy(PRESENTATION_TARGET);
      obj.rotation.set(0, 0, 0);
      obj.scale.set(1.22, 1.22, 1.22);
      setHeroVisible(true);
      onPhaseChange('PRODUCT_PRESENTATION');
      return;
    }

    setHeroVisible(true);
    obj.position.copy(startPosRef.current);
    obj.rotation.set(0, 0.08, 0);
    obj.scale.set(0.92, 0.92, 0.92);

    const tl = gsap.timeline({
      onComplete: () => {
        onPhaseChange('PRODUCT_PRESENTATION');
      },
    });
    activeTimelineRef.current = tl;

    // PHASE 01 & 02: Selection & Detachment from hanger
    tl.call(() => onPhaseChange('GARMENT_DETACHING'), [], 0);
    tl.to(obj.position, {
      x: startPosRef.current.x,
      y: startPosRef.current.y + 0.08,
      z: startPosRef.current.z + 0.45,
      duration: 0.55,
      ease: 'power2.out',
    });

    // PHASE 03 & 04: Forward Movement & Hero Presentation
    tl.call(() => onPhaseChange('GARMENT_TRANSITIONING'), [], 0.55);
    tl.to(
      obj.position,
      {
        x: PRESENTATION_TARGET.x,
        y: PRESENTATION_TARGET.y,
        z: PRESENTATION_TARGET.z,
        duration: 1.05,
        ease: 'power3.inOut',
      },
      0.55
    );
    tl.to(
      obj.rotation,
      {
        y: 0,
        duration: 1.05,
        ease: 'power2.inOut',
      },
      0.55
    );
    tl.to(
      obj.scale,
      {
        x: 1.08,
        y: 1.08,
        z: 1.08,
        duration: 1.05,
        ease: 'power2.out',
      },
      0.55
    );

    return () => {
      tl.kill();
    };
  }, [selectedProduct, reducedMotion]);

  // Apply camera preset rotation when presenting
  useEffect(() => {
    if (phase !== 'PRODUCT_PRESENTATION' || !heroGarmentRef.current) return;
    let targetY = 0;
    if (cameraPreset === 'side') targetY = Math.PI / 2;
    else if (cameraPreset === 'back') targetY = Math.PI;
    gsap.to(heroGarmentRef.current.rotation, {
      y: targetY,
      duration: 0.6,
      ease: 'power2.out',
    });
  }, [cameraPreset, resetTrigger, phase]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (phase !== 'PRODUCT_PRESENTATION') return;
    e.stopPropagation();
    isDragging.current = true;
    lastPointerX.current = e.clientX;
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current || !heroGarmentRef.current) return;
    const dx = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;
    heroGarmentRef.current.rotation.y += dx * 0.012;
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [-0.15, 0.45, 5.1], fov: 38, near: 0.1, far: 50 }}
      className="h-full w-full"
    >
      <CameraRig
        phase={phase}
        cameraPreset={cameraPreset}
        zoomLevel={zoomLevel}
        reducedMotion={reducedMotion}
      />

      <ShowroomEnvironment />

      {/* Stationary Rectangular Clothing Rack */}
      <ClothingRail
        products={products}
        selectedProductId={selectedProduct?.id ?? null}
        hoveredProductId={hoveredProduct?.id ?? null}
        phase={phase}
        onHoverProduct={onHoverProduct}
        onSelectProduct={handleSelectFromRack}
      />

      {/* Selected Garment Traveling Forward & Presented in Hero Position */}
      <group
        ref={heroGarmentRef}
        visible={heroVisible}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {selectedProduct && (
          <>
            <group position={[0, 0, -0.015]}>
              <ChampagneHanger />
            </group>
            <GarmentImage
              imageUrl={selectedProduct.image}
              name={selectedProduct.name}
              fallbackColor={selectedVariantHex || selectedProduct.hex}
              fallbackAccent={selectedVariantAccentHex || selectedProduct.accentHex}
              yOffset={
                selectedProduct.id === 'mayra-006'
                  ? 0.16
                  : selectedProduct.id === 'mayra-002'
                  ? 0.13
                  : 0.14
              }
            />
          </>
        )}
      </group>
    </Canvas>
  );
}
