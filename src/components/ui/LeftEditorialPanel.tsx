'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { ShowroomPhase } from '@/types/fashion';

interface LeftEditorialPanelProps {
  currentIndex: number;
  totalCount: number;
  phase: ShowroomPhase;
  onPrev: () => void;
  onNext: () => void;
  onExplore: () => void;
  onReturnToRail: () => void;
}

export function LeftEditorialPanel({
  currentIndex,
  totalCount,
  phase,
  onPrev,
  onNext,
  onExplore,
  onReturnToRail,
}: LeftEditorialPanelProps) {
  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalCount).padStart(2, '0');
  const isPresenting = phase === 'PRODUCT_PRESENTATION';

  return (
    <aside className="pointer-events-none flex w-full shrink-0 flex-col justify-between px-6 py-6 sm:px-8 sm:py-8 lg:w-[320px] lg:py-12 lg:pl-[52px] lg:pr-4">
      {/* Top Brand Storytelling */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto w-full max-w-[290px]"
      >
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#AAB4B8] uppercase">
          MAYRA ETHNIC / EST. INDORE
        </p>

        <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.04] font-medium tracking-[-0.01em] text-[#F4F5F3] sm:text-[2.85rem] lg:text-[3.125rem]">
          Elegance,
          <br />
          Woven Into
          <br />
          <span className="italic text-[#C3CCD1]">Every Moment.</span>
        </h1>

        <p className="mt-5 text-[15px] leading-[1.6] font-medium text-[#D0D6D9]">
          Discover thoughtfully curated ethnic fashion where timeless Indian
          craftsmanship meets contemporary elegance.
        </p>
      </motion.div>

      {/* Bottom Collection Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mt-8 flex flex-col gap-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#84919A] uppercase">
            DISCOVER THE COLLECTION
          </span>
          <span className="h-[1px] w-8 bg-[#3E4B55]" />
          <AnimatePresence mode="wait">
            <motion.span
              key={formattedIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="font-serif text-sm tracking-widest text-[#F4F5F3]"
            >
              {formattedIndex} / {formattedTotal}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous outfit"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3E4B55] bg-[#1B2229] text-[#F4F5F3] transition hover:border-[#AAB4B8] hover:bg-[#29343D]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next outfit"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3E4B55] bg-[#1B2229] text-[#F4F5F3] transition hover:border-[#AAB4B8] hover:bg-[#29343D]"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>

          {isPresenting ? (
            <button
              type="button"
              onClick={onReturnToRail}
              className="flex h-10 items-center gap-2 rounded-lg border border-[#F4F5F3] bg-[#F4F5F3] px-4 text-[11px] font-medium tracking-[0.18em] text-[#111418] uppercase transition hover:bg-[#C3CCD1]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              Back to Collection
            </button>
          ) : (
            <button
              type="button"
              onClick={onExplore}
              className="flex h-10 items-center gap-2 rounded-lg border border-[#AAB4B8]/60 bg-[#1B2229] px-4 text-[11px] font-medium tracking-[0.18em] text-[#F4F5F3] uppercase transition hover:border-[#F4F5F3] hover:bg-[#29343D]"
            >
              Explore Collection
            </button>
          )}
        </div>
      </motion.div>
    </aside>
  );
}
