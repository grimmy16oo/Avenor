import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

function WaveBar({ index, active }: { index: number; active: boolean }) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0.15);
  useEffect(() => {
    if (!active || reduceMotion) { progress.value = 0.15 + ((index * 7) % 10) / 18; return; }
    progress.value = withDelay(index * 36, withRepeat(withSequence(withTiming(1, { duration: motion.duration.pulse / 2, reduceMotion: ReduceMotion.System }), withTiming(0.12, { duration: motion.duration.pulse / 2, reduceMotion: ReduceMotion.System })), -1, true));
  }, [active, index, progress, reduceMotion]);
  const style = useAnimatedStyle(() => ({ height: 5 + progress.value * 25, opacity: 0.38 + progress.value * 0.62 }));
  return <Animated.View style={style} className="mx-[2px] w-[3px] rounded-full bg-lavender"/>;
}

export function Waveform({ active, bars = 19 }: { active: boolean; bars?: number }) {
  return <View accessibilityLabel={active ? 'Animated audio waveform preview' : 'Audio waveform idle'} className="h-9 flex-row items-center justify-center">{Array.from({ length: bars }, (_, index) => <WaveBar key={index} index={index} active={active}/>)}</View>;
}
