import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Fades and lifts its children into view once, when they scroll on screen. */
export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0, y = 28 }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
};

interface MaskLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** One line of a headline that slides up from behind a mask. Stack several for a staggered reveal. */
export const MaskLine: React.FC<MaskLineProps> = ({ children, delay = 0, className = '' }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  // Watch the clipping wrapper, not the moving child: a child translated fully out of an
  // overflow-hidden parent never counts as "in view", so it would never animate in.
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: inView || reduce ? '0%' : '110%' }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
};
