import { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

export function MotionProgress({ value, color = '#A77BEA', track = '#272132', height = 7, duration = motion.duration.chart }: { value: number; color?: string; track?: string; height?: number; duration?: number }) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? value : 0);
  useEffect(() => {
    progress.value = reduceMotion ? value : withTiming(value, { duration, easing: motion.easing, reduceMotion: ReduceMotion.System });
  }, [duration, progress, reduceMotion, value]);
  const fillStyle = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(progress.value, 100))}%` } as ViewStyle));
  return <View className="overflow-hidden rounded-full" style={{ height, backgroundColor: track }}><Animated.View className="h-full rounded-full" style={[fillStyle, { backgroundColor: color }]}/></View>;
}
