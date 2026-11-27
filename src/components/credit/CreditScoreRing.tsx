import { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { createAnimatedComponent, ReduceMotion, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';
import { motion } from '@/src/theme/motion';

const AnimatedCircle = createAnimatedComponent(Circle);
const radius = 45;
const circumference = 2 * Math.PI * radius;

export function CreditScoreRing({ score, max = 850 }: { score: number; max?: number }) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? score / max : 0);
  useEffect(() => { progress.value = reduceMotion ? score / max : withTiming(score / max, { duration: motion.duration.chart, easing: motion.easing, reduceMotion: ReduceMotion.System }); }, [max, progress, reduceMotion, score]);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: circumference * (1 - progress.value) }));
  return <View className="h-[118px] w-[118px] items-center justify-center"><Svg width={118} height={118} viewBox="0 0 118 118" style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}><Circle cx="59" cy="59" r={radius} stroke={colors.elevated} strokeWidth="8" fill="none"/><AnimatedCircle animatedProps={animatedProps} cx="59" cy="59" r={radius} stroke={colors.lavender} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${circumference} ${circumference}`} fill="none"/></Svg><MotionCounter value={score} duration={motion.duration.chart} variant="display" className="text-[27px] text-white"/><Text variant="muted" className="text-[9px]">DEMO SCORE</Text></View>;
}
