import { Screen } from '@/src/components/ui/Screen';
import { BusinessOverview } from '@/src/components/home/BusinessOverview';
import { DailyTotals } from '@/src/components/home/DailyTotals';
import { FinancialPerformance } from '@/src/components/home/FinancialPerformance';
import { HomeHeader } from '@/src/components/home/HomeHeader';
import { OutstandingDues } from '@/src/components/home/OutstandingDues';
import { QuickActions } from '@/src/components/home/QuickActions';
import { RecentTransactions } from '@/src/components/home/RecentTransactions';
import { CreditScorePreview } from '@/src/components/home/CreditScorePreview';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionHero } from '@/src/components/motion/MotionHero';

export default function HomeScreen() {
  return (
    <Screen stickyTitle="AVENOR">
      <MotionIn><HomeHeader /></MotionIn>
      <MotionHero><MotionIn delay={55}><BusinessOverview /></MotionIn></MotionHero>
      <MotionIn delay={105}><QuickActions /></MotionIn>
      <MotionIn delay={155}><FinancialPerformance /></MotionIn>
      <MotionIn delay={205}><DailyTotals /></MotionIn>
      <MotionIn delay={255}><CreditScorePreview /></MotionIn>
      <MotionIn delay={305}><OutstandingDues /></MotionIn>
      <MotionIn delay={355}><RecentTransactions /></MotionIn>
    </Screen>
  );
}
