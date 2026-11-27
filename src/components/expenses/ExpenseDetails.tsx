import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import type { ExpenseRecord } from '@/src/types/finance';
import { formatBDT } from '@/src/services/mockFinance';

export function ExpenseDetails({ expense, onEdit, onDelete }: { expense: ExpenseRecord; onEdit: () => void; onDelete: () => void }) {
  return (
    <Card className="mb-6 bg-elevated p-5">
      <Text variant="heading" className="text-[17px]">{expense.title}</Text><Text variant="display" className="mt-1 text-[29px] text-lavender">{formatBDT(expense.amount)}</Text>
      <View className="my-4"/>
      {[['Category', expense.category], ['Date', expense.date], ['Payment', expense.payment], ['Notes', expense.note || '—']].map(([label, value]) => <View key={label} className="mb-3 flex-row justify-between"><Text variant="muted" className="text-[12px]">{label}</Text><Text variant="semibold" numberOfLines={1} className="ml-4 max-w-[65%] text-right text-[12px]">{value}</Text></View>)}
      <View className="mt-2 flex-row gap-3"><Pressable onPress={onEdit} className="flex-1 items-center rounded-full bg-primary py-3"><Text variant="semibold" className="text-[13px]">Edit</Text></Pressable><Pressable onPress={onDelete} className="flex-1 items-center rounded-full   bg-background py-3"><Text variant="semibold" className="text-[13px]">Delete</Text></Pressable></View>
    </Card>
  );
}
