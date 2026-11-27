import { useState } from 'react';
import { router } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { ChevronRight, Landmark, ShieldCheck, Settings2 } from 'lucide-react-native';
import { Screen, Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { AboutCard, BusinessProfileCard, ProfilePreferences } from '@/src/components/profile/ProfileCards';
import { BusinessInfoModal } from '@/src/components/profile/BusinessInfoModal';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { dashboardSummary } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const [businessName, setBusinessName] = useState(dashboardSummary.businessName);
  const [businessType, setBusinessType] = useState('Boutique & Apparel');
  const [notifications, setNotifications] = useState(true);
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(businessName);
  const [draftType, setDraftType] = useState(businessType);

  const openEdit = () => { setDraftName(businessName); setDraftType(businessType); setEditing(true); };
  const saveDetails = () => {
    if (draftName.trim()) setBusinessName(draftName.trim());
    if (draftType.trim()) setBusinessType(draftType.trim());
    setEditing(false);
  };

  return <>
    <Screen stickyTitle="Profile">
      <PageHeader title="Profile" subtitle="Manage your business workspace." action={<Pressable accessibilityLabel="Profile settings" className="h-11 w-11 items-center justify-center rounded-full bg-card active:opacity-80"><Settings2 size={19} color={colors.lavender}/></Pressable>}/>

      <MotionHero><MotionIn><BusinessProfileCard name={businessName} type={businessType} onEdit={openEdit}/></MotionIn></MotionHero>

      <MotionIn delay={60}>
        <Pressable onPress={() => router.push('/(tabs)/credit')} accessibilityRole="button" className="mb-3 flex-row items-center rounded-[22px] bg-card px-4 py-4 active:opacity-80">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/15"><ShieldCheck size={19} color={colors.lavender}/></View>
          <View className="flex-1"><Text variant="semibold" className="text-[14px]">Credit & Financing</Text><Text variant="muted" className="mt-1 text-[12px]">Business trust and verification</Text></View>
          <ChevronRight size={18} color={colors.secondary}/>
        </Pressable>
      </MotionIn>
      <MotionIn delay={100}>
        <Pressable onPress={() => router.push('/lender-portal')} accessibilityRole="button" className="mb-6 flex-row items-center rounded-[22px] bg-elevated px-4 py-4 active:opacity-80">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-background"><Landmark size={18} color={colors.lavender}/></View>
          <View className="flex-1"><Text variant="semibold" className="text-[13px]">Lender Portal</Text><Text variant="muted" className="mt-1 text-[12px]">Separate officer demo workspace</Text></View>
          <ChevronRight size={18} color={colors.secondary}/>
        </Pressable>
      </MotionIn>

      <MotionIn delay={140}>
        <View className="mb-3 flex-row items-center justify-between"><Text variant="heading" className="text-[16px]">Business Snapshot</Text><Text variant="muted" className="text-[12px]">Today</Text></View>
        <View className={`mb-6 gap-3 ${compact ? 'flex-col' : 'flex-row'}`}>
          <Card className="flex-1 px-4 py-5"><Text variant="muted" className="text-[12px]">CASH BALANCE</Text><MotionCounter value={dashboardSummary.balance} prefix="৳" variant="display" className="mt-2 text-[20px]"/></Card>
          <Card className="flex-1 px-4 py-5"><Text variant="muted" className="text-[12px]">CUSTOMER DUES</Text><MotionCounter value={dashboardSummary.receivables} prefix="৳" variant="display" className="mt-2 text-[20px]"/></Card>
        </View>
      </MotionIn>

      <MotionIn delay={180}>
        <Text variant="heading" className="mb-3 text-[16px]">App Preferences</Text>
        <ProfilePreferences notifications={notifications} onNotificationsChange={setNotifications}/>
      </MotionIn>
      <MotionIn delay={220}><AboutCard/></MotionIn>
      <Text variant="muted" className="mb-4 text-center text-[12px]">Avenor · Business finances, made clearer.</Text>
    </Screen>
    <BusinessInfoModal visible={editing} name={draftName} type={draftType} setName={setDraftName} setType={setDraftType} onClose={() => setEditing(false)} onSave={saveDetails}/>
  </>;
}
