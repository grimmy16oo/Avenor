import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Text } from './Text';
import { LanguageToggle } from '@/src/components/navigation/LanguageToggle';

export function PageHeader({ title, subtitle, leading, action }: { title: string; subtitle?: string; leading?: ReactNode; action?: ReactNode }) {
  return (
    <View className="mb-6 min-h-[58px] flex-row items-center">
      {leading ? <View className="mr-3">{leading}</View> : null}
      <View className="flex-1 pr-2">
        <Text variant="display" numberOfLines={1} className="text-[26px] leading-[32px]">{title}</Text>
        {subtitle ? <Text variant="muted" numberOfLines={2} className="mt-1 text-[14px] leading-[20px]">{subtitle}</Text> : null}
      </View>
      <View className="ml-2 flex-row items-center gap-2">{action}<LanguageToggle /></View>
    </View>
  );
}
