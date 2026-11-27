import { router } from 'expo-router';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react-native';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { formatBDT, recentTransactions } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';

export function RecentTransactions() {
  return (
    <>
      <View className="mb-2 mt-1 flex-row items-center justify-between"><Text variant="heading" className="text-[17px]">Recent Transactions</Text><Pressable onPress={() => router.push('/(tabs)/sales')}><Text variant="semibold" className="text-[12px] text-lavender">See All</Text></Pressable></View>
      <Card className="mb-6 px-5 py-1">
        {recentTransactions.map((transaction, index) => {
          const isSale = transaction.kind === 'sale';
          const Icon = isSale ? ArrowDownLeft : ArrowUpRight;
          return <View key={transaction.id} className={`flex-row items-center py-3.5 ${index < recentTransactions.length - 1 ? ' ' : ''}`}>
            <View className="mr-3 h-9 w-9 items-center justify-center rounded-full bg-elevated"><Icon size={17} color={isSale ? colors.lavender : colors.primary}/></View>
            <View className="flex-1"><Text variant="semibold" className="text-[13px]">{transaction.title}</Text><Text variant="muted" className="mt-0.5 text-[12px]">{transaction.detail}</Text></View>
            <Text variant="semibold" className={`text-[13px] ${isSale ? 'text-lavender' : ''}`}>{isSale ? '+' : '−'}{formatBDT(transaction.amount)}</Text>
          </View>;
        })}
      </Card>
    </>
  );
}
