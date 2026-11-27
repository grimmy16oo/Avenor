import { router } from 'expo-router';
import { ArrowUpRight, Sparkles } from 'lucide-react-native';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { sampleCreditScore } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionProgress } from '@/src/components/motion/MotionProgress';

export function CreditScorePreview() {
  return <Pressable onPress={() => router.push('/(tabs)/credit')} accessibilityRole="button" className="mb-6 active:opacity-80"><Card className="p-5"><View className="flex-row items-center justify-between"><View className="flex-row items-center"><Sparkles size={16} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[15px]">AI Credit Score</Text></View><ArrowUpRight size={17} color={colors.secondary}/></View><View className="mt-4 flex-row items-end justify-between"><View><View className="flex-row items-end"><MotionCounter value={sampleCreditScore} variant="display" className="text-[31px]"/><Text className="mb-1 text-[13px] text-secondary"> / 850</Text></View><Text variant="muted" className="mt-1 text-[12px]">Sample score · demo only</Text></View><Text variant="medium" className="text-[12px] text-lavender">View insights</Text></View><View className="mt-4"><MotionProgress value={sampleCreditScore / 850 * 100}/></View><Text variant="muted" className="mt-2 text-[12px]">Illustrative analysis, not a lender decision</Text></Card></Pressable>;
}
