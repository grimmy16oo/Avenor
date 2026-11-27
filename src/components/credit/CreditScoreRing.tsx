import { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { createAnimatedComponent, Easing, ReduceMotion, useAnimatedProps, useAnimatedReaction, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';
import { motion } from '@/src/theme/motion';
import { useMotionRevealProgress } from '@/src/components/motion/MotionScrollContext';

const AnimatedCircle = createAnimatedComponent(Circle);
const radius = 45;
const circumference = 2 * Math.PI * radius;

export function CreditScoreRing({ score, max = 850 }: { score: number; max?: number }) {
  const reduceMotion = useReducedMotion();
  const revealProgress = useMotionRevealProgress();
  const progress = useSharedValue(reduceMotion ? score / max : 0);
  const halo = useSharedValue(0.12);

  useEffect(() => {
    if (reduceMotion) {
      halo.value = 0.14;
      return;
    }
    halo.value = withRepeat(
      withTiming(0.24, { duration: 2800, easing: Easing.inOut(Easing.ease), reduceMotion: ReduceMotion.System }),
      -1,
      true,
    );
  }, [halo, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) progress.value = score / max;
    else if (!revealProgress || revealProgress.value >= 0.98) progress.value = withTiming(score / max, { duration: motion.duration.chart, easing: motion.easing, reduceMotion: ReduceMotion.System });
    else progress.value = 0;
  }, [max, progress, reduceMotion, revealProgress, score]);
  useAnimatedReaction(() => revealProgress ? revealProgress.value >= 0.98 : true, (visible, previous) => {
    // Reanimated reactions run as UI-thread worklets, where shared-value writes are expected.
    // eslint-disable-next-line react-hooks/immutability
    if (visible && !previous && !reduceMotion) progress.value = withTiming(score / max, { duration: motion.duration.chart, easing: motion.easing, reduceMotion: ReduceMotion.System });
  }, [max, reduceMotion, revealProgress, score]);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: circumference * (1 - progress.value) }));
  const haloStyle = useAnimatedStyle(() => ({
    opacity: halo.value,
    transform: [{ scale: 0.96 + halo.value * 0.25 }],
  }));

  return (
    <View className="h-[118px] w-[118px] items-center justify-center">
      <Animated.View
        pointerEvents="none"
        style={[
          haloStyle,
          { position: 'absolute', width: 102, height: 102, borderRadius: 51, backgroundColor: colors.primary },
        ]}
      />
      <Svg width={118} height={118} viewBox="0 0 118 118" style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx="59" cy="59" r={radius} stroke={colors.elevated} strokeWidth="8" fill="none"/>
        <AnimatedCircle animatedProps={animatedProps} cx="59" cy="59" r={radius} stroke={colors.lavender} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${circumference} ${circumference}`} fill="none"/>
      </Svg>
      <MotionCounter value={score} duration={motion.duration.chart} variant="display" className="text-[27px] text-white"/>
      <Text variant="muted" className="text-[12px]">DEMO SCORE</Text>
    </View>
  );
}
