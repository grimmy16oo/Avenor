import { useContext, type PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { MotionHeroContext, MotionScrollContext } from './MotionScrollContext';

type MotionHeroProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  className?: string;
  parallaxDepth?: number;
}>;

/**
 * Scroll-driven hero container providing parallax, depth scaling, and fade on scroll.
 */
export function MotionHero({ children, style, className, parallaxDepth = 24 }: MotionHeroProps) {
  const scrollMotion = useContext(MotionScrollContext);
  const reduceMotion = useReducedMotion();

  const animatedStyle = useAnimatedStyle(() => {
    if (!scrollMotion || reduceMotion) return {};
    const y = scrollMotion.scrollY.value;
    const translateY = interpolate(y, [-80, 0, 240], [14, 0, -parallaxDepth], Extrapolation.CLAMP);
    const scale = interpolate(y, [-80, 0, 240], [1.024, 1, 0.935], Extrapolation.CLAMP);
    const opacity = interpolate(y, [0, 240], [1, 0.72], Extrapolation.CLAMP);
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <MotionHeroContext.Provider value={true}>
      <Animated.View style={[animatedStyle, style]} className={className}>
        {children}
      </Animated.View>
    </MotionHeroContext.Provider>
  );
}
