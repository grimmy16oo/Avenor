import type { PropsWithChildren } from 'react';
import { useCallback, useContext, useEffect, useState } from 'react';
import type { LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  Extrapolation,
  ReduceMotion,
  interpolate,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';
import { MotionHeroContext, MotionRevealContext, MotionScrollContext } from './MotionScrollContext';

export function MotionIn({
  children,
  delay = 0,
  distance = motion.entranceOffset,
  direction = 'up',
  scrollMotionEnabled = true,
  style,
  className,
}: PropsWithChildren<{
  delay?: number;
  distance?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  scrollMotionEnabled?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
}>) {
  const scrollMotion = useContext(MotionScrollContext);
  const parentReveal = useContext(MotionRevealContext);
  const inHero = useContext(MotionHeroContext);
  const reduceMotion = useReducedMotion();
  const [initialViewport, setInitialViewport] = useState(!scrollMotion);
  const layoutY = useSharedValue(Number.MAX_SAFE_INTEGER);
  const entrance = useSharedValue(reduceMotion ? 1 : 0);
  const hasEntered = useSharedValue(!scrollMotion);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    if (!scrollMotion) return;
    const y = event.nativeEvent.layout.y;
    // Reanimated shared values are intentionally written from layout callbacks.
    // eslint-disable-next-line react-hooks/immutability
    layoutY.value = y;
    if (y <= scrollMotion.viewportHeight * 0.92) {
      // eslint-disable-next-line react-hooks/immutability
      hasEntered.value = true;
      setInitialViewport(true);
    }
  }, [hasEntered, layoutY, scrollMotion]);

  useEffect(() => {
    if (reduceMotion) {
      entrance.value = 1;
      return;
    }
    entrance.value = initialViewport || !scrollMotion
      ? withDelay(delay, withTiming(1, { duration: motion.duration.entrance, easing: motion.easing, reduceMotion: ReduceMotion.System }))
      : 1;
  }, [delay, entrance, initialViewport, reduceMotion, scrollMotion]);

  const rawRevealProgress = useDerivedValue(() => {
    if (!scrollMotion) return 1;
    const pixelsIntoView = scrollMotion.scrollY.value + scrollMotion.viewportHeight - layoutY.value;
    const staggerOffset = Math.min(delay * motion.scrollStaggerFactor, motion.scrollStaggerMax);
    return Math.max(0, Math.min(1, (pixelsIntoView + staggerOffset) / motion.scrollRevealDistance));
  }, [delay, scrollMotion]);

  useAnimatedReaction(() => rawRevealProgress.value >= 1, (entered) => {
    // eslint-disable-next-line react-hooks/immutability
    if (entered) hasEntered.value = true;
  });

  const revealProgress = useDerivedValue(() => (hasEntered.value ? 1 : rawRevealProgress.value));
  const effectiveRevealProgress = useDerivedValue(() =>
    parentReveal ? Math.min(parentReveal.value, entrance.value) : Math.max(revealProgress.value, entrance.value),
  );

  const useContinuousScroll = Boolean(scrollMotion && !parentReveal && !inHero && scrollMotionEnabled && !reduceMotion);

  const animatedStyle = useAnimatedStyle(() => {
    const progress = effectiveRevealProgress.value;
    const offset = (1 - progress) * distance;
    const baseTranslateX = direction === 'left' ? -offset : direction === 'right' ? offset : 0;
    const baseTranslateY = direction === 'up' ? offset : 0;
    const baseScale = 0.985 + progress * 0.015;

    if (!useContinuousScroll || !scrollMotion || layoutY.value === Number.MAX_SAFE_INTEGER) {
      return {
        opacity: progress,
        transform: [{ translateX: baseTranslateX }, { translateY: baseTranslateY }, { scale: baseScale }],
      };
    }

    const viewportTop = scrollMotion.scrollY.value;
    const viewportBottom = viewportTop + scrollMotion.viewportHeight;
    const enterRatio = interpolate(viewportBottom - layoutY.value, [-10, 170], [0, 1], Extrapolation.CLAMP);
    const exitRatio = interpolate(layoutY.value - viewportTop, [-170, 36], [0, 1], Extrapolation.CLAMP);
    const depth = Math.min(enterRatio, exitRatio);

    return {
      opacity: progress * (0.68 + 0.32 * depth),
      transform: [
        { translateX: baseTranslateX },
        { translateY: baseTranslateY + (1 - enterRatio) * 18 },
        { scale: baseScale * (0.955 + 0.045 * depth) },
      ],
    };
  });

  return (
    <MotionRevealContext.Provider value={effectiveRevealProgress}>
      <Animated.View onLayout={onLayout} style={[animatedStyle, style]} className={className}>
        {children}
      </Animated.View>
    </MotionRevealContext.Provider>
  );
}
