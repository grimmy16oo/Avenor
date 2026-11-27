import type { LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';
import { Card, Screen } from './ui/Screen';
import { Text } from './ui/Text';
import { colors } from '@/src/theme/tokens';

export function SectionScreen({ title, eyebrow, description, icon: Icon, value, caption }: { title: string; eyebrow: string; description: string; icon: LucideIcon; value: string; caption: string }) {
  return <Screen><Text variant="muted" className="text-[10px] tracking-[2px]">{eyebrow}</Text><Text variant="display" className="mt-2 text-3xl">{title}</Text><Text variant="muted" className="mb-6 mt-2 text-sm leading-6">{description}</Text><Card className="mb-4 bg-elevated"><View className="mb-5 h-12 w-12 items-center justify-center rounded-2xl bg-primary/15"><Icon size={22} color={colors.lavender}/></View><Text variant="muted" className="text-xs">{caption.toUpperCase()}</Text><Text variant="display" className="mt-2 text-3xl">{value}</Text><Text variant="muted" className="mt-2 text-xs">Mock data · last updated today</Text></Card><Card><Text variant="heading" className="text-base">Your workspace is ready</Text><Text variant="muted" className="mt-2 text-sm leading-6">This starter screen confirms Expo Router, fonts, icons, NativeWind and the AVENOR theme are connected.</Text></Card></Screen>;
}
