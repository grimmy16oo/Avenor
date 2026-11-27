import { useCallback, useEffect, useRef, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { ArrowLeftRight, House, Landmark, Package, UserRound } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';
import { motion } from '@/src/theme/motion';

const icons = {
  index: House,
  transactions: ArrowLeftRight,
  credit: Landmark,
  inventory: Package,
  profile: UserRound,
} as const;

type TabLayout = { x: number; width: number };

function TabItemIcon({
  focused,
  Icon,
}: {
  focused: boolean;
  Icon: typeof House;
}) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(focused ? 1.06 : 1);

  useEffect(() => {
    if (reduceMotion) {
      scale.value = 1;
      return;
    }
    scale.value = withSpring(focused ? 1.06 : 1, motion.spring.snappy);
  }, [focused, reduceMotion, scale]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={iconStyle}>
      <Icon size={21} color={focused ? '#FFFFFF' : colors.secondary} strokeWidth={1.8} />
    </Animated.View>
  );
}

export function AvenorTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const [layouts, setLayouts] = useState<Record<string, TabLayout>>({});
  const initialized = useRef(false);
  const pillX = useSharedValue(0);
  const pillWidth = useSharedValue(0);
  const pillOpacity = useSharedValue(0);

  const handleLayout = useCallback((key: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setLayouts((prev) => {
      const existing = prev[key];
      if (existing && Math.abs(existing.x - x) < 0.5 && Math.abs(existing.width - width) < 0.5) {
        return prev;
      }
      return { ...prev, [key]: { x, width } };
    });
  }, []);

  const activeRoute = state.routes[state.index];
  useEffect(() => {
    const target = activeRoute ? layouts[activeRoute.key] : undefined;
    if (!target || target.width <= 0) return;

    if (!initialized.current || reduceMotion) {
      initialized.current = true;
      pillX.value = target.x;
      pillWidth.value = target.width;
      pillOpacity.value = 1;
      return;
    }

    pillOpacity.value = 1;
    pillX.value = withSpring(target.x, motion.spring.pill);
    pillWidth.value = withSpring(target.width, motion.spring.pill);
  }, [activeRoute, layouts, pillOpacity, pillWidth, pillX, reduceMotion]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: pillOpacity.value,
    width: pillWidth.value,
    transform: [{ translateX: pillX.value }],
  }));

  return (
    <View style={{ backgroundColor: 'transparent', paddingHorizontal: 18, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 8) }}>
      <View className="relative h-[66px] flex-row items-center overflow-hidden rounded-full bg-card/75 p-[5px]">
        <BlurView pointerEvents="none" tint="dark" intensity={32} blurMethod="dimezisBlurViewSdk31Plus" style={StyleSheet.absoluteFill} />
        <Animated.View
          pointerEvents="none"
          style={pillStyle}
          className="absolute bottom-[5px] top-[5px] rounded-full bg-primary"
        />
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const options = descriptors[route.key].options;
          const title = options.title ?? route.name;
          const Icon = icons[route.name as keyof typeof icons] ?? House;
          const accessibilityLabel = options.tabBarAccessibilityLabel ?? title;

          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };

          return (
            <Pressable
              key={route.key}
              onLayout={(event) => handleLayout(route.key, event)}
              onPress={onPress}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              accessibilityRole="button"
              accessibilityLabel={accessibilityLabel}
              accessibilityState={focused ? { selected: true } : {}}
              testID={options.tabBarButtonTestID}
              animateLayout
              scaleTo={0.95}
              className="h-full flex-row items-center justify-center rounded-full"
              style={{ flex: focused ? 1.65 : 1, marginHorizontal: 1 }}
            >
              <TabItemIcon focused={focused} Icon={Icon} />
              {focused && <Text variant="semibold" numberOfLines={1} className="ml-1.5 text-[12px] text-white">{title}</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
