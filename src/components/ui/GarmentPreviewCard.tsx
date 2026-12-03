'use client';

import React, { useState, useEffect } from 'react';
import { GarmentSilhouette } from '@/types/fashion';

interface GarmentPreviewCardProps {
  name: string;
  category: string;
  imageUrl?: string;
  silhouette: GarmentSilhouette;
  colorHex: string;
  accentHex: string;
}

export function GarmentPreviewCard({
  name,
  category,
  imageUrl,
  silhouette,
  colorHex,
  accentHex,
}: GarmentPreviewCardProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  return (
    <div className="relative mb-4 flex h-44 w-full items-center justify-between overflow-hidden rounded-lg border border-[#3E4B55] bg-[#111418] px-4">
      {imageUrl && !imgError ? (
        <img
          src={imageUrl}
          alt={name}
          onError={() => setImgError(true)}
          className="h-40 w-32 rounded-md object-cover object-top shadow-sm"
        />
      ) : (
        /* Editorial Silhouette Illustration Fallback */
      <svg
        viewBox="0 0 120 140"
        className="h-32 w-28 shrink-0 drop-shadow-sm"
        aria-label={name}
      >
        <defs>
          <linearGradient id={`grad-${silhouette}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colorHex} />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {/* Hanger */}
        <path
          d="M60 12 C60 6, 67 6, 67 12 C67 16, 60 18, 60 22 L32 34 L88 34 Z"
          fill="none"
          stroke="#B49A72"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bodice */}
        <path
          d="M42 34 L78 34 L72 62 L48 62 Z"
          fill={`url(#grad-${silhouette})`}
          stroke={accentHex}
          strokeWidth="1.2"
        />
        {/* Waistband */}
        <rect x="47" y="60" width="26" height="5" fill={accentHex} rx="1" />
        {/* Silhouette Skirt / Drape */}
        {silhouette === 'anarkali' ? (
          <path
            d="M48 65 L72 65 L96 130 L24 130 Z"
            fill={`url(#grad-${silhouette})`}
            stroke={accentHex}
            strokeWidth="1.2"
          />
        ) : silhouette === 'saree' ? (
          <>
            <path
              d="M48 65 L72 65 L80 130 L40 130 Z"
              fill={`url(#grad-${silhouette})`}
              stroke={accentHex}
              strokeWidth="1.2"
            />
            <path
              d="M44 36 L74 64 L68 68 L38 40 Z"
              fill={accentHex}
              opacity="0.85"
            />
          </>
        ) : (
          <path
            d="M48 65 L72 65 L82 126 L38 126 Z"
            fill={`url(#grad-${silhouette})`}
            stroke={accentHex}
            strokeWidth="1.2"
          />
        )}
        {/* Zari Hemline */}
        <line
          x1={silhouette === 'anarkali' ? 26 : 40}
          y1={silhouette === 'anarkali' ? 126 : 122}
          x2={silhouette === 'anarkali' ? 94 : 80}
          y2={silhouette === 'anarkali' ? 126 : 122}
          stroke={accentHex}
          strokeWidth="2.5"
        />
      </svg>
      )}

      {/* Fabric & Craft Swatch Info */}
      <div className="flex flex-col items-end text-right">
        <span className="text-[9px] font-medium tracking-[0.2em] text-[#A99B8A] uppercase">
          {category}
        </span>
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className="h-4 w-4 rounded-full border border-[#DCC8A9]"
            style={{ backgroundColor: colorHex }}
          />
          <span
            className="h-4 w-4 rounded-full border border-[#DCC8A9]"
            style={{ backgroundColor: accentHex }}
          />
        </div>
        <span className="mt-2 text-[10px] text-[#8C6D46]">
          Atelier Silk & Zari
        </span>
      </div>
    </div>
  );
}
