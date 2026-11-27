import { useCallback, useEffect, useRef, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { MotionPressable } from '@/src/components/motion/MotionPressable';
import { Text } from '@/src/components/ui/Text';
import { motion } from '@/src/theme/motion';

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  accessibilityLabel?: string;
};

type SegmentLayout = { x: number; width: number };

type MotionSegmentedControlProps<T extends string> = {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  containerClassName?: string;
  pillClassName?: string;
  itemClassName?: string;
  textClassName?: string;
  activeTextClassName?: string;
  inactiveTextClassName?: string;
  accessibilityRole?: 'tab' | 'button';
  equalWidth?: boolean;
};

/**
 * Segmented control with a spring-driven gliding pill indicator.
 */
export function MotionSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  containerClassName = 'flex-row rounded-full bg-card p-1',
  pillClassName = 'bg-primary',
  itemClassName = 'py-2.5 px-3',
  textClassName = 'text-[12px]',
  activeTextClassName = 'text-background',
  inactiveTextClassName = 'text-secondary',
  accessibilityRole = 'tab',
  equalWidth = true,
}: MotionSegmentedControlProps<T>) {
  const reduceMotion = useReducedMotion();
  const [layouts, setLayouts] = useState<Record<string, SegmentLayout>>({});
  const hasInitialized = useRef(false);
  const pillX = useSharedValue(0);
  const pillWidth = useSharedValue(0);
  const pillOpacity = useSharedValue(0);

  const handleItemLayout = useCallback((key: T, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setLayouts((prev) => {
      const existing = prev[key];
      if (existing && Math.abs(existing.x - x) < 0.5 && Math.abs(existing.width - width) < 0.5) {
        return prev;
      }
      return { ...prev, [key]: { x, width } };
    });
  }, []);

  useEffect(() => {
    const target = layouts[value];
    if (!target || target.width <= 0) return;

    if (!hasInitialized.current || reduceMotion) {
      hasInitialized.current = true;
      pillX.value = target.x;
      pillWidth.value = target.width;
      pillOpacity.value = 1;
      return;
    }

    pillOpacity.value = 1;
    pillX.value = withSpring(target.x, motion.spring.pill);
    pillWidth.value = withSpring(target.width, motion.spring.pill);
  }, [layouts, pillOpacity, pillWidth, pillX, reduceMotion, value]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: pillOpacity.value,
    width: pillWidth.value,
    transform: [{ translateX: pillX.value }],
  }));

  return (
    <View className={`relative ${containerClassName}`}>
      <Animated.View
        pointerEvents="none"
        style={pillStyle}
        className={`absolute bottom-1 top-1 rounded-full ${pillClassName}`}
      />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <MotionPressable
            key={option.value}
            onLayout={(event) => handleItemLayout(option.value, event)}
            onPress={() => onChange(option.value)}
            scaleTo={0.96}
            accessibilityRole={accessibilityRole}
            accessibilityLabel={option.accessibilityLabel ?? option.label}
            accessibilityState={{ selected }}
            className={`${equalWidth ? 'flex-1' : ''} items-center justify-center rounded-full ${itemClassName}`}
          >
            <Text
              variant={selected ? 'semibold' : 'medium'}
              numberOfLines={1}
              className={`${textClassName} ${selected ? activeTextClassName : inactiveTextClassName}`}
            >
              {option.label}
            </Text>
          </MotionPressable>
        );
      })}
    </View>
  );
}
