import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export function MotionSkeleton({ lines = 3 }: { lines?: number }) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(reduceMotion ? 0.55 : 0.32);
  useEffect(() => { opacity.value = reduceMotion ? 0.55 : withRepeat(withTiming(0.7, { duration: 760, reduceMotion: ReduceMotion.System }), -1, true); }, [opacity, reduceMotion]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <View accessibilityLabel="Loading demo content" className="gap-2 py-2">{Array.from({ length: lines }, (_, index) => <Animated.View key={index} style={style} className={`h-3 rounded-full bg-elevated ${index === lines - 1 ? 'w-2/3' : 'w-full'}`}/>)}</View>;
}
