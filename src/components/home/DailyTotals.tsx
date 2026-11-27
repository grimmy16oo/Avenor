import { TrendingUp } from 'lucide-react-native';
import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { dashboardSummary } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';
import { MotionCounter } from '@/src/components/motion/MotionCounter';

export function DailyTotals() {
  return (
    <View className="mb-5 flex-row gap-3">
      <Card className="flex-1 px-4 py-4"><View className="mb-3 flex-row items-center"><View className="mr-2 h-7 w-7 items-center justify-center rounded-full bg-primary"><TrendingUp size={14} color="white"/></View><Text variant="muted" className="text-[12px]">Today&apos;s Sales</Text></View><MotionCounter value={dashboardSummary.todaySales} prefix="৳" variant="display" className="text-[22px]"/></Card>
      <Card className="flex-1 px-4 py-4"><View className="mb-3 flex-row items-center"><View className="mr-2 h-7 w-7 items-center justify-center rounded-full bg-lavender"><TrendingUp size={14} color={colors.background} style={{ transform: [{ rotate: '180deg' }] }}/></View><Text variant="muted" className="text-[12px]">Today&apos;s Expenses</Text></View><MotionCounter value={dashboardSummary.todayExpenses} prefix="৳" variant="display" className="text-[22px]"/></Card>
    </View>
  );
}
