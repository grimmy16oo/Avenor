import { View, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { formatBDT } from '@/src/services/mockFinance';

export type ExpenseCategoryTotal = { name: string; amount: number; color: string };

export function CategoryBreakdown({ categories, total }: { categories: ExpenseCategoryTotal[]; total: number }) {
  const { width } = useWindowDimensions();
  const compact = width < 390;
  const radius = 49;
  const circumference = 2 * Math.PI * radius;
  const slices = categories.map((category, index) => {
    const precedingAmount = categories.slice(0, index).reduce((sum, item) => sum + item.amount, 0);
    const length = total > 0 ? (category.amount / total) * circumference : 0;
    const offset = total > 0 ? (precedingAmount / total) * circumference : 0;
    return { ...category, length, offset };
  });
  return (
    <Card className="mb-6 p-5">
      <Text variant="heading" className="mb-4 text-[17px]">Spending by Category</Text>
      <View className={compact ? 'items-center' : 'flex-row items-center gap-3'}>
        <View className={`items-center justify-center ${compact ? 'mb-3' : ''}`} style={{ width: compact ? 124 : 142, height: 144 }}>
          <Svg width={compact ? 122 : 134} height={compact ? 122 : 134} viewBox="0 0 120 120">
            <Circle cx="60" cy="60" r={radius} fill="none" stroke="#30293B" strokeWidth={18}/>
            {slices.map((slice) => <Circle key={slice.name} cx="60" cy="60" r={radius} fill="none" stroke={slice.color} strokeWidth={18} strokeDasharray={`${slice.length} ${circumference - slice.length}`} strokeDashoffset={-slice.offset} transform="rotate(-90 60 60)"/>)}
          </Svg>
          <View className="absolute items-center"><Text variant="muted" className="text-[12px]">Total spent</Text><Text variant="heading" className="mt-0.5 text-[15px]">{formatBDT(total)}</Text></View>
        </View>
        <View className={compact ? 'w-full gap-3' : 'flex-1 gap-3'}>
          {categories.map((category) => <View key={category.name} className="flex-row items-start">
            <View className="mr-2 mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }}/>
            <View className="flex-1"><View className="flex-row items-center justify-between"><Text variant="semibold" numberOfLines={1} className="flex-1 text-[12px]">{category.name}</Text><Text variant="semibold" className="ml-1 text-[12px]">{formatBDT(category.amount)}</Text></View><Text variant="muted" className="mt-0.5 text-[12px]">{total > 0 ? Math.round(category.amount / total * 100) : 0}%</Text></View>
          </View>)}
        </View>
      </View>
    </Card>
  );
}
