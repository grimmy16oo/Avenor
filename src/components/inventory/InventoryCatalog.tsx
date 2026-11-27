import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';
import { Search, Shirt, ShoppingBag } from 'lucide-react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import { formatBDT } from '@/src/services/mockFinance';
import type { InventoryItem } from '@/src/types/finance';
import { colors } from '@/src/theme/tokens';

const filterOptions = [
  { value: 'All', label: 'All' },
  { value: 'Menswear', label: 'Menswear' },
  { value: 'Sarees', label: 'Sarees' },
  { value: 'Accessories', label: 'Accessories' },
] as const;

export function InventoryCatalog({ items, onSelect }: { items: InventoryItem[]; onSelect: (item: InventoryItem) => void }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const results = useMemo(() => items.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All' || item.category === category)), [items, search, category]);
  return (
    <View className="mb-5">
      <Text variant="heading" className="mb-3 text-[18px]">Product Catalog</Text>
      <View className="mb-3 flex-row items-center rounded-full bg-card px-3.5"><Search size={16} color={colors.secondary}/><TextField value={search} onChangeText={setSearch} placeholder="Search products" placeholderTextColor={colors.secondary} className="flex-1 bg-transparent px-2"/></View>
      <MotionSegmentedControl
        options={filterOptions}
        value={category}
        onChange={setCategory}
        containerClassName="mb-3 flex-row rounded-full bg-elevated p-1"
        itemClassName="px-3 py-2"
        textClassName="text-[12px]"
        inactiveTextClassName="text-lavender"
        accessibilityRole="button"
      />
      <Card className="px-5 py-1">
        {results.length ? results.map((item, index) => <MotionIn key={item.id} delay={index * 35} distance={6}><Pressable onPress={() => onSelect(item)} className="flex-row items-center py-3.5">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-[14px] bg-elevated">{item.category === 'Accessories' ? <ShoppingBag size={18} color={colors.lavender}/> : <Shirt size={18} color={colors.lavender}/>}</View>
          <View className="flex-1"><Text variant="semibold" numberOfLines={1} className="text-[13px]">{item.name}</Text><Text variant="muted" className="mt-0.5 text-[12px]">{item.category} · {formatBDT(item.unitPrice)} each</Text></View>
          <View className="items-end"><Text variant="semibold" className="text-[13px]">{item.quantity} pcs</Text><Text variant="medium" className={`mt-0.5 text-[12px] ${item.quantity <= 10 ? 'text-rose-300' : 'text-lavender'}`}>{item.quantity <= 10 ? 'Low stock' : 'In stock'}</Text></View>
        </Pressable></MotionIn>) : <Text variant="muted" className="py-6 text-center text-[13px]">No products found.</Text>}
      </Card>
    </View>
  );
}
