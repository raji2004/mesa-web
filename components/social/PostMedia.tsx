'use client';

import { FoodImage } from '@/components/layout/FoodImage';
import { Symbol } from '@/components/ui/symbol';
import { coverUrl } from '@/lib/images';
import type { PostMediaProps } from '@/types/social-types';
import { AnimatePresence, motion } from 'motion/react';
import * as React from 'react';

/** The photo. Double-click or double-tap likes it. */
export function PostMedia({ media, title, onDoubleClick }: PostMediaProps) {
  const [burst, setBurst] = React.useState(false);

  return (
    <div
      className="relative touch-manipulation select-none"
      onDoubleClick={() => {
        setBurst(true);
        onDoubleClick();
      }}>
      <FoodImage alt={title} source={coverUrl(media, 1200)} className="aspect-square w-full" />
      <AnimatePresence>
        {burst ? (
          <motion.span
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.3, opacity: 0 }}
            onAnimationComplete={() => setBurst(false)}
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-white drop-shadow-lg">
            <Symbol name="cooking" fill size={112} />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
