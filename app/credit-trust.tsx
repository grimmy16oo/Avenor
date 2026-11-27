import { router } from 'expo-router';
import { ArrowLeft, ArrowUpRight, BadgeCheck, CircleAlert, CircleHelp, Clock3, CreditCard, Database, FileCheck2, Link2, ShieldCheck, Store, TrendingUp, Warehouse } from 'lucide-react-native';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Card, Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { colors } from '@/src/theme/tokens';
import { formatBDT } from '@/src/services/mockFinance';

function Status({ label, tone = 'unavailable' }: { label: string; tone?: 'verified' | 'unverified' | 'unavailable' | 'review' }) {
  const styles = {
    verified: 'bg-primary/15 text-lavender',
    unverified: 'bg-elevated text-secondary',
    unavailable: 'bg-background text-secondary',
    review: 'bg-primary/10 text-lavender',
    muted: 'bg-elevated text-secondary',
  } as const;
  return <View className={`rounded-full px-2.5 py-1 ${styles[tone]}`}><Text variant="medium" className={`text-[10px] ${tone === 'verified' || tone === 'review' ? 'text-lavender' : 'text-secondary'}`}>{label}</Text></View>;
}

function CheckRow({ icon: Icon, title, detail, status, tone }: { icon: typeof ShieldCheck; title: string; detail: string; status: string; tone: 'verified' | 'unverified' | 'unavailable' | 'review' }) {
  return <View className="flex-row items-center py-3"><View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-elevated"><Icon size={17} color={colors.lavender}/></View><View className="flex-1 pr-2"><Text variant="medium" className="text-[12px]">{title}</Text><Text variant="muted" className="mt-0.5 text-[10px] leading-4">{detail}</Text></View><Status label={status} tone={tone}/></View>;
}

const stages = [
  { number: '01', title: 'Build your records', detail: 'Keep daily sales, stock, and expense entries up to date.', state: 'In progress' },
  { number: '02', title: 'Verify business activity', detail: 'Connect eligible payment and business records when available.', state: 'Not started' },
  { number: '03', title: 'Institutional review', detail: 'A participating lender may assess an application under its own rules.', state: 'Lender decision' },
];

