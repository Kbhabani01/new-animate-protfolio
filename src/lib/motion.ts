import type { Transition } from 'framer-motion';

/** One spring for the whole site so every movement feels like the same material. */
export const SPRING: Transition = { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 };

/** Faster spring for small UI (nav pill, hover lifts, buttons). */
export const SNAPPY: Transition = { type: 'spring', stiffness: 320, damping: 26 };

/** Long, soft ease-out for reveals. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Seconds between siblings in a staggered reveal. */
export const STAGGER = 0.08;
