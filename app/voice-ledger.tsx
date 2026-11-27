import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import { Activity, ArrowLeft, Check, CheckCircle2, Mic, ReceiptText, RotateCcw, Sparkles, Square } from 'lucide-react-native';
import {Modal, TextInput, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import Animated, { cancelAnimation, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { Card, Screen } from '@/src/components/ui/Screen';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Text } from '@/src/components/ui/Text';
import { Button } from '@/src/components/ui/Button';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionSkeleton } from '@/src/components/motion/MotionSkeleton';
import { Waveform } from '@/src/components/motion/Waveform';
import { motion } from '@/src/theme/motion';
import { colors } from '@/src/theme/tokens';
import { formatBDT } from '@/src/services/mockFinance';

export default function VoiceLedgerScreen() {
  const [language, setLanguage] = useState<'বাংলা' | 'English'>('বাংলা');
  const [recording, setRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [transcribed, setTranscribed] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [customer, setCustomer] = useState('Rahim Store');
  const [item, setItem] = useState('Cotton panjabi × 2');
  const [amount, setAmount] = useState('4200');
  const [paid, setPaid] = useState('2500');
  const pulse = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!recording || reduceMotion) { cancelAnimation(pulse); pulse.value = 1; return; }
    pulse.value = withRepeat(withSequence(withTiming(1.14, { duration: motion.duration.pulse / 2, reduceMotion: ReduceMotion.System }), withTiming(1, { duration: motion.duration.pulse / 2, reduceMotion: ReduceMotion.System })), -1, true);
    return () => cancelAnimation(pulse);
  }, [recording, pulse, reduceMotion]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const finishProcessing = () => {
    setProcessing(true);
    timer.current = setTimeout(() => { setProcessing(false); setTranscribed(true); }, 720);
  };
  const toggleRecording = () => {
    if (recording) {
      setRecording(false);
      if (timer.current) clearTimeout(timer.current);
      finishProcessing();
      return;
    }
    setSaved(false); setProcessing(false); setRecording(true); setTranscribed(false);
    timer.current = setTimeout(() => { setRecording(false); finishProcessing(); }, 2400);
  };
  const micStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));
  const total = Number(amount) || 0;
  const due = Math.max(0, total - (Number(paid) || 0));

  return <>
    <Screen>
      <PageHeader title="Voice Ledger" subtitle="Say it naturally. Review before saving." leading={<Pressable onPress={() => router.back()} className="h-10 w-10 items-center justify-center rounded-full bg-card"><ArrowLeft size={18} color={colors.text}/></Pressable>}/>
      <View className="mb-4 flex-row items-center justify-between">
        <Text variant="medium" className="text-[12px]">Voice language</Text>
        <View className="flex-row rounded-full bg-card p-1">{(['বাংলা', 'English'] as const).map((value) => <Pressable key={value} onPress={() => setLanguage(value)} className={`rounded-full px-3.5 py-2 ${language === value ? 'bg-primary' : ''}`}><Text variant="medium" className={`text-[11px] ${language === value ? 'text-background' : 'text-secondary'}`}>{value}</Text></Pressable>)}</View>
      </View>
      <Card className="mb-4 items-center px-5 py-6">
        <Text variant="muted" className="text-[11px]">{recording ? 'LISTENING · DEMO SIMULATION' : processing ? 'PROCESSING SAMPLE' : 'TAP TO START A DEMO'}</Text>
        <Pressable onPress={toggleRecording} accessibilityRole="button" accessibilityLabel={recording ? 'Stop simulated recording' : 'Start simulated recording'} className="my-5 h-[92px] w-[92px] items-center justify-center rounded-full bg-primary/15">
          <Animated.View style={micStyle} className="h-[66px] w-[66px] items-center justify-center rounded-full bg-primary">{recording ? <Square size={22} fill="white" color="white"/> : <Mic size={28} color="white"/>}</Animated.View>
        </Pressable>
        <Text variant="heading" className="text-[16px]">{recording ? 'Listening…' : processing ? 'Preparing receipt…' : transcribed ? 'Demo transcription ready' : 'Speak in Bangla or English'}</Text>
        <Text variant="muted" className="mt-2 text-center text-[10px]">{recording ? 'Animation only · no microphone access' : 'Frontend demo · no audio is recorded or sent'}</Text>
        <View className="mt-3"><Waveform active={recording}/></View>
      </Card>
      <Card className="mb-4 px-4 py-4">
        <View className="mb-2 flex-row items-center"><Activity size={15} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">Live transcription</Text><View className="ml-auto rounded-full bg-elevated px-2.5 py-1"><Text variant="medium" className="text-[9px] text-secondary">{language} · SAMPLE</Text></View></View>
        {processing ? <MotionSkeleton lines={2}/> : <MotionIn key={transcribed ? 'ready' : 'idle'}><Text variant="body" className="text-[13px] leading-6">{transcribed || recording ? (language === 'বাংলা' ? 'রহিম স্টোরকে দুইটা কটন পাঞ্জাবি বিক্রি, মোট চার হাজার দুইশ টাকা, আড়াই হাজার পেয়েছি।' : 'Sold two cotton panjabis to Rahim Store for ৳4,200. Received ৳2,500.') : 'Your sample transcript appears here after the demo recording.'}</Text></MotionIn>}
        <View className="mt-3 flex-row items-center"><Sparkles size={13} color={colors.lavender}/><Text variant="muted" className="ml-1.5 text-[9px]">Simulated transcript · not speech recognition</Text></View>
      </Card>
      {transcribed && <MotionIn delay={90}>
        <Card className="mb-4 px-4 py-4">
          <View className="mb-3 flex-row items-center justify-between"><View className="flex-row items-center"><ReceiptText size={16} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">Digital receipt</Text></View><View className="rounded-full bg-primary/15 px-2.5 py-1"><Text variant="medium" className="text-[9px] text-lavender">REVIEW & EDIT</Text></View></View>
          <Text variant="muted" className="mb-1 text-[10px]">CUSTOMER</Text><TextInput value={customer} onChangeText={setCustomer} className="mb-3 rounded-xl bg-background px-3 py-2.5 text-[13px] text-white"/>
          <Text variant="muted" className="mb-1 text-[10px]">ITEMS</Text><TextInput value={item} onChangeText={setItem} className="mb-3 rounded-xl bg-background px-3 py-2.5 text-[13px] text-white"/>
          <View className="mb-3 flex-row gap-3"><View className="flex-1"><Text variant="muted" className="mb-1 text-[10px]">TOTAL BILL (৳)</Text><TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" className="rounded-xl bg-background px-3 py-2.5 text-[13px] text-white"/></View><View className="flex-1"><Text variant="muted" className="mb-1 text-[10px]">PAID (৳)</Text><TextInput value={paid} onChangeText={setPaid} keyboardType="decimal-pad" className="rounded-xl bg-background px-3 py-2.5 text-[13px] text-white"/></View></View>
          <View className="flex-row items-center justify-between rounded-xl bg-elevated px-3 py-3"><View><Text variant="muted" className="text-[9px]">OUTSTANDING DUE</Text><Text variant="heading" className="mt-1 text-[17px] text-lavender">{formatBDT(due)}</Text></View><View className="items-end"><Text variant="muted" className="text-[9px]">DATE · TYPE</Text><Text variant="medium" className="mt-1 text-[11px]">Today · Sale</Text></View></View>
          {saved && <MotionIn><View className="mt-3 flex-row items-center"><CheckCircle2 size={15} color={colors.lavender}/><Text variant="medium" className="ml-1.5 text-[11px] text-lavender">Demo entry saved in this screen.</Text></View></MotionIn>}
        </Card>
      </MotionIn>}
      {transcribed && <View className="mb-3 flex-row gap-3"><Button variant="secondary" className="flex-1" onPress={() => { setCustomer(''); setItem(''); setAmount(''); setPaid(''); setTranscribed(false); setSaved(false); }}><View className="flex-row items-center"><RotateCcw size={14} color={colors.lavender}/><Text variant="semibold" className="ml-2 text-[12px]">Cancel</Text></View></Button><Button className="flex-1" onPress={() => setConfirmOpen(true)}><View className="flex-row items-center"><Check size={15} color={colors.background}/><Text variant="semibold" className="ml-2 text-[12px] text-background">Confirm entry</Text></View></Button></View>}
    </Screen>
    <Modal transparent visible={confirmOpen} animationType="fade" onRequestClose={() => setConfirmOpen(false)}><View className="flex-1 justify-center bg-black/70 px-6"><Card className="px-5 py-5"><Text variant="heading" className="text-[18px]">Confirm demo entry?</Text><Text variant="muted" className="mt-2 text-[12px]">{customer || 'Customer'} · {formatBDT(total)} total · {formatBDT(due)} due. This stays in the frontend demo only.</Text><View className="mt-5 flex-row gap-3"><Button variant="secondary" className="flex-1" onPress={() => setConfirmOpen(false)}><Text variant="medium" className="text-[12px]">Keep editing</Text></Button><Button className="flex-1" onPress={() => { setConfirmOpen(false); setSaved(true); }}><Text variant="semibold" className="text-[12px] text-background">Confirm</Text></Button></View></Card></View></Modal>
  </>;
}
