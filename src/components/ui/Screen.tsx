import type { PropsWithChildren } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { elevation, layout } from '@/src/theme/tokens';
import { MotionBackdrop } from '@/src/components/motion/MotionBackdrop';

export function Screen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const gutter = width < 360 ? layout.screenGutterCompact : Math.min(32, Math.max(layout.screenGutter, width * 0.065));
  return (
    <ScrollView
      className="flex-1 bg-background"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: Math.max(insets.top, 8) + 12,
        paddingBottom: Math.max(insets.bottom, 8) + layout.tabBarClearance,
      }}
    >
      <View style={{ width: '100%', maxWidth: layout.contentMaxWidth, alignSelf: 'center', paddingHorizontal: gutter, position: 'relative' }}><MotionBackdrop />{children}</View>
    </ScrollView>
  );
}

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <View className={`rounded-[24px] bg-card p-5 ${className}`} style={elevation.card}>{children}</View>;
}
