import { router } from 'expo-router';
import { Boxes, Mic, CircleDollarSign, Plus } from 'lucide-react-native';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';

type Destination = '/(tabs)/transactions' | '/(tabs)/inventory' | '/voice-ledger' | '/dues-tracker';
const actions = [
  { label: 'Add Sale', icon: Plus, destination: '/(tabs)/transactions' as Destination, primary: true },
  { label: 'Voice Entry', icon: Mic, destination: '/voice-ledger' as Destination },
  { label: 'Customer Dues', icon: CircleDollarSign, destination: '/dues-tracker' as Destination },
  { label: 'Inventory', icon: Boxes, destination: '/(tabs)/inventory' as Destination },
];

export function QuickActions() {
  return (
    <View className="mb-7 flex-row justify-between gap-2">
      {actions.map(({ label, icon: Icon, destination, primary }) => <Pressable key={label} onPress={() => router.push(destination)} accessibilityRole="button" accessibilityLabel={label} className="flex-1 items-center active:opacity-70">
        <View className="mb-2.5 h-[62px] w-[62px] items-center justify-center rounded-[22px]   bg-card" style={primary ? { backgroundColor: colors.primary } : undefined}><Icon size={primary ? 25 : 23} color={primary ? '#FFFFFF' : colors.lavender} strokeWidth={primary ? 3 : 1.8}/></View>
        <Text variant="medium" numberOfLines={1} className="text-center text-[10px]">{label}</Text>
      </Pressable>)}
    </View>
  );
}
