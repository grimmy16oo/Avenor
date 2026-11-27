import { useState } from 'react';
import { router } from 'expo-router';
import { ArrowLeft, ArrowRight, BadgeCheck, Banknote, Check, ChevronRight, CircleHelp, Clock3, FileCheck2, Sparkles, Store, TrendingUp } from 'lucide-react-native';
import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { CreditScoreRing } from '@/src/components/credit/CreditScoreRing';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionModal } from '@/src/components/motion/MotionModal';
import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';
import { MotionProgress } from '@/src/components/motion/MotionProgress';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { Button } from '@/src/components/ui/Button';
import { Card, Screen } from '@/src/components/ui/Screen';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Text } from '@/src/components/ui/Text';
import { formatBDT, sampleCreditScore } from '@/src/services/mockFinance';
import { colors } from '@/src/theme/tokens';

const breakdown = [
  { label: 'Sales consistency', value: 78 },
  { label: 'Cash-flow records', value: 72 },
  { label: 'Inventory records', value: 84 },
  { label: 'Repayment history', value: 60 },
  { label: 'Transaction patterns', value: 81 },
];

const insights = [
  'Sales entries look steady across the sample week.',
  'Two sales do not match recorded stock movement.',
  'Repayment records have not been supplied.',
];

const offers = [
  { id: 'city', bank: 'City Bank', type: 'Illustrative nano-finance', amount: 150000, range: '3–6 months', requirements: 'Trade licence, transaction history, owner NID', fit: 'Demo checklist · gaps' },
  { id: 'brac', bank: 'BRAC Bank', type: 'Illustrative small-business finance', amount: 200000, range: '6–12 months', requirements: 'Business documents, sales records, bank statements', fit: 'Demo checklist · compare' },
];

type Section = 'overview' | 'offers';

const sectionOptions = [
  { value: 'overview', label: 'Overview' },
  { value: 'offers', label: 'Financing offers' },
] as const;

