import { Easing, ReduceMotion } from 'react-native-reanimated';

export const motion = {
  duration: { fast: 160, standard: 280, entrance: 420, count: 900, chart: 1100, pulse: 920, layout: 320, modal: 300 },
  stagger: 64,
  scrollRevealDistance: 140,
  scrollStaggerFactor: 0.22,
  scrollStaggerMax: 34,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
  pressScale: 0.975,
  entranceOffset: 14,
  spring: {
    snappy: { damping: 22, stiffness: 340, mass: 0.85, reduceMotion: ReduceMotion.System },
    gentle: { damping: 26, stiffness: 210, mass: 1, reduceMotion: ReduceMotion.System },
    pill: { damping: 24, stiffness: 290, mass: 0.8, reduceMotion: ReduceMotion.System },
    sheet: { damping: 28, stiffness: 260, mass: 0.95, reduceMotion: ReduceMotion.System },
  },
} as const;
