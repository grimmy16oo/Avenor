import { useContext, type ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';
import { Text } from './Text';
import { LanguageToggle } from '@/src/components/navigation/LanguageToggle';
import { MotionScrollContext } from '@/src/components/motion/MotionScrollContext';

export function PageHeader({ title, subtitle, leading, action }: { title: string; subtitle?: string; leading?: ReactNode; action?: ReactNode }) {
  const scrollMotion = useContext(MotionScrollContext);
  const reduceMotion = useReducedMotion();

  const headerScrollStyle = useAnimatedStyle(() => {
    if (!scrollMotion || reduceMotion) return {};
    const y = scrollMotion.scrollY.value;
    const opacity = interpolate(y, [0, 96], [1, 0.25], Extrapolation.CLAMP);
    const translateY = interpolate(y, [0, 96], [0, -8], Extrapolation.CLAMP);
    return { opacity, transform: [{ translateY }] };
  });

  return (
    <Animated.View style={headerScrollStyle} className="mb-6 min-h-[58px] flex-row items-center">
      {leading ? <View className="mr-3">{leading}</View> : null}
      <View className="flex-1 pr-2">
        <Text variant="display" numberOfLines={1} className="text-[26px] leading-[32px]">{title}</Text>
        {subtitle ? <Text variant="muted" numberOfLines={2} className="mt-1 text-[14px] leading-[20px]">{subtitle}</Text> : null}
      </View>
      <View className="ml-2 flex-row items-center gap-2">{action}<LanguageToggle /></View>
    </Animated.View>
  );
}
