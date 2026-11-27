import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '@/src/theme/tokens';
import { motion } from '@/src/theme/motion';

/**
 * Organic concentric aura rings for the Voice Ledger microphone hero.
 */
export function VoiceAura({ active, processing = false }: { active: boolean; processing?: boolean }) {
  const reduceMotion = useReducedMotion();
  const outer = useSharedValue(0);
  const inner = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion || (!active && !processing)) {
      cancelAnimation(outer);
      cancelAnimation(inner);
      outer.value = withSpring(0, motion.spring.gentle);
      inner.value = withSpring(0, motion.spring.gentle);
      return;
    }

    const duration = processing ? 900 : 1400;
    outer.value = withRepeat(
      withSequence(
        withTiming(1, { duration, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
        withTiming(0.2, { duration, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
      ),
      -1,
      true,
    );
    inner.value = withDelay(
      260,
      withRepeat(
        withSequence(
          withTiming(1, { duration: duration * 0.85, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
          withTiming(0.25, { duration: duration * 0.85, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
        ),
        -1,
        true,
      ),
    );

    return () => {
      cancelAnimation(outer);
      cancelAnimation(inner);
    };
  }, [active, inner, outer, processing, reduceMotion]);

  const outerStyle = useAnimatedStyle(() => ({
    opacity: active || processing ? 0.14 + outer.value * 0.18 : 0,
    transform: [{ scale: 0.92 + outer.value * 0.34 }],
  }));

  const innerStyle = useAnimatedStyle(() => ({
    opacity: active || processing ? 0.2 + inner.value * 0.22 : 0,
    transform: [{ scale: 0.94 + inner.value * 0.22 }],
  }));

  return (
    <View pointerEvents="none" style={styles.container}>
      <Animated.View style={[styles.ringOuter, outerStyle, { borderColor: colors.lavender, backgroundColor: colors.primary }]} />
      <Animated.View style={[styles.ringInner, innerStyle, { backgroundColor: colors.primary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOuter: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1,
  },
  ringInner: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
  },
});
