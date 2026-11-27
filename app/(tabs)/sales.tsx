import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { ArrowUpRight, Filter, Plus, ShoppingCart, X } from 'lucide-react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { Card, Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Button } from '@/src/components/ui/Button';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionModal } from '@/src/components/motion/MotionModal';
import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';
import { dashboardSummary, formatBDT, recentTransactions } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';
import { TransactionSwitcher, type TransactionSection } from '@/src/components/transactions/TransactionSwitcher';

const rangeOptions = [
  { value: '7D', label: '7D' },
  { value: '30D', label: '30D' },
  { value: '3M', label: '3M' },
  { value: '1Y', label: '1Y' },
] as const;
type Range = (typeof rangeOptions)[number]['value'];
type SaleEntry = { id: string; title: string; detail: string; amount: number; kind: 'sale' };

export default function SalesScreen({ onChangeSection }: { onChangeSection?: (section: TransactionSection) => void } = {}) {
  const [range, setRange] = useState<Range>('7D');
  const [addSaleOpen, setAddSaleOpen] = useState(false);
  const [item, setItem] = useState('');
  const [amount, setAmount] = useState('');
  const [formError, setFormError] = useState('');
  const [addedSales, setAddedSales] = useState<SaleEntry[]>([]);
  const sales = useMemo(() => [
    ...addedSales,
    ...recentTransactions.filter((transaction) => transaction.kind === 'sale'),
  ], [addedSales]);
  const addedTotal = addedSales.reduce((total, sale) => total + sale.amount, 0);
  const totalToday = dashboardSummary.todaySales + addedTotal;

  const saveSale = () => {
    const parsedAmount = Number(amount.replace(/,/g, ''));
    if (!item.trim()) { setFormError('Enter an item or sale description.'); return; }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) { setFormError('Enter an amount greater than zero.'); return; }
    setAddedSales((current) => [{ id: `sale-${Date.now()}`, title: item.trim(), detail: 'Just now', amount: parsedAmount, kind: 'sale' }, ...current]);
    setItem('');
    setAmount('');
    setFormError('');
    setAddSaleOpen(false);
  };

  return (
    <>
      <Screen stickyTitle="Sales">
        <PageHeader title="Sales" subtitle="Track your business revenue." action={<Pressable accessibilityLabel="Sales filters" className="h-11 w-11 items-center justify-center rounded-full bg-card active:opacity-80"><Filter size={18} color={colors.lavender}/></Pressable>}/>
        {onChangeSection ? <TransactionSwitcher value="sales" onChange={onChangeSection}/> : null}

        <MotionSegmentedControl
          options={rangeOptions}
          value={range}
          onChange={setRange}
          containerClassName="mb-5 flex-row rounded-full bg-card p-1"
          itemClassName="py-2.5"
          textClassName="text-[13px]"
          accessibilityRole="button"
        />

        <MotionHero>
          <MotionIn>
            <Card className="mb-5 min-h-[176px] overflow-hidden px-5 py-5">
              <View className="absolute bottom-0 right-0 h-28 w-[58%] opacity-80"><Svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none"><Path d="M0 95 C38 86 44 66 70 55 S104 72 130 38 S164 45 200 4" fill="none" stroke={colors.primary} strokeWidth="3"/></Svg></View>
              <Text variant="heading" className="text-[15px]">Sales Today</Text>
              <MotionCounter value={totalToday} prefix="৳" variant="display" className="mt-2 text-[34px]"/>
              <View className="mt-3 flex-row items-center"><View className="flex-row items-center rounded-full bg-primary/15 px-3 py-1"><ArrowUpRight size={14} color={colors.lavender}/><Text variant="semibold" className="ml-1 text-[12px] text-lavender">+12.5%</Text></View><Text variant="muted" className="ml-2 text-[12px]">vs last month</Text></View>
            </Card>
          </MotionIn>
        </MotionHero>

        <MotionIn delay={60}>
          <Card className="mb-6 px-5 py-5">
            <View className="mb-2 flex-row items-center justify-between"><Text variant="heading" className="text-[16px]">Sales Overview</Text><View className="rounded-full bg-elevated px-3 py-2"><Text variant="medium" className="text-[12px] text-lavender">{range === '7D' ? 'Last 7 days' : range === '30D' ? 'Last 30 days' : range === '3M' ? 'Last 3 months' : 'Last year'} ·⌄</Text></View></View>
            <View className="mt-2">
              <Svg width="100%" height={172} viewBox="0 0 320 172" preserveAspectRatio="none">
                {[36, 91, 146].map((y) => <Line key={y} x1="5" y1={y} x2="315" y2={y} stroke={colors.border} strokeWidth="1"/>)}
                {[15, 65, 115, 165, 215, 265, 315].map((x) => <Line key={x} x1={x} y1="36" x2={x} y2="146" stroke={colors.border} strokeWidth="0.6" opacity="0.65"/>)}
                <Path d="M15 117 L65 92 L115 101 L165 82 L215 64 L265 83 L315 73" fill="none" stroke={colors.primary} strokeWidth="3"/>
                {[{x:15,y:117},{x:65,y:92},{x:115,y:101},{x:165,y:82},{x:215,y:64},{x:265,y:83},{x:315,y:73}].map((point, i) => <Circle key={i} cx={point.x} cy={point.y} r={i === 4 ? 5 : 3.5} fill={i === 4 ? '#FFFFFF' : colors.primary}/>)}
              </Svg>
              <View className="mt-1 flex-row justify-between px-1">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <Text key={day} variant="muted" className="text-[12px]">{day}</Text>)}</View>
            </View>
          </Card>
        </MotionIn>

        <MotionIn delay={110}>
          <Button onPress={() => setAddSaleOpen(true)} className="mb-6"><Plus size={20} color="white" strokeWidth={2.5}/><Text variant="semibold" className="ml-2 text-[16px]">Add New Sale</Text></Button>
        </MotionIn>

        <MotionIn delay={150}>
          <Card className="mb-6 px-5 py-5">
            <View className="mb-2 flex-row items-center justify-between"><Text variant="heading" className="text-[16px]">Recent Sale Details</Text><Pressable onPress={() => setRange('30D')} accessibilityRole="link"><Text variant="semibold" className="text-[12px] text-lavender">See all →</Text></Pressable></View>
            {sales.length ? sales.map((sale, index) => <MotionIn key={sale.id} delay={index * 40} distance={8}><View className="flex-row items-center py-3">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-elevated"><ShoppingCart size={17} color={colors.lavender}/></View>
              <View className="flex-1"><Text variant="semibold" numberOfLines={1} className="text-[13px]">{sale.title.replace(/^Sale · /, '')}</Text><Text variant="muted" className="mt-0.5 text-[12px]">{sale.detail.replace(/ · /g, '  ·  ')}</Text></View>
              <Text variant="semibold" className="ml-2 text-[13px] text-lavender">{formatBDT(sale.amount)}</Text>
            </View></MotionIn>) : <Text variant="muted" className="py-5 text-center text-[13px]">No sales have been recorded yet.</Text>}
          </Card>
        </MotionIn>
      </Screen>

      <MotionModal visible={addSaleOpen} variant="sheet" onRequestClose={() => setAddSaleOpen(false)}>
        <View className="rounded-t-[28px] bg-card px-5 pb-8 pt-5">
          <View className="mb-5 flex-row items-center justify-between"><Text variant="heading" className="text-[20px]">Add New Sale</Text><Pressable onPress={() => setAddSaleOpen(false)} accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={18} color={colors.text}/></Pressable></View>
          <Text variant="medium" className="mb-2 text-[13px]">Item or sale description</Text>
          <TextField value={item} onChangeText={setItem} placeholder="e.g. Grocery order" placeholderTextColor={colors.secondary} className="mb-4"/>
          <Text variant="medium" className="mb-2 text-[13px]">Amount (BDT)</Text>
          <TextField value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="e.g. 1250" placeholderTextColor={colors.secondary} className="mb-3"/>
          {formError ? <Text className="mb-3 text-[12px] text-rose-300">{formError}</Text> : null}
          <Button onPress={saveSale}><Text variant="semibold" className="text-[15px]">Save Sale</Text></Button>
        </View>
      </MotionModal>
    </>
  );
}