export function PartnerCreditScreen({ showBack = true }: { showBack?: boolean }) {
  const [section, setSection] = useState<Section>('overview');
  const [selected, setSelected] = useState<(typeof offers)[number] | null>(null);
  const [step, setStep] = useState(0);
  const [application, setApplication] = useState('');

  return <>
    <Screen stickyTitle="Credit & Financing">
      <PageHeader
        title="Credit & Financing"
        subtitle="Your demo credit profile and financing options."
        leading={showBack ? <Pressable onPress={() => router.back()} accessibilityLabel="Go back" className="h-10 w-10 items-center justify-center rounded-full bg-card"><ArrowLeft size={18} color={colors.text}/></Pressable> : undefined}
      />

      <MotionSegmentedControl
        options={sectionOptions}
        value={section}
        onChange={setSection}
        containerClassName="mb-6 flex-row rounded-full bg-card p-1"
        itemClassName="py-3"
        textClassName="text-[12px]"
        accessibilityRole="tab"
      />

      {section === 'overview' ? <MotionIn key="overview" distance={10}>
        <MotionHero>
          <MotionIn>
            <Card className="mb-5 items-center px-6 py-6">
              <View className="w-full flex-row items-center justify-between">
                <View className="flex-row items-center"><Sparkles size={16} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">AI Credit Score</Text></View>
                <View className="rounded-full bg-elevated px-3 py-1.5"><Text variant="medium" className="text-[12px] text-lavender">DEMO DATA</Text></View>
              </View>
              <View className="my-5"><CreditScoreRing score={sampleCreditScore}/></View>
              <Text variant="heading" className="text-center text-[16px]">Sample business profile</Text>
              <Text variant="muted" className="mt-1 max-w-[270px] text-center text-[12px] leading-[18px]">Illustrative analysis only. This is not a lender score or credit decision.</Text>
            </Card>
          </MotionIn>
        </MotionHero>

        <MotionIn delay={70}><Card className="mb-5 px-5 py-5">
          <View className="mb-5 flex-row items-center justify-between"><Text variant="heading" className="text-[15px]">Score breakdown</Text><Text variant="muted" className="text-[12px]">SAMPLE · /100</Text></View>
          {breakdown.map((entry, index) => <MotionIn key={entry.label} delay={index * 50} distance={6}><View className={index === breakdown.length - 1 ? '' : 'mb-5'}>
            <View className="mb-2 flex-row items-center justify-between"><Text variant="medium" className="text-[12px]">{entry.label}</Text><MotionCounter value={entry.value} suffix="%" variant="semibold" className="text-[12px] text-lavender"/></View>
            <MotionProgress value={entry.value} height={6}/>
          </View></MotionIn>)}
        </Card></MotionIn>

        <MotionIn delay={120}><Card className="mb-5 px-5 py-5">
          <View className="mb-4 flex-row items-center"><Sparkles size={15} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">Sample insights</Text></View>
          {insights.map((insight, index) => <MotionIn key={insight} delay={index * 80} distance={6}><View className={`flex-row items-start ${index < insights.length - 1 ? 'mb-4' : ''}`}>
            <View className="mr-3 mt-0.5 h-5 w-5 items-center justify-center rounded-full bg-primary/15"><Text variant="semibold" className="text-[12px] text-lavender">{index + 1}</Text></View>
            <Text variant="muted" className="flex-1 text-[12px] leading-[18px]">{insight}</Text>
          </View></MotionIn>)}
          <MotionIn delay={260}><View className="mt-5 rounded-2xl bg-elevated px-4 py-3.5"><Text variant="medium" className="text-[12px] leading-[18px] text-lavender">Suggested: reconcile inventory and keep daily sales records current.</Text></View></MotionIn>
        </Card></MotionIn>

        <Pressable onPress={() => router.push('/credit-trust')} className="mb-6 flex-row items-center rounded-2xl bg-card px-4 py-4">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/15"><BadgeCheck size={18} color={colors.lavender}/></View>
          <View className="flex-1"><Text variant="semibold" className="text-[12px]">Business Trust & Verification</Text><Text variant="muted" className="mt-1 text-[12px]">Review sample alerts and data availability</Text></View>
          <ChevronRight size={17} color={colors.secondary}/>
        </Pressable>
      </MotionIn> : <MotionIn key="offers" distance={10}>
        <View className="mb-5 rounded-2xl bg-primary/10 px-4 py-4">
          <View className="flex-row items-start"><CircleHelp size={16} color={colors.lavender}/><Text variant="muted" className="ml-2.5 flex-1 text-[12px] leading-[18px]">Illustrative examples only. AVENOR does not issue loans or guarantee approval. Partner institutions retain all lending authority.</Text></View>
        </View>

        <View className="mb-4"><Text variant="heading" className="text-[17px]">Potential finance providers</Text><Text variant="muted" className="mt-1 text-[12px]">Compare sample options and requirements.</Text></View>
        {offers.map((offer, index) => <MotionIn key={offer.id} delay={index * 80}>
          <Card className="mb-4 px-5 py-5">
            <View className="flex-row items-center"><View className="mr-3 h-11 w-11 items-center justify-center rounded-2xl bg-elevated"><Banknote size={20} color={colors.lavender}/></View><View className="flex-1"><Text variant="heading" className="text-[15px]">{offer.bank}</Text><Text variant="muted" className="mt-0.5 text-[12px]">{offer.type}</Text></View><View className="rounded-full bg-primary/10 px-2.5 py-1.5"><Text variant="medium" className="text-[12px] text-lavender">SAMPLE</Text></View></View>
            <View className="my-5 flex-row gap-3">
              <View className="flex-1 rounded-2xl bg-elevated px-3.5 py-3.5"><Text variant="muted" className="text-[12px]">ILLUSTRATIVE AMOUNT</Text><Text variant="semibold" className="mt-1.5 text-[13px]">Up to {formatBDT(offer.amount)}</Text></View>
              <View className="flex-1 rounded-2xl bg-elevated px-3.5 py-3.5"><Text variant="muted" className="text-[12px]">EXAMPLE PERIOD</Text><Text variant="semibold" className="mt-1.5 text-[13px]">{offer.range}</Text></View>
            </View>
            <View className="mb-5 flex-row items-start"><FileCheck2 size={15} color={colors.secondary} style={{ marginTop: 2 }}/><Text variant="muted" className="ml-2.5 flex-1 text-[12px] leading-[17px]">Possible requirements: {offer.requirements}.</Text></View>
            <View className="flex-row items-center justify-between"><View className="flex-row items-center"><Store size={13} color={colors.lavender}/><Text variant="medium" className="ml-2 text-[12px] text-lavender">{offer.fit}</Text></View><Button className="min-h-[42px] px-4" onPress={() => { setSelected(offer); setStep(0); }}><Text variant="semibold" className="text-[12px] text-background">Explore offer</Text></Button></View>
          </Card>
        </MotionIn>)}

        <Card className="mb-5 px-5 py-5">
          <View className="mb-3 flex-row items-center"><Clock3 size={16} color={colors.lavender}/><Text variant="heading" className="ml-2 text-[14px]">Application status</Text></View>
          <Text variant="muted" className="text-[12px] leading-[18px]">{application || 'No application started. Explore a sample offer to view the preparation steps.'}</Text>
          <Text variant="muted" className="mt-3 text-[12px]">Demo status only · nothing is submitted to a bank.</Text>
        </Card>
        <View className="mb-3 flex-row items-start px-1"><TrendingUp size={14} color={colors.secondary} style={{ marginTop: 2 }}/><Text variant="muted" className="ml-2 flex-1 text-[12px] leading-[17px]">Eligibility, terms, and lending decisions are determined solely by the financial institution.</Text></View>
      </MotionIn>}
    </Screen>

    <MotionModal visible={!!selected} variant="sheet" onRequestClose={() => setSelected(null)}>
      <Card className="rounded-b-none px-5 pb-9 pt-5">
        <View className="mb-5 flex-row items-center justify-between"><View className="flex-1 pr-3"><Text variant="heading" className="text-[18px]">{selected?.bank} · demo application</Text><Text variant="muted" className="mt-1 text-[12px]">Step {step + 1} of 3 · sample flow only</Text></View><Pressable onPress={() => setSelected(null)} accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><ArrowLeft size={16} color={colors.text}/></Pressable></View>
        <View className="mb-5 flex-row gap-2">{[0, 1, 2].map((item) => <View key={item} className="h-1.5 flex-1 overflow-hidden rounded-full bg-elevated"><MotionProgress value={item <= step ? 100 : 0} height={6}/></View>)}</View>
        <MotionIn key={step} direction="right" distance={12}>
          {step === 0 ? <><Text variant="heading" className="text-[15px]">Review the sample request</Text><Text variant="muted" className="mt-2 text-[12px] leading-5">Example amount up to {selected ? formatBDT(selected.amount) : ''}, with an illustrative {selected?.range} period. This is not an active offer.</Text><Text variant="muted" className="mt-3 text-[12px] leading-4">Potential requirements: {selected?.requirements}.</Text></> : step === 1 ? <><Text variant="heading" className="text-[15px]">Prepare business details</Text><Text variant="muted" className="mt-2 text-[12px] leading-5">Have your trade licence, owner identity details, and recent business records ready for a bank&apos;s own application process.</Text><Text variant="muted" className="mt-3 text-[12px]">This demo does not collect or transmit documents.</Text></> : <><Text variant="heading" className="text-[15px]">Application status preview</Text><View className="mt-3 flex-row items-center rounded-xl bg-elevated px-3 py-3"><Check size={15} color={colors.lavender}/><Text variant="medium" className="ml-2 text-[12px]">{application || 'Not submitted · demo only'}</Text></View><Text variant="muted" className="mt-2 text-[12px] leading-4">No application is sent. A bank retains full authority over any lending decision.</Text></>}
        </MotionIn>
        <View className="mt-6 flex-row gap-3"><Button variant="secondary" className="flex-1" onPress={() => step > 0 ? setStep(step - 1) : setSelected(null)}><Text variant="medium" className="text-[12px]">{step > 0 ? 'Back' : 'Cancel'}</Text></Button><Button className="flex-1" onPress={() => { if (step < 2) setStep(step + 1); else { setApplication('Demo preview · no submission made'); setSelected(null); } }}><View className="flex-row items-center"><Text variant="semibold" className="mr-2 text-[12px] text-background">{step < 2 ? 'Continue' : 'Finish preview'}</Text><ArrowRight size={14} color={colors.background}/></View></Button></View>
      </Card>
    </MotionModal>
  </>;
}
