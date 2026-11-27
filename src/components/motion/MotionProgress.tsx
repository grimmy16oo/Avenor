import { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, { ReduceMotion, useAnimatedReaction, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';
import { useMotionRevealProgress } from './MotionScrollContext';

export function MotionProgress({ value, color = '#A77BEA', track = '#272132', height = 7, duration = motion.duration.chart }: { value: number; color?: string; track?: string; height?: number; duration?: number }) {
  const reduceMotion = useReducedMotion();
  const revealProgress = useMotionRevealProgress();
  const progress = useSharedValue(reduceMotion ? value : 0);
  useEffect(() => {
    if (reduceMotion) progress.value = value;
    else if (!revealProgress || revealProgress.value >= 0.98) progress.value = withTiming(value, { duration, easing: motion.easing, reduceMotion: ReduceMotion.System });
    else progress.value = 0;
  }, [duration, progress, reduceMotion, revealProgress, value]);
  useAnimatedReaction(() => revealProgress ? revealProgress.value >= 0.98 : true, (visible, previous) => {
    // Reanimated reactions run as UI-thread worklets, where shared-value writes are expected.
    // eslint-disable-next-line react-hooks/immutability
    if (visible && !previous && !reduceMotion) progress.value = withTiming(value, { duration, easing: motion.easing, reduceMotion: ReduceMotion.System });
  }, [duration, reduceMotion, revealProgress, value]);
  const fillStyle = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(progress.value, 100))}%` } as ViewStyle));
  return <View className="overflow-hidden rounded-full" style={{ height, backgroundColor: track }}><Animated.View className="h-full rounded-full" style={[fillStyle, { backgroundColor: color }]}/></View>;
}
