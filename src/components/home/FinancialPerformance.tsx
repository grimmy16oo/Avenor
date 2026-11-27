import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { CashFlowChart } from './CashFlowChart';

export function FinancialPerformance() {
  return <Card className="mb-6 p-5">
    <View className="mb-2 flex-row items-center justify-between"><Text variant="heading" className="text-[16px]">7-day cash flow</Text><View className="rounded-full bg-primary/15 px-3 py-1.5"><Text variant="medium" className="text-[12px] text-lavender">Demo data</Text></View></View>
    <Text variant="muted" className="mb-3 text-[12px]">Daily sales trend · sample week</Text>
    <CashFlowChart />
    <Text variant="muted" className="mt-2 text-center text-[12px]">Illustrative only · not bank-verified</Text>
  </Card>;
}
