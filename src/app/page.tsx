'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  ShoppingBag,
  Heart,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { MAYRA_COLLECTION } from '@/data/collection';
import {
  FashionProduct,
  ProductVariant,
  ShowroomPhase,
  CameraPreset,
  CartItem,
} from '@/types/fashion';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { LeftEditorialPanel } from '@/components/ui/LeftEditorialPanel';
import { RightProductPanel } from '@/components/ui/RightProductPanel';

const ShowroomScene = dynamic(
  () =>
    import('@/components/showroom/ShowroomScene').then((mod) => mod.ShowroomScene),
  { ssr: false }
);

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [phase, setPhase] = useState<ShowroomPhase>('INITIAL_SHOWROOM');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<FashionProduct | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<FashionProduct | null>(null);

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('showroom');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mq.matches);
      try {
        const savedWishlist = localStorage.getItem('mayra_wishlist');
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        const savedCart = localStorage.getItem('mayra_cart');
        if (savedCart) setCart(JSON.parse(savedCart));
      } catch {
        // Ignore storage errors
      }
    }
    return () => clearTimeout(timer);
  }, []);

  const handleSelectProduct = useCallback((product: FashionProduct) => {
    const idx = MAYRA_COLLECTION.findIndex((p) => p.id === product.id);
    if (idx !== -1) setCurrentIndex(idx);

    setSelectedProduct(product);
    setSelectedVariant(product.variants?.[0] ?? null);
    const firstAvailableSize = product.sizes.find((s) => s.available)?.size ?? null;
    setSelectedSize(firstAvailableSize);
    setCameraPreset('front');
    setZoomLevel(1);
    setPhase('GARMENT_SELECTED');
  }, []);

  const handlePrev = () => {
    const nextIdx =
      (currentIndex - 1 + MAYRA_COLLECTION.length) % MAYRA_COLLECTION.length;
    setCurrentIndex(nextIdx);
    if (phase === 'PRODUCT_PRESENTATION') {
      handleSelectProduct(MAYRA_COLLECTION[nextIdx]);
    }
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % MAYRA_COLLECTION.length;
    setCurrentIndex(nextIdx);
    if (phase === 'PRODUCT_PRESENTATION') {
      handleSelectProduct(MAYRA_COLLECTION[nextIdx]);
    }
  };

  const handleExplore = () => {
    handleSelectProduct(MAYRA_COLLECTION[currentIndex]);
  };

  const handleReturnToRail = () => {
    setSelectedProduct(null);
    setSelectedVariant(null);
    setSelectedSize(null);
    setCameraPreset('showroom');
    setZoomLevel(1);
    setPhase('RAIL_ROTATING');
  };

  const handleAddToBag = () => {
    if (!selectedProduct || !selectedSize) return;
    const item: CartItem = {
      productId: selectedProduct.id,
      variantId: selectedVariant?.id,
      name: selectedProduct.name,
      color: selectedVariant?.color ?? selectedProduct.color,
      size: selectedSize,
      price: selectedVariant?.price ?? selectedProduct.price,
      quantity: 1,
      sku: selectedVariant?.sku ?? selectedProduct.sku,
    };
    const updated = [...cart, item];
    setCart(updated);
    try {
      localStorage.setItem('mayra_cart', JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const handleToggleWishlist = () => {
    if (!selectedProduct) return;
    const exists = wishlist.includes(selectedProduct.id);
    const updated = exists
      ? wishlist.filter((id) => id !== selectedProduct.id)
      : [...wishlist, selectedProduct.id];
    setWishlist(updated);
    try {
      localStorage.setItem('mayra_wishlist', JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const handleWhatsAppEnquiry = () => {
    if (!selectedProduct) return;
    const color = selectedVariant?.color ?? selectedProduct.color;
    const size = selectedSize ?? 'Not Selected';
    const message = encodeURIComponent(
      `Hello Mayra Ethnic Indore, I would like to enquire about:\n` +
        `Product: ${selectedProduct.name}\n` +
        `SKU: ${selectedVariant?.sku ?? selectedProduct.sku}\n` +
        `Colour: ${color}\n` +
        `Size: ${size}`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const isPresenting = phase === 'PRODUCT_PRESENTATION';

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#111418] text-[#F4F5F3]">
      <LoadingScreen visible={isLoading} />

      {/* Top Minimal Showroom Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-[#29343D] bg-[#111418]/85 px-6 py-3.5 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="font-serif text-lg font-medium tracking-[0.18em] text-[#F4F5F3] transition-opacity hover:opacity-80 sm:text-xl">
            MAYRA ETHNIC
          </span>
          <span className="hidden text-[10px] tracking-[0.22em] text-[#84919A] uppercase sm:inline">
            Indore Atelier
          </span>
        </div>

        {/* Camera Controls (visible when presenting) */}
        {isPresenting && (
          <div className="pointer-events-auto hidden items-center gap-1.5 rounded-lg border border-[#3E4B55] bg-[#1B2229]/95 px-2 py-1 md:flex">
            {(['front', 'side', 'back'] as CameraPreset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCameraPreset(preset)}
                className={`rounded px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] uppercase transition ${
                  cameraPreset === preset
                    ? 'bg-[#F4F5F3] text-[#111418]'
                    : 'text-[#C3CCD1] hover:text-[#F4F5F3]'
                }`}
              >
                {preset}
              </button>
            ))}
            <span className="mx-1 h-3.5 w-[1px] bg-[#3E4B55]" />
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.15))}
              aria-label="Zoom in"
              className="p-1 text-[#C3CCD1] hover:text-[#F4F5F3]"
            >
              <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.85, z - 0.15))}
              aria-label="Zoom out"
              className="p-1 text-[#C3CCD1] hover:text-[#F4F5F3]"
            >
              <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => {
                setCameraPreset('front');
                setZoomLevel(1);
                setResetTrigger((t) => t + 1);
              }}
              aria-label="Reset view"
              className="p-1 text-[#C3CCD1] hover:text-[#F4F5F3]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        )}

        {/* Bag & Wishlist Counters */}
        <div className="pointer-events-auto flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-[#C3CCD1]">
            <Heart className="h-4 w-4 text-[#AAB4B8]" strokeWidth={1.5} />
            <span>{wishlist.length}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#C3CCD1]">
            <ShoppingBag className="h-4 w-4 text-[#F4F5F3]" strokeWidth={1.5} />
            <span>{cart.length}</span>
          </div>
        </div>
      </header>

      {/* Center 3D Fashion Showroom Canvas */}
      <div className="absolute inset-0 z-10">
        <ShowroomScene
          products={MAYRA_COLLECTION}
          selectedProduct={selectedProduct}
          selectedVariantHex={selectedVariant?.hex}
          selectedVariantAccentHex={selectedVariant?.accentHex}
          hoveredProduct={hoveredProduct}
          phase={phase}
          cameraPreset={cameraPreset}
          zoomLevel={zoomLevel}
          resetTrigger={resetTrigger}
          reducedMotion={reducedMotion}
          onHoverProduct={setHoveredProduct}
          onSelectProduct={handleSelectProduct}
          onPhaseChange={setPhase}
        />
      </div>

      {/* Foreground Editorial Overlay (Left Storytelling + Right Product Panel) */}
      <div className="pointer-events-none relative z-20 flex h-full w-full flex-col justify-between pt-14 lg:flex-row lg:items-stretch">
        <LeftEditorialPanel
          currentIndex={currentIndex}
          totalCount={MAYRA_COLLECTION.length}
          phase={phase}
          onPrev={handlePrev}
          onNext={handleNext}
          onExplore={handleExplore}
          onReturnToRail={handleReturnToRail}
        />

        {/* Right Product Details Panel or Bottom-Right Interaction Hint */}
        <div className="flex flex-1 items-end justify-end p-4 sm:p-6 lg:p-12">
          {!isPresenting ? (
            <div className="pointer-events-none hidden items-center gap-2 rounded-lg border border-[#3E4B55] bg-[#1B2229]/90 px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-[#AAB4B8] uppercase backdrop-blur-sm lg:flex">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              Select any garment on the rack to inspect
            </div>
          ) : (
            <RightProductPanel
              product={selectedProduct}
              visible={isPresenting}
              selectedVariant={selectedVariant}
              selectedSize={selectedSize}
              isWishlisted={
                selectedProduct ? wishlist.includes(selectedProduct.id) : false
              }
              onSelectVariant={setSelectedVariant}
              onSelectSize={setSelectedSize}
              onAddToBag={handleAddToBag}
              onToggleWishlist={handleToggleWishlist}
              onWhatsAppEnquiry={handleWhatsAppEnquiry}
            />
          )}
        </div>
      </div>
    </main>
  );
}
