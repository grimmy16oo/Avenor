import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { formatBDT } from '@/src/services/mockFinance';

export function ExpenseSummary({ total, recordCount }: { total: number; recordCount: number }) {
  return (
    <Card className="mb-6 p-5">
      <View className="flex-row items-center justify-between"><Text variant="muted" className="text-[12px]">Total Expenses</Text><View className="rounded-full bg-elevated px-3.5 py-2"><Text variant="medium" className="text-[11px] text-lavender">This Month</Text></View></View>
      <View className="flex-row items-end justify-between"><Text variant="display" className="mt-1 text-[33px]">{formatBDT(total)}</Text><View className="mb-1 rounded-full bg-elevated px-3.5 py-2"><Text variant="semibold" className="text-[11px]">{recordCount} Records</Text></View></View>
      <View className="mt-3 h-[7px] overflow-hidden rounded-full bg-elevated"><View className="h-full w-[74%] rounded-full bg-primary"/></View>
      <Text variant="medium" className="mt-2 text-[11px] text-lavender">8% more than last month</Text>
    </Card>
  );
}