export default function CreditTrustScreen() {
  return <Screen>
    <PageHeader title="Business Trust" subtitle="Credit & Financing · Readiness overview" leading={<Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back" className="h-10 w-10 items-center justify-center rounded-full   bg-card"><ArrowLeft size={18} color={colors.text}/></Pressable>}/>

    <View className="mb-4 flex-row items-center rounded-2xl   bg-card px-4 py-3"><CircleHelp size={16} color={colors.lavender}/><Text variant="muted" className="ml-2 flex-1 text-[10px] leading-4">Preview uses illustrative sample data. Nothing here is independently verified.</Text></View>

    <View className="mb-3 flex-row gap-3">
      <Card className="flex-1 px-4 py-4"><View className="flex-row items-center justify-between"><Text variant="muted" className="text-[10px]">RECORD CONSISTENCY</Text><Database size={15} color={colors.lavender}/></View><View className="mt-2 flex-row items-baseline"><Text variant="display" className="text-[28px]">82</Text><Text variant="medium" className="ml-1 text-[11px] text-secondary">/100</Text></View><Text variant="muted" className="mt-1 text-[10px]">Illustrative score</Text><View className="mt-3"><Status label="Unverified" tone="unverified"/></View></Card>
      <Card className="flex-1 px-4 py-4"><View className="flex-row items-center justify-between"><Text variant="muted" className="text-[10px]">READINESS</Text><ShieldCheck size={15} color={colors.lavender}/></View><Text variant="heading" className="mt-3 text-[16px]">Building</Text><Text variant="muted" className="mt-1 text-[10px]">More records needed</Text><View className="mt-3"><Status label="Not an approval" tone="review"/></View></Card>
    </View>

    <Card className="mb-4 px-4 py-2">
      <View className="mb-1 flex-row items-center justify-between"><Text variant="heading" className="text-[14px]">Business signals</Text><Text variant="muted" className="text-[9px]">Maya Boutique · Dhaka</Text></View>
      <CheckRow icon={FileCheck2} title="Business records" detail="Trade licence and ownership documents not submitted." status="Unverified" tone="unverified"/>
      
      <CheckRow icon={TrendingUp} title="Sales pattern" detail="Sample review flags a higher-than-usual Friday total." status="Review" tone="review"/>
      
      <CheckRow icon={Warehouse} title="Sales vs. inventory" detail="Sales entries exceed stock movement in 2 sample days." status="Needs review" tone="review"/>
      
      <CheckRow icon={Store} title="Local peer benchmark" detail="Comparable boutique data is not available yet." status="Unavailable" tone="unavailable"/>
    </Card>

    <Card className="mb-4 px-4 py-2">
      <View className="mb-1 flex-row items-center justify-between"><Text variant="heading" className="text-[14px]">Payment connections</Text><Link2 size={16} color={colors.lavender}/></View>
      <CheckRow icon={CreditCard} title="Digital payments" detail="No bKash, Nagad, or card account connected." status="Not connected" tone="unavailable"/>
      
      <CheckRow icon={Database} title="Partner data API" detail="No financial institution data connection is active." status="Unavailable" tone="unavailable"/>
      <View className="mt-1 rounded-xl bg-elevated px-3 py-2.5"><Text variant="muted" className="text-[10px] leading-4">Connecting a source does not guarantee verification, financing, or approval.</Text></View>
    </Card>

    <Card className="mb-4 px-4 py-4">
      <View className="mb-3 flex-row items-center"><CircleAlert size={16} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">Recent risk alerts</Text></View>
      <View className="mb-3 rounded-xl bg-background p-3"><View className="flex-row items-center justify-between"><Text variant="medium" className="text-[11px]">Sales spike · Friday</Text><Status label="Sample alert" tone="review"/></View><Text variant="muted" className="mt-1.5 text-[10px] leading-4">Recorded sales of {formatBDT(46800)} are about 2.1× this shop&apos;s sample daily average. Check receipts and entry accuracy.</Text></View>
      <View className="rounded-xl   bg-background p-3"><View className="flex-row items-center justify-between"><Text variant="medium" className="text-[11px]">Stock movement gap</Text><Status label="Sample alert" tone="review"/></View><Text variant="muted" className="mt-1.5 text-[10px] leading-4">Two sample sales have no matching inventory reduction. Confirm the item count or update stock records.</Text></View>
      <View className="mt-3 flex-row items-center"><Clock3 size={13} color={colors.secondary}/><Text variant="muted" className="ml-1.5 text-[9px]">Example alerts only · no fraud finding</Text></View>
    </Card>

    <Card className="mb-4 px-4 py-4">
      <View className="mb-1 flex-row items-center justify-between"><Text variant="heading" className="text-[14px]">Financing pathway</Text><ArrowUpRight size={16} color={colors.lavender}/></View>
      <Text variant="muted" className="mb-3 text-[10px] leading-4">Illustrative stages show possible preparation steps, not a loan offer or eligibility result.</Text>
      {stages.map((stage, index) => <View key={stage.number} className={`flex-row py-3 ${index < stages.length - 1 ? ' ' : ''}`}><View className="mr-3 h-7 w-7 items-center justify-center rounded-lg bg-primary/15"><Text variant="semibold" className="text-[10px] text-lavender">{stage.number}</Text></View><View className="flex-1"><View className="flex-row items-center justify-between"><Text variant="medium" className="text-[11px]">{stage.title}</Text><Text variant="medium" className="text-[9px] text-secondary">{stage.state}</Text></View><Text variant="muted" className="mt-1 text-[10px] leading-4">{stage.detail}</Text></View></View>)}
    </Card>

    <View className="mb-2 flex-row items-start px-1"><BadgeCheck size={14} color={colors.secondary}/><Text variant="muted" className="ml-2 flex-1 text-[9px] leading-4">Financial institutions retain full lending authority. Any financing decision, terms, and verification are determined by the institution.</Text></View>
  </Screen>;
}
