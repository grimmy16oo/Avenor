import type { PropsWithChildren } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

// Press event callbacks update Reanimated UI shared values intentionally.
/* eslint-disable react-hooks/immutability */

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
type MotionPressableProps = PropsWithChildren<PressableProps & { className?: string }>;

export function MotionPressable({ children, onPressIn, onPressOut, style, ...props }: MotionPressableProps) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <AnimatedPressable {...props} style={[style, animatedStyle]} onPressIn={(event) => { if (!reduceMotion) scale.value = withTiming(motion.pressScale, { duration: motion.duration.fast, reduceMotion: ReduceMotion.System }); onPressIn?.(event); }} onPressOut={(event) => { scale.value = withTiming(1, { duration: motion.duration.fast, reduceMotion: ReduceMotion.System }); onPressOut?.(event); }}>{children}</AnimatedPressable>;
}
