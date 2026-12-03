'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, MessageCircle, Ruler, X, Check } from 'lucide-react';
import { FashionProduct, ProductVariant } from '@/types/fashion';
import { GarmentPreviewCard } from './GarmentPreviewCard';

interface RightProductPanelProps {
  product: FashionProduct | null;
  visible: boolean;
  selectedVariant: ProductVariant | null;
  selectedSize: string | null;
  isWishlisted: boolean;
  onSelectVariant: (variant: ProductVariant) => void;
  onSelectSize: (size: string) => void;
  onAddToBag: () => void;
  onToggleWishlist: () => void;
  onWhatsAppEnquiry: () => void;
}

export function RightProductPanel({
  product,
  visible,
  selectedVariant,
  selectedSize,
  isWishlisted,
  onSelectVariant,
  onSelectSize,
  onAddToBag,
  onToggleWishlist,
  onWhatsAppEnquiry,
}: RightProductPanelProps) {
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const activePrice = selectedVariant?.price ?? product.price;
  const activeColor = selectedVariant?.color ?? product.color;
  const activeSku = selectedVariant?.sku ?? product.sku;
  const discountPct =
    product.originalPrice && product.originalPrice > activePrice
      ? Math.round(((product.originalPrice - activePrice) / product.originalPrice) * 100)
      : 0;

  const handleBagClick = () => {
    if (!selectedSize) return;
    onAddToBag();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.aside
          key={product.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto flex max-h-[calc(100svh-6.5rem)] w-full flex-col overflow-y-auto rounded-xl border border-[#3E4B55] bg-[#1B2229]/95 p-5 shadow-[0_12px_40px_rgb(0,0,0,0.45)] backdrop-blur-md lg:w-[360px]"
        >
          {/* Garment Visual Preview */}
          <GarmentPreviewCard
            name={product.name}
            category={product.category}
            imageUrl={selectedVariant?.image ?? product.image}
            silhouette={product.silhouette}
            colorHex={selectedVariant?.hex ?? product.hex}
            accentHex={selectedVariant?.accentHex ?? product.accentHex}
          />

          {/* Collection Label & Prototype Notice */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium tracking-[0.22em] text-[#84919A] uppercase">
              {product.collectionLabel}
            </span>
            {product.isSamplePrototype && (
              <span className="rounded border border-[#3E4B55] bg-[#111418] px-1.5 py-0.5 text-[9px] font-medium tracking-wider text-[#AAB4B8] uppercase">
                Sample
              </span>
            )}
          </div>

          {/* Product Title */}
          <h2 className="mt-2 font-serif text-2xl leading-snug font-normal text-[#F4F5F3]">
            {product.name}
          </h2>

          {/* Pricing */}
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-lg font-medium text-[#F4F5F3]">
              {activePrice > 0
                ? `₹${activePrice.toLocaleString('en-IN')}`
                : 'Price on Enquiry'}
            </span>
            {product.originalPrice && product.originalPrice > 0 && (
              <span className="text-xs text-[#84919A] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            {discountPct > 0 && (
              <span className="text-[11px] font-medium text-[#AAB4B8]">
                ({discountPct}% OFF)
              </span>
            )}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#C3CCD1]">
            {product.description}
          </p>

          {/* Colour Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mt-4 border-t border-[#E9DFD0] pt-4">
              <p className="text-[10px] font-medium tracking-[0.18em] text-[#A99B8A] uppercase">
                Colour: <span className="text-[#29221F]">{activeColor}</span>
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                {product.variants.map((variant) => {
                  const isActive =
                    (selectedVariant?.id ?? product.variants?.[0]?.id) === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onSelectVariant(variant)}
                      aria-label={`Select colour ${variant.color}`}
                      className={`h-6 w-6 rounded-full border transition ${
                        isActive
                          ? 'scale-110 border-[#29221F] ring-2 ring-[#B49A72]/40'
                          : 'border-[#DCC8A9] hover:scale-105'
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection */}
          <div className="mt-4 border-t border-[#3E4B55] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium tracking-[0.18em] text-[#84919A] uppercase">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="flex items-center gap-1 text-[10px] font-medium tracking-wider text-[#AAB4B8] uppercase hover:text-[#F4F5F3] hover:underline"
              >
                <Ruler className="h-3 w-3" strokeWidth={1.5} />
                Size Guide
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-6 gap-1.5">
              {product.sizes.map((s) => {
                const isSelected = selectedSize === s.size;
                return (
                  <button
                    key={s.size}
                    type="button"
                    disabled={!s.available}
                    onClick={() => onSelectSize(s.size)}
                    className={`h-9 rounded-lg border text-xs font-medium transition ${
                      !s.available
                        ? 'cursor-not-allowed border-[#29343D] bg-[#111418]/60 text-[#596873] line-through'
                        : isSelected
                        ? 'border-[#F4F5F3] bg-[#F4F5F3] text-[#111418]'
                        : 'border-[#3E4B55] bg-[#111418] text-[#C3CCD1] hover:border-[#AAB4B8]'
                    }`}
                  >
                    {s.size}
                  </button>
                );
              })}
            </div>

            {showSizeGuide && (
              <div className="mt-3 rounded-lg border border-[#3E4B55] bg-[#111418] p-3 text-[11px] text-[#C3CCD1]">
                <div className="flex items-center justify-between font-medium text-[#F4F5F3]">
                  <span>Standard Indian Ethnic Sizing (Inches)</span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(false)}
                    aria-label="Close size guide"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-1.5 text-[#84919A]">
                  XS: Bust 32 | S: Bust 34 | M: Bust 36 | L: Bust 38 | XL: Bust 40 | XXL: Bust 42
                </p>
              </div>
            )}
          </div>

          {/* Product Attributes */}
          <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#3E4B55] pt-4 text-[11px]">
            <div>
              <dt className="text-[#84919A]">Fabric</dt>
              <dd className="font-medium text-[#F4F5F3]">{product.fabric}</dd>
            </div>
            <div>
              <dt className="text-[#84919A]">Occasion</dt>
              <dd className="font-medium text-[#F4F5F3]">{product.occasion}</dd>
            </div>
            {product.embroidery && (
              <div>
                <dt className="text-[#84919A]">Craft</dt>
                <dd className="font-medium text-[#F4F5F3]">{product.embroidery}</dd>
              </div>
            )}
            <div>
              <dt className="text-[#84919A]">SKU</dt>
              <dd className="font-medium text-[#F4F5F3]">{activeSku}</dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              disabled={!selectedSize}
              onClick={handleBagClick}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#F4F5F3] text-xs font-medium tracking-[0.2em] text-[#111418] uppercase transition hover:bg-[#C3CCD1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                  {selectedSize ? 'Add to Bag' : 'Select a Size'}
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onToggleWishlist}
                className={`flex h-10 items-center justify-center gap-1.5 rounded-lg border text-[11px] font-medium tracking-[0.14em] uppercase transition ${
                  isWishlisted
                    ? 'border-[#AAB4B8] bg-[#29343D] text-[#F4F5F3]'
                    : 'border-[#3E4B55] bg-transparent text-[#C3CCD1] hover:border-[#AAB4B8]'
                }`}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                  fill={isWishlisted ? '#AAB4B8' : 'none'}
                />
                {isWishlisted ? 'Saved' : 'Wishlist'}
              </button>

              <button
                type="button"
                onClick={onWhatsAppEnquiry}
                className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#3E4B55] bg-transparent text-[11px] font-medium tracking-[0.14em] text-[#C3CCD1] uppercase transition hover:border-[#AAB4B8] hover:text-[#F4F5F3]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                Enquire
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
