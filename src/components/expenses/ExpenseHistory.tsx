import { useMemo, useState } from 'react';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { ChevronDown, Circle, Search, Square } from 'lucide-react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import type { ExpenseRecord } from '@/src/types/finance';
import { formatBDT } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';

const categoryFilters = ['All', 'Inventory', 'Rent', 'Delivery', 'Utilities', 'Supplies', 'Other'];

export function ExpenseHistory({ expenses, onSelect }: { expenses: ExpenseRecord[]; onSelect: (expense: ExpenseRecord) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showCategories, setShowCategories] = useState(false);
  const [newestFirst, setNewestFirst] = useState(true);
  const filtered = useMemo(() => expenses.filter((expense) => {
    const matchesQuery = `${expense.title} ${expense.category} ${expense.note}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === 'All' || expense.category === category);
  }), [expenses, query, category]);
  const groups = useMemo(() => {
    const map = new Map<string, ExpenseRecord[]>();
    for (const expense of filtered) map.set(expense.dayLabel, [...(map.get(expense.dayLabel) ?? []), expense]);
    return [...map.entries()].map(([label, entries]) => ({ label, entries, total: entries.reduce((sum, entry) => sum + entry.amount, 0) }));
  }, [filtered]);

  return (
    <View className="mb-5">
      <Text variant="heading" className="mb-3 text-[18px]">Expense History</Text>
      <View className="mb-2 flex-row items-center rounded-full   bg-card px-3.5"><Search size={16} color={colors.secondary}/><TextField value={query} onChangeText={setQuery} placeholder="Search expenses" placeholderTextColor={colors.secondary} className="h-[52px] flex-1  bg-transparent px-2"/></View>
      <View className="mb-3 flex-row gap-2">
        <Pressable onPress={() => setShowCategories((open) => !open)} className="flex-row items-center rounded-full bg-elevated px-4 py-2"><Text variant="medium" className="text-[11px] text-lavender">{category === 'All' ? 'Category' : category}</Text><ChevronDown size={13} color={colors.lavender} style={{ marginLeft: 5 }}/></Pressable>
        <Pressable onPress={() => setNewestFirst((value) => !value)} className="flex-row items-center rounded-full bg-elevated px-4 py-2"><Text variant="medium" className="text-[11px] text-lavender">{newestFirst ? 'Date · Newest' : 'Date · Oldest'}</Text><ChevronDown size={13} color={colors.lavender} style={{ marginLeft: 5 }}/></Pressable>
      </View>
      {showCategories && <View className="mb-3 flex-row flex-wrap gap-2">{categoryFilters.map((item) => <Pressable key={item} onPress={() => { setCategory(item); setShowCategories(false); }} className={`rounded-full px-3 py-2 ${category === item ? 'bg-primary' : 'bg-card'}`}><Text variant="medium" className={`text-[10px] ${category === item ? 'text-background' : 'text-lavender'}`}>{item}</Text></Pressable>)}</View>}
      {groups.length ? (newestFirst ? groups : [...groups].reverse()).map((group) => <View key={group.label} className="mb-4">
        <View className="mb-2 flex-row items-center justify-between"><Text variant="semibold" className="text-[13px] text-lavender">{group.label}</Text><Text variant="muted" className="text-[11px]">{formatBDT(group.total)}</Text></View>
        <Card className="px-4 py-1">
          {(newestFirst ? group.entries : [...group.entries].reverse()).map((expense, index, list) => <Pressable key={expense.id} onPress={() => onSelect(expense)} accessibilityRole="button" className={`flex-row items-center py-3 ${index < list.length - 1 ? ' ' : ''}`}>
            <View className="mr-3 h-9 w-9 items-center justify-center rounded-[13px] bg-elevated">{expense.category === 'Inventory' ? <Square size={17} color={colors.lavender}/> : expense.category === 'Utilities' ? <Circle size={16} color={colors.lavender}/> : <Circle size={14} color={colors.primary}/>}</View>
            <View className="flex-1"><Text variant="semibold" numberOfLines={1} className="text-[13px]">{expense.title}</Text><Text variant="muted" className="mt-0.5 text-[10px]">{expense.category} · {expense.date.replace(/ 2026$/, '')}</Text></View>
            <Text variant="semibold" className="ml-2 text-[13px]">{formatBDT(expense.amount)}</Text>
          </Pressable>)}
        </Card>
      </View>) : <Card className="items-center px-4 py-7"><Text variant="muted" className="text-[13px]">No expenses match your search.</Text></Card>}
    </View>
  );
}
