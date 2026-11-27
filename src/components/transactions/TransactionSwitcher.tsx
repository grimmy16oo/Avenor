import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';

export type TransactionSection = 'sales' | 'expenses';

const options = [
  { value: 'sales', label: 'Sales' },
  { value: 'expenses', label: 'Expenses' },
] as const;

export function TransactionSwitcher({ value, onChange }: { value: TransactionSection; onChange: (value: TransactionSection) => void }) {
  return (
    <MotionSegmentedControl
      options={options}
      value={value}
      onChange={onChange}
      containerClassName="mb-5 flex-row rounded-full bg-card p-1"
      itemClassName="py-2.5"
      textClassName="text-[12px]"
      accessibilityRole="tab"
    />
  );
}
