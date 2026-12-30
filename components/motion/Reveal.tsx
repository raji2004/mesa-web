'use client';

import { cn } from '@/lib/utils';
import type { RevealProps } from '@/types/layout-types';
import { motion } from 'motion/react';

/** Fades and lifts its content in the first time it is scrolled into view. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      // No negative margin: content at the very end of a page could then never appear.
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}>
      {children}
    </motion.div>
  );
}
