import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { ArrowLeft, BellRing, Check, CircleDollarSign, MessageCircle, X } from 'lucide-react-native';
import {Modal, TextInput, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card, Screen } from '@/src/components/ui/Screen';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Text } from '@/src/components/ui/Text';
import { Button } from '@/src/components/ui/Button';
import { demoDues, formatBDT } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';
import { MotionIn } from '@/src/components/motion/MotionIn';

type Due = (typeof demoDues)[number];

export default function DuesTrackerScreen() {
  const [dues, setDues] = useState<Due[]>(demoDues);
  const [filter, setFilter] = useState<'All' | 'Over 14 days'>('All');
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
    <Screen>
      <PageHeader title="Dues Tracker" subtitle="Follow up customer balances." leading={<Pressable onPress={() => router.back()} className="h-10 w-10 items-center justify-center rounded-full bg-card"><ArrowLeft size={18} color={colors.text}/></Pressable>}/>
      <Card className="mb-4 bg-elevated px-5 py-4"><Text variant="muted" className="text-[10px]">TOTAL OUTSTANDING · DEMO</Text><View className="mt-1 flex-row items-end justify-between"><Text variant="display" className="text-[30px] text-lavender">{formatBDT(total)}</Text><Text variant="medium" className="text-[10px] text-secondary">{dues.length} customers</Text></View></Card>
      <View className="mb-4 flex-row items-center justify-between"><Text variant="heading" className="text-[15px]">Customer balances</Text><View className="flex-row rounded-full bg-card p-1">{(['All', 'Over 14 days'] as const).map((value) => <Pressable key={value} onPress={() => setFilter(value)} className={`rounded-full px-3 py-2 ${filter === value ? 'bg-primary' : ''}`}><Text variant="medium" className={`text-[9px] ${filter === value ? 'text-background' : 'text-secondary'}`}>{value}</Text></Pressable>)}</View></View>
      {notice ? <Pressable onPress={() => setNotice('')} className="mb-3 flex-row items-center rounded-xl bg-primary/10 px-3 py-2"><Check size={14} color={colors.lavender}/><Text variant="muted" className="ml-2 flex-1 text-[10px] text-lavender">{notice}</Text><X size={13} color={colors.secondary}/></Pressable> : null}
      {visible.map((due, index) => <MotionIn key={due.id} delay={index * 48}><Card className="mb-3 px-4 py-4"><View className="flex-row items-start"><View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/15"><CircleDollarSign size={18} color={colors.lavender}/></View><View className="flex-1"><View className="flex-row items-center justify-between"><Text variant="semibold" className="text-[13px]">{due.name}</Text><Text variant="heading" className="text-[15px] text-lavender">{formatBDT(due.amount)}</Text></View><Text variant="muted" className="mt-1 text-[10px]">{due.area} · Due {due.since}</Text><Text variant="muted" className="mt-0.5 text-[9px]">{due.phone} · Sample record</Text></View></View><View className="mt-4 flex-row gap-2"><Pressable onPress={() => setNotice(`Reminder preview prepared for ${due.name}. No WhatsApp message was sent.`)} className="flex-1 flex-row items-center justify-center rounded-full bg-elevated py-2.5"><MessageCircle size={14} color={colors.lavender}/><Text variant="medium" className="ml-1.5 text-[10px] text-lavender">WhatsApp reminder</Text></Pressable><Pressable onPress={() => { setSelected(due); setPayment(String(due.amount)); setNotice(''); }} className="flex-1 flex-row items-center justify-center rounded-full bg-primary py-2.5"><BellRing size={13} color={colors.background}/><Text variant="semibold" className="ml-1.5 text-[10px] text-background">Record payment</Text></Pressable></View></Card></MotionIn>)}
      <Text variant="muted" className="mb-2 mt-2 text-center text-[9px]">All customer balances are illustrative mock data.</Text>
    </Screen>
    <Modal transparent visible={!!selected} animationType="fade" onRequestClose={() => setSelected(null)}><View className="flex-1 justify-center bg-black/70 px-6"><MotionIn><Card className="px-5 py-5"><View className="flex-row items-center justify-between"><Text variant="heading" className="text-[18px]">Record payment</Text><Pressable onPress={() => setSelected(null)} className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={17} color={colors.text}/></Pressable></View><Text variant="muted" className="mt-2 text-[11px]">{selected?.name} · balance {selected ? formatBDT(selected.amount) : ''}</Text><Text variant="muted" className="mb-1 mt-4 text-[10px]">PAYMENT AMOUNT (BDT)</Text><TextInput keyboardType="decimal-pad" value={payment} onChangeText={setPayment} placeholder="e.g. 2000" placeholderTextColor={colors.secondary} className="rounded-xl bg-background px-4 py-3 text-[14px] text-white"/>{selected && Number(payment) > 0 && <Text variant="muted" className="mt-2 text-[10px]">Remaining after payment: {formatBDT(Math.max(0, selected.amount - Number(payment)))}</Text>}{notice ? <Text variant="muted" className="mt-2 text-[10px] text-rose-300">{notice}</Text> : null}<View className="mt-5 flex-row gap-3"><Button variant="secondary" className="flex-1" onPress={() => { setPayment(''); setSelected(null); }}><Text variant="medium" className="text-[12px]">Cancel</Text></Button><Button className="flex-1" onPress={recordPayment}><Text variant="semibold" className="text-[12px] text-background">Confirm payment</Text></Button></View></Card></MotionIn></View></Modal>
  </>;
}
