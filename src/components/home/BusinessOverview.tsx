import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { dashboardSummary } from '@/src/services/mockFinance';
import { MotionCounter } from '@/src/components/motion/MotionCounter';

const netFlow = dashboardSummary.todaySales - dashboardSummary.todayExpenses;

export function BusinessOverview() {
  return (
    <Card className="mb-6  px-5 py-5">
      <View className="flex-row items-center justify-between"><Text variant="heading" className="text-[15px]">Business Overview</Text><View className="rounded-full bg-primary/15 px-3.5 py-2"><Text variant="medium" className="text-[11px] text-lavender">Today</Text></View></View>
      <Text variant="medium" className="mt-5 text-[13px] text-secondary">Net Cash Flow</Text>
      <MotionCounter value={netFlow} prefix="৳" variant="display" className="mt-0.5 text-[34px] text-lavender"/>
      <Text variant="muted" className="mt-1 text-[12px]">Sales less expenses</Text>
      <View className="mt-5 flex-row gap-2.5">
        <View className="flex-1 rounded-2xl bg-elevated px-3.5 py-3.5"><Text variant="muted" className="text-[11px]">Today&apos;s Sales</Text><MotionCounter value={dashboardSummary.todaySales} prefix="৳" variant="semibold" className="mt-1 text-[15px]"/></View>
        <View className="flex-1 rounded-2xl bg-elevated px-3.5 py-3.5"><Text variant="muted" className="text-[11px]">Today&apos;s Expenses</Text><MotionCounter value={dashboardSummary.todayExpenses} prefix="৳" variant="semibold" className="mt-1 text-[15px]"/></View>
      </View>
    </Card>
  );
}
