import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors } from '@/src/theme/tokens';

export function MotionBackdrop() {
  const reduceMotion = useReducedMotion();
  const glow = useSharedValue(0.065);
  useEffect(() => {
    glow.value = reduceMotion ? 0.065 : withRepeat(withTiming(0.1, { duration: 6000, reduceMotion: ReduceMotion.System }), -1, true);
  }, [glow, reduceMotion]);
  const style = useAnimatedStyle(() => ({ opacity: glow.value }));
  return <Animated.View pointerEvents="none" style={[styles.glow, style, { backgroundColor: colors.primary }]}/>;
}

const styles = StyleSheet.create({ glow: { position: 'absolute', top: 12, right: -116, width: 240, height: 240, borderRadius: 120 } });
