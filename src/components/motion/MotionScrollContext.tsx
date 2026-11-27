import { createContext, useContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

type ScrollMotionState = {
  scrollY: SharedValue<number>;
  viewportHeight: number;
};

export const MotionScrollContext = createContext<ScrollMotionState | null>(null);
export const MotionRevealContext = createContext<SharedValue<number> | null>(null);
export const MotionHeroContext = createContext<boolean>(false);

export function useMotionRevealProgress() {
  return useContext(MotionRevealContext);
}
