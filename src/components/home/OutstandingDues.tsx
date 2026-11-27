import { router } from 'expo-router';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { dashboardSummary } from '@/src/services/mockFinance';
import { MotionCounter } from '@/src/components/motion/MotionCounter';

export function OutstandingDues() {
  return (
    <Card className="mb-6 bg-elevated p-5">
      <View className="flex-row items-center justify-between"><Text variant="heading" className="text-[17px]">Outstanding Dues</Text><Pressable onPress={() => router.push('/dues-tracker')} className="rounded-full bg-background px-3 py-1.5"><Text variant="semibold" className="text-[11px] text-lavender">Manage dues</Text></Pressable></View>
      <Text variant="muted" className="mt-4 text-[12px]">Total outstanding</Text><MotionCounter value={dashboardSummary.receivables} prefix="৳" variant="display" className="mt-0.5 text-[30px]"/><Text variant="muted" className="mt-1 text-[11px]">Customer balances to follow up</Text>
    </Card>
  );
}
