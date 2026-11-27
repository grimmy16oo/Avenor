import type { PropsWithChildren } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, { LinearTransition, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

// Press event callbacks update Reanimated UI shared values intentionally.
/* eslint-disable react-hooks/immutability */

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
type MotionPressableProps = PropsWithChildren<PressableProps & {
  className?: string;
  scaleTo?: number;
  animateLayout?: boolean;
}>;

/**
 * Tactile pressable with spring-physics scale feedback on the UI thread.
 */
export function MotionPressable({
  children,
  onPressIn,
  onPressOut,
  style,
  scaleTo = motion.pressScale,
  animateLayout = false,
  ...props
}: MotionPressableProps) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const layoutTransition = animateLayout
    ? LinearTransition.duration(motion.duration.layout).easing(motion.easing).reduceMotion(ReduceMotion.System)
    : undefined;

  return (
    <AnimatedPressable
      {...props}
      layout={layoutTransition}
      style={[style, animatedStyle]}
      onPressIn={(event) => {
        if (!reduceMotion) scale.value = withSpring(scaleTo, motion.spring.snappy);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withSpring(1, motion.spring.snappy);
        onPressOut?.(event);
      }}
    >
      {children}
    </AnimatedPressable>
  );
}
