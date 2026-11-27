import { Bell, Building2, ChevronRight, CircleHelp, Moon, WalletCards } from 'lucide-react-native';
import {Switch, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';

export function BusinessProfileCard({ name, type, onEdit }: { name: string; type: string; onEdit: () => void }) {
  const initials = name.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'A';
  return <Card className="mb-6 p-5">
    <View className="flex-row items-center"><View className="mr-4 h-[58px] w-[58px] items-center justify-center rounded-[20px] bg-primary"><Text variant="display" className="text-[20px]">{initials}</Text></View><View className="flex-1"><Text variant="heading" className="text-[18px]">{name}</Text><Text variant="muted" className="mt-1 text-[13px]">{type}</Text></View><View className="rounded-full bg-primary/15 px-3 py-1.5"><Text variant="medium" className="text-[12px] text-lavender">BUSINESS</Text></View></View>
    <View className="my-4"/>
    <Pressable onPress={onEdit} className="flex-row items-center justify-between"><View className="flex-row items-center"><Building2 size={17} color={colors.lavender}/><Text variant="semibold" className="ml-2.5 text-[13px]">Business Information</Text></View><ChevronRight size={17} color={colors.secondary}/></Pressable>
  </Card>;
}

export function ProfilePreferences({ notifications, onNotificationsChange }: { notifications: boolean; onNotificationsChange: (value: boolean) => void }) {
  return <Card className="mb-6 px-5 py-3">
    <Text variant="heading" className="mb-2 mt-1 text-[16px]">Preferences</Text>
    <View className="flex-row items-center py-3"><View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-elevated"><Bell size={17} color={colors.lavender}/></View><View className="flex-1"><Text variant="medium" className="text-[13px]">Notifications</Text><Text variant="muted" className="mt-0.5 text-[12px]">Get updates about your business</Text></View><Switch value={notifications} onValueChange={onNotificationsChange} trackColor={{ false: colors.elevated, true: colors.primary }} thumbColor="#FFFFFF"/></View>
    <View className="flex-row items-center   py-3"><View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-elevated"><WalletCards size={17} color={colors.lavender}/></View><View className="flex-1"><Text variant="medium" className="text-[13px]">Currency</Text><Text variant="muted" className="mt-0.5 text-[12px]">Bangladeshi Taka</Text></View><Text variant="semibold" className="text-[12px] text-lavender">BDT</Text></View>
    <View className="flex-row items-center py-3"><View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-elevated"><Moon size={17} color={colors.lavender}/></View><View className="flex-1"><Text variant="medium" className="text-[13px]">Appearance</Text><Text variant="muted" className="mt-0.5 text-[12px]">Avenor dark theme</Text></View><Text variant="semibold" className="text-[12px] text-lavender">Dark</Text></View>
  </Card>;
}

export function AboutCard() {
  return <Card className="mb-6 flex-row items-center px-5 py-5"><View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/20"><CircleHelp size={19} color={colors.lavender}/></View><View className="flex-1"><Text variant="semibold" className="text-[14px]">About Avenor</Text><Text variant="muted" className="mt-1 text-[12px]">Business finances, made clearer.</Text></View><Text variant="muted" className="text-[12px]">v1.0.0</Text></Card>;
}
