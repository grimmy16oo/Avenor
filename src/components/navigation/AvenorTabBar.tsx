import { StyleSheet, View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { ArrowLeftRight, House, Landmark, Package, UserRound } from 'lucide-react-native';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';

const icons = {
  index: House,
  transactions: ArrowLeftRight,
  credit: Landmark,
  inventory: Package,
  profile: UserRound,
} as const;

export function AvenorTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: 'transparent', paddingHorizontal: 18, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 8) }}>
      <View className="h-[66px] flex-row items-center overflow-hidden rounded-full bg-card/75 p-[5px]">
        <BlurView pointerEvents="none" tint="dark" intensity={32} blurMethod="dimezisBlurViewSdk31Plus" style={StyleSheet.absoluteFill}/>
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
              onPress={onPress}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              accessibilityRole="button"
              accessibilityLabel={accessibilityLabel}
              accessibilityState={focused ? { selected: true } : {}}
              testID={options.tabBarButtonTestID}
              className={`h-full flex-row items-center justify-center rounded-full ${focused ? 'bg-primary' : ''}`}
              style={{ flex: focused ? 1.65 : 1, marginHorizontal: 1 }}
            >
              <Icon size={21} color={focused ? '#FFFFFF' : colors.secondary} strokeWidth={1.8}/>
              {focused && <Text variant="semibold" numberOfLines={1} className="ml-1.5 text-[10px] text-white">{title}</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
