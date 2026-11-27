import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

export function MotionIn({ children, delay = 0, distance = motion.entranceOffset, style, className }: PropsWithChildren<{ delay?: number; distance?: number; style?: StyleProp<ViewStyle>; className?: string }>) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    progress.value = reduceMotion ? 1 : withDelay(delay, withTiming(1, { duration: motion.duration.entrance, easing: motion.easing, reduceMotion: ReduceMotion.System }));
  }, [delay, progress, reduceMotion]);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: progress.value, transform: [{ translateY: (1 - progress.value) * distance }] }));
  return <Animated.View style={[animatedStyle, style]} className={className}>{children}</Animated.View>;
}
