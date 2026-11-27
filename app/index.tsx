import { router } from 'expo-router';
import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import {useWindowDimensions, View, ScrollView} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/src/components/ui/Text';
import { dashboardSummary, formatBDT } from '@/src/services/mockFinance';

const stars = [
  { top: '10%', left: '19%', size: 4 }, { top: '17%', left: '77%', size: 5 },
  { top: '31%', left: '9%', size: 4 }, { top: '38%', left: '88%', size: 6 },
  { top: '48%', left: '23%', size: 5 }, { top: '54%', left: '74%', size: 4 },
  { top: '23%', left: '56%', size: 3 },
] as const;

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  const compact = height < 760;
  const side = Math.max(24, Math.min(52, width * 0.06));

  return (
    <View className="flex-1 overflow-hidden bg-background">
      <StatusBar style="light" />
      <View pointerEvents="none" className="absolute -right-28 -top-24 h-80 w-80 rounded-full bg-primary/20" />
      <View pointerEvents="none" className="absolute right-[-70px] top-10 h-64 w-64 rounded-full bg-lavender/10" />
      {stars.map((star, index) => <View key={index} pointerEvents="none" style={{ position: 'absolute', top: star.top, left: star.left, width: star.size, height: star.size, borderRadius: star.size, backgroundColor: index % 2 ? '#D8B8F5' : '#A77BEA', opacity: 0.75 }} />)}

      <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 16, paddingBottom: Math.max(insets.bottom, 18) + 18 }}>
        <View className="flex-1 self-center w-full" style={{ maxWidth: 560, paddingHorizontal: side }}>
          <View className="flex-row items-center">
            <View className="h-[50px] w-[50px] items-center justify-center rounded-[17px]   bg-primary">
              <View className="h-[18px] w-[18px] rounded-full bg-background" />
              <View className="absolute right-[8px] top-[8px] h-[7px] w-[7px] rounded-full bg-white/80" />
            </View>
            <Text className="ml-3.5 text-[26px] tracking-[1px] text-white" variant="heading">AVENOR</Text>
          </View>

          <View className="items-center justify-center" style={{ height: compact ? 300 : Math.min(height * 0.4, 390), marginTop: compact ? 8 : 20 }}>
            <View className="absolute h-[270px] w-[270px] rounded-full bg-primary/10" />
            <View className="absolute h-[205px] w-[205px] rounded-full  " />
            <View className="absolute right-[11%] top-[7%] rotate-12 rounded-[22px]   bg-white/[0.07] p-5 opacity-60">
              <GraduationCap size={42} color="#D8B8F5" />
            </View>
            <View className="absolute bottom-[9%] left-[8%] rotate-[-8deg] rounded-[20px]   bg-white/[0.07] p-4 opacity-50">
              <Sparkles size={26} color="#D8B8F5" />
            </View>
            <View className="w-[88%] max-w-[390px] rotate-[-8deg] rounded-[30px]   bg-white/[0.12] p-5 shadow-2xl" style={{ shadowColor: '#A77BEA', shadowOpacity: 0.28, shadowRadius: 30, elevation: 12 }}>
              <View className="flex-row items-center justify-between">
                <Text variant="heading" className="text-[13px] tracking-[1.5px] text-white">AVENOR</Text>
                <View className="h-8 w-8 items-center justify-center rounded-full bg-white/15"><ArrowUpRight size={17} color="white" /></View>
              </View>
              <Text variant="medium" className="mt-7 text-[14px] text-white/75">Today&apos;s overview</Text>
              <Text variant="display" className="mt-1 text-[29px] text-white">{formatBDT(dashboardSummary.balance)}</Text>
              <View className="my-4 h-px bg-white/20" />
              <View className="flex-row items-center justify-between">
                <View><Text className="text-[12px] tracking-[1px] text-white/55">SALES</Text><Text variant="semibold" className="mt-1 text-sm text-white">{formatBDT(dashboardSummary.todaySales)}</Text></View>
                <View><Text className="text-[12px] tracking-[1px] text-white/55">EXPENSES</Text><Text variant="semibold" className="mt-1 text-sm text-white">{formatBDT(dashboardSummary.todayExpenses)}</Text></View>
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary/40"><Sparkles size={17} color="#F4EAFE" /></View>
              </View>
            </View>
          </View>

          <View className="mt-2">
            <Text variant="display" className="text-white" style={{ fontSize: compact ? 38 : 44, lineHeight: compact ? 45 : 52, letterSpacing: -1.2 }}>
              Everything your business needs. In one place.
            </Text>
            <Text variant="body" className="mt-5 text-[17px] leading-[26px] text-lavender">
              Manage sales, expenses, inventory and financial records with clarity and confidence.
            </Text>
          </View>

          <View className="mt-auto pt-7">
            <View className="mb-8 flex-row items-center gap-2">
              <View className="h-[6px] w-12 rounded-full bg-primary" />
              <View className="h-[6px] w-[6px] rounded-full bg-elevated" />
              <View className="h-[6px] w-[6px] rounded-full bg-elevated" />
            </View>
            <Pressable onPress={() => router.replace('/(tabs)')} accessibilityRole="button" accessibilityLabel="Get started" className="h-[68px] items-center justify-center rounded-full bg-primary active:opacity-80">
              <Text variant="display" className="text-[20px] text-white">Get Started</Text>
            </Pressable>
            <Pressable onPress={() => router.replace('/(tabs)')} accessibilityRole="link" className="mt-5 min-h-10 flex-row items-center justify-center">
              <Text variant="body" className="text-[15px] text-lavender">Already have an account? </Text>
              <Text variant="semibold" className="text-[15px] text-lavender">Log in</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
