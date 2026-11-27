import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Text } from '@/src/components/ui/Text';

export type TransactionSection = 'sales' | 'expenses';

export function TransactionSwitcher({ value, onChange }: { value: TransactionSection; onChange: (value: TransactionSection) => void }) {
  return <View className="mb-5 flex-row rounded-full bg-card p-1">
    {(['sales', 'expenses'] as const).map((section) => {
      const selected = section === value;
      const title = section === 'sales' ? 'Sales' : 'Expenses';
      return <Pressable key={section} onPress={() => onChange(section)} accessibilityRole="tab" accessibilityState={{ selected }} className={`flex-1 items-center rounded-full py-2.5 ${selected ? 'bg-primary' : ''}`}>
        <Text variant={selected ? 'semibold' : 'medium'} className={`text-[12px] ${selected ? 'text-background' : 'text-secondary'}`}>{title}</Text>
      </Pressable>;
    })}
  </View>;
}
