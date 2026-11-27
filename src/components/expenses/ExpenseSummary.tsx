import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionProgress } from '@/src/components/motion/MotionProgress';

export function ExpenseSummary({ total, recordCount }: { total: number; recordCount: number }) {
  return (
    <Card className="mb-6 p-5">
      <View className="flex-row items-center justify-between"><Text variant="muted" className="text-[12px]">Total Expenses</Text><View className="rounded-full bg-elevated px-3.5 py-2"><Text variant="medium" className="text-[12px] text-lavender">This Month</Text></View></View>
      <View className="flex-row items-end justify-between"><MotionCounter value={total} prefix="৳" variant="display" className="mt-1 text-[33px]"/><View className="mb-1 rounded-full bg-elevated px-3.5 py-2"><Text variant="semibold" className="text-[12px]">{recordCount} Records</Text></View></View>
      <View className="mt-3"><MotionProgress value={74} height={7}/></View>
      <Text variant="medium" className="mt-2 text-[12px] text-lavender">8% more than last month</Text>
    </Card>
  );
}
