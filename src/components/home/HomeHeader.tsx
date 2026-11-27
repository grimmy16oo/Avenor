import {View} from 'react-native';
import { Text } from '@/src/components/ui/Text';
import { LanguageToggle } from '@/src/components/navigation/LanguageToggle';
import { dashboardSummary } from '@/src/services/mockFinance';

export function HomeHeader() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,';

  return (
    <>
      <View className="mb-6 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="h-11 w-11 items-center justify-center rounded-[15px] bg-primary"><View className="h-[17px] w-[17px] rounded-full bg-background"/><View className="absolute right-[7px] top-[7px] h-[6px] w-[6px] rounded-full bg-white/80"/></View>
          <Text variant="heading" className="ml-3 text-[19px] tracking-[.6px]">AVENOR</Text>
        </View>
        <View className="flex-row items-center gap-3">
          <LanguageToggle />
          <View className="h-11 w-11 items-center justify-center rounded-full bg-primary"><Text variant="semibold" className="text-sm">MB</Text></View>
        </View>
      </View>
      <View className="mb-5">
        <Text variant="muted" className="text-[15px]">{greeting}</Text>
        <Text variant="display" className="mt-0.5 text-[28px]">{dashboardSummary.businessName}</Text>
        <Text variant="muted" className="mt-1 text-[14px]">Here&apos;s your business at a glance.</Text>
      </View>
    </>
  );
}
