import { useLanguage, type AppLanguage } from '@/src/context/LanguageContext';
import { MotionSegmentedControl } from '@/src/components/motion/MotionSegmentedControl';

const languageOptions = [
  { value: 'en', label: 'EN', accessibilityLabel: 'Switch to English' },
  { value: 'bn', label: 'বাংলা', accessibilityLabel: 'বাংলায় পরিবর্তন করুন' },
] as const;

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <MotionSegmentedControl<AppLanguage>
      options={languageOptions}
      value={language}
      onChange={setLanguage}
      containerClassName="flex-row rounded-full bg-card p-1"
      itemClassName="min-w-[40px] px-2.5 py-2"
      textClassName="text-[12px]"
      accessibilityRole="button"
      equalWidth={false}
    />
  );
}
