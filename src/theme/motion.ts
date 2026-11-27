import { Easing } from 'react-native-reanimated';

export const motion = {
  duration: { fast: 160, standard: 280, entrance: 420, count: 900, chart: 1100, pulse: 920 },
  stagger: 64,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
  pressScale: 0.975,
  entranceOffset: 14,
} as const;
