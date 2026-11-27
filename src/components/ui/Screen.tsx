import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import Animated, {
  Extrapolation,
  LinearTransition,
  ReduceMotion,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useReducedMotion,
  useScrollOffset,
} from 'react-native-reanimated';
import { elevation, layout } from '@/src/theme/tokens';
import { MotionBackdrop } from '@/src/components/motion/MotionBackdrop';
import { MotionScrollContext } from '@/src/components/motion/MotionScrollContext';
import { Text } from '@/src/components/ui/Text';
import { motion } from '@/src/theme/motion';

export function Screen({ children, stickyTitle }: PropsWithChildren<{ stickyTitle?: string }>) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const scrollRef = useAnimatedRef<ScrollView>();
  const scrollY = useScrollOffset(scrollRef);
  const reduceMotion = useReducedMotion();
  const gutter = width < 360 ? layout.screenGutterCompact : Math.min(32, Math.max(layout.screenGutter, width * 0.065));

  const stickyStyle = useAnimatedStyle(() => {
    if (!stickyTitle || reduceMotion) return { opacity: 0, pointerEvents: 'none' as const };
    const opacity = interpolate(scrollY.value, [44, 88], [0, 1], Extrapolation.CLAMP);
    const translateY = interpolate(scrollY.value, [44, 88], [-6, 0], Extrapolation.CLAMP);
    return {
      opacity,
      transform: [{ translateY }],
    };
  }, [reduceMotion, stickyTitle]);

  return (
    <MotionScrollContext.Provider value={{ scrollY, viewportHeight: height }}>
      <View className="flex-1 bg-background">
        <ScrollView
          ref={scrollRef}
          className="flex-1 bg-background"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: Math.max(insets.top, 8) + 12,
            paddingBottom: Math.max(insets.bottom, 8) + layout.tabBarClearance,
          }}
        >
          <View style={{ width: '100%', maxWidth: layout.contentMaxWidth, alignSelf: 'center', paddingHorizontal: gutter, position: 'relative' }}>
            <MotionBackdrop />
            {children}
          </View>
        </ScrollView>
        {stickyTitle ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.stickyHeader,
              stickyStyle,
              { paddingTop: Math.max(insets.top, 8) + 4 },
            ]}
          >
            <BlurView
              pointerEvents="none"
              tint="dark"
              intensity={38}
              blurMethod="dimezisBlurViewSdk31Plus"
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.stickyBorder} />
            <Text variant="heading" numberOfLines={1} className="text-[15px] tracking-[0.2px]">
              {stickyTitle}
            </Text>
          </Animated.View>
        ) : null}
      </View>
    </MotionScrollContext.Provider>
  );
}

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const transition = LinearTransition.duration(motion.duration.layout).easing(motion.easing).reduceMotion(ReduceMotion.System);
  return <Animated.View layout={transition} className={`rounded-[24px] bg-card p-5 ${className}`} style={elevation.card}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 13, 24, 0.72)',
    overflow: 'hidden',
  },
  stickyBorder: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(216, 184, 245, 0.14)',
  },
});
