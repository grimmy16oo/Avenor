import { View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { Text } from '@/src/components/ui/Text';
import { useLanguage, type AppLanguage } from '@/src/context/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return <View className="flex-row rounded-full bg-card p-1">
    {(['en', 'bn'] as AppLanguage[]).map((option) => {
      const active = language === option;
      return <Pressable key={option} onPress={() => setLanguage(option)} accessibilityRole="button" accessibilityLabel={option === 'en' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'} accessibilityState={{ selected: active }} className={`min-w-[40px] items-center rounded-full px-2.5 py-2 ${active ? 'bg-primary' : ''}`}>
        <Text variant="semibold" className={`text-[10px] ${active ? 'text-background' : 'text-secondary'}`}>{option === 'en' ? 'EN' : 'বাংলা'}</Text>
      </Pressable>;
    })}
  </View>;
}
