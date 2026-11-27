import { router } from 'expo-router';
import { Boxes, Mic, CircleDollarSign, Plus } from 'lucide-react-native';
import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { MotionIn } from '@/src/components/motion/MotionIn';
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
      {actions.map(({ label, icon: Icon, destination, primary }, index) => (
        <MotionIn key={label} delay={index * 45} distance={10} className="flex-1">
          <Pressable
            onPress={() => router.push(destination)}
            scaleTo={0.93}
            accessibilityRole="button"
            accessibilityLabel={label}
            className="items-center"
          >
            <View
              className="mb-2.5 h-[62px] w-[62px] items-center justify-center rounded-[22px] bg-card"
              style={primary ? { backgroundColor: colors.primary } : undefined}
            >
              <Icon size={primary ? 25 : 23} color={primary ? '#FFFFFF' : colors.lavender} strokeWidth={primary ? 3 : 1.8} />
            </View>
            <Text variant="medium" numberOfLines={1} className="text-center text-[12px]">{label}</Text>
          </Pressable>
        </MotionIn>
      ))}
    </View>
  );
}
