import { useContext, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '@/src/theme/tokens';
import { MotionScrollContext } from './MotionScrollContext';

/**
 * Dual-layer ambient backdrop with subtle breathing and scroll-driven parallax.
 */
export function MotionBackdrop() {
  const scrollMotion = useContext(MotionScrollContext);
  const reduceMotion = useReducedMotion();
  const glow = useSharedValue(0.065);
  const drift = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) {
      glow.value = 0.065;
      drift.value = 0;
      return;
    }
    glow.value = withRepeat(
      withTiming(0.105, { duration: 6000, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
      -1,
      true,
    );
    drift.value = withRepeat(
      withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
      -1,
      true,
    );
  }, [drift, glow, reduceMotion]);

  const primaryStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [
      { translateY: (scrollMotion ? scrollMotion.scrollY.value * 0.08 : 0) + drift.value * 10 },
      { translateX: drift.value * -8 },
      { scale: 1 + drift.value * 0.05 },
    ],
  }));

  const secondaryStyle = useAnimatedStyle(() => ({
    opacity: glow.value * 0.55,
    transform: [
      { translateY: (scrollMotion ? scrollMotion.scrollY.value * 0.04 : 0) - drift.value * 12 },
      { translateX: drift.value * 8 },
    ],
  }));

  return (
    <>
      <Animated.View pointerEvents="none" style={[styles.primaryGlow, primaryStyle, { backgroundColor: colors.primary }]} />
      <Animated.View pointerEvents="none" style={[styles.secondaryGlow, secondaryStyle, { backgroundColor: colors.lavender }]} />
    </>
  );
}

const styles = StyleSheet.create({
  primaryGlow: { position: 'absolute', top: 12, right: -116, width: 240, height: 240, borderRadius: 120 },
  secondaryGlow: { position: 'absolute', top: 260, left: -130, width: 210, height: 210, borderRadius: 105 },
});
