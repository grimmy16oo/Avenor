import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { ArrowLeft, BellRing, Check, CircleDollarSign, MessageCircle, X } from 'lucide-react-native';
import { TextInput, View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card, Screen } from '@/src/components/ui/Screen';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Text } from '@/src/components/ui/Text';
import { Button } from '@/src/components/ui/Button';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionModal } from '@/src/components/motion/MotionModal';
import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';
import { demoDues, formatBDT } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';

type Due = (typeof demoDues)[number];
const filterOptions = [
  { value: 'All', label: 'All' },
  { value: 'Over 14 days', label: 'Over 14 days' },
] as const;
type FilterValue = (typeof filterOptions)[number]['value'];

export default function DuesTrackerScreen() {
  const [dues, setDues] = useState<Due[]>(demoDues);
  const [filter, setFilter] = useState<FilterValue>('All');
  const [selected, setSelected] = useState<Due | null>(null);
  const [payment, setPayment] = useState('');
  const [notice, setNotice] = useState('');
  const total = dues.reduce((sum, due) => sum + due.amount, 0);
  const visible = useMemo(() => filter === 'All' ? dues : dues.filter((due) => Number(due.since.split(' ')[0]) > 14), [dues, filter]);

  const recordPayment = () => {
    if (!selected) return;
    const amount = Number(payment.replace(/,/g, ''));
    if (!amount || amount <= 0) { setNotice('Enter a payment amount greater than zero.'); return; }
    setDues((current) => current.map((due) => due.id === selected.id ? { ...due, amount: Math.max(0, due.amount - amount) } : due).filter((due) => due.amount > 0));
    setSelected(null); setPayment(''); setNotice('Demo payment recorded in this screen.');
  };

  return <>
    <Screen stickyTitle="Dues Tracker">
      <PageHeader title="Dues Tracker" subtitle="Follow up customer balances." leading={<Pressable onPress={() => router.back()} className="h-10 w-10 items-center justify-center rounded-full bg-card"><ArrowLeft size={18} color={colors.text}/></Pressable>}/>
      <MotionHero><MotionIn><Card className="mb-4 bg-elevated px-5 py-4"><Text variant="muted" className="text-[12px]">TOTAL OUTSTANDING · DEMO</Text><View className="mt-1 flex-row items-end justify-between"><MotionCounter value={total} prefix="৳" variant="display" className="text-[30px] text-lavender"/><Text variant="medium" className="text-[12px] text-secondary">{dues.length} customers</Text></View></Card></MotionIn></MotionHero>
      <View className="mb-4 flex-row items-center justify-between"><Text variant="heading" className="text-[15px]">Customer balances</Text><MotionSegmentedControl options={filterOptions} value={filter} onChange={setFilter} containerClassName="flex-row rounded-full bg-card p-1" itemClassName="px-3 py-2" textClassName="text-[12px]" accessibilityRole="button" equalWidth={false}/></View>
      {notice ? <MotionIn distance={6}><Pressable onPress={() => setNotice('')} className="mb-3 flex-row items-center rounded-xl bg-primary/10 px-3 py-2"><Check size={14} color={colors.lavender}/><Text variant="muted" className="ml-2 flex-1 text-[12px] text-lavender">{notice}</Text><X size={13} color={colors.secondary}/></Pressable></MotionIn> : null}
      {visible.map((due, index) => <MotionIn key={due.id} delay={index * 48}><Card className="mb-3 px-4 py-4"><View className="flex-row items-start"><View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/15"><CircleDollarSign size={18} color={colors.lavender}/></View><View className="flex-1"><View className="flex-row items-center justify-between"><Text variant="semibold" className="text-[13px]">{due.name}</Text><Text variant="heading" className="text-[15px] text-lavender">{formatBDT(due.amount)}</Text></View><Text variant="muted" className="mt-1 text-[12px]">{due.area} · Due {due.since}</Text><Text variant="muted" className="mt-0.5 text-[12px]">{due.phone} · Sample record</Text></View></View><View className="mt-4 flex-row gap-2"><Pressable onPress={() => setNotice(`Reminder preview prepared for ${due.name}. No WhatsApp message was sent.`)} className="flex-1 flex-row items-center justify-center rounded-full bg-elevated py-2.5"><MessageCircle size={14} color={colors.lavender}/><Text variant="medium" className="ml-1.5 text-[12px] text-lavender">WhatsApp reminder</Text></Pressable><Pressable onPress={() => { setSelected(due); setPayment(String(due.amount)); setNotice(''); }} className="flex-1 flex-row items-center justify-center rounded-full bg-primary py-2.5"><BellRing size={13} color={colors.background}/><Text variant="semibold" className="ml-1.5 text-[12px] text-background">Record payment</Text></Pressable></View></Card></MotionIn>)}
      <Text variant="muted" className="mb-2 mt-2 text-center text-[12px]">All customer balances are illustrative mock data.</Text>
    </Screen>
    <MotionModal visible={!!selected} variant="dialog" onRequestClose={() => setSelected(null)}>
      <Card className="w-full px-5 py-5"><View className="flex-row items-center justify-between"><Text variant="heading" className="text-[18px]">Record payment</Text><Pressable onPress={() => setSelected(null)} className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={17} color={colors.text}/></Pressable></View><Text variant="muted" className="mt-2 text-[12px]">{selected?.name} · balance {selected ? formatBDT(selected.amount) : ''}</Text><Text variant="muted" className="mb-1 mt-4 text-[12px]">PAYMENT AMOUNT (BDT)</Text><TextInput keyboardType="decimal-pad" value={payment} onChangeText={setPayment} placeholder="e.g. 2000" placeholderTextColor={colors.secondary} className="rounded-xl bg-background px-4 py-3 text-[14px] text-white"/>{selected && Number(payment) > 0 && <Text variant="muted" className="mt-2 text-[12px]">Remaining after payment: {formatBDT(Math.max(0, selected.amount - Number(payment)))}</Text>}{notice ? <Text variant="muted" className="mt-2 text-[12px] text-rose-300">{notice}</Text> : null}<View className="mt-5 flex-row gap-3"><Button variant="secondary" className="flex-1" onPress={() => { setPayment(''); setSelected(null); }}><Text variant="medium" className="text-[12px]">Cancel</Text></Button><Button className="flex-1" onPress={recordPayment}><Text variant="semibold" className="text-[12px] text-background">Confirm payment</Text></Button></View></Card>
    </MotionModal>
  </>;
}
