'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111418] text-[#F4F5F3]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-[11px] font-medium tracking-[0.32em] text-[#84919A] uppercase">
              Est. Indore
            </p>
            <h1 className="mt-2 font-serif text-4xl font-light tracking-[0.14em] text-[#F4F5F3] sm:text-5xl">
              MAYRA ETHNIC
            </h1>
            <p className="mt-3 font-serif text-base italic text-[#AAB4B8]">
              A World of Timeless Elegance.
            </p>
            <div className="mx-auto mt-8 h-[1px] w-40 overflow-hidden bg-[#29343D]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-[#AAB4B8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
