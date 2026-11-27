import { View } from 'react-native';
import { Card } from './Screen';
import { Text } from './Text';

export function MetricCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return <Card className="min-h-32 flex-1"><Text variant="muted" className="text-xs">{label}</Text><Text variant="heading" className="mt-3 text-xl">{value}</Text><View className="mt-2"><Text variant="muted" className="text-xs">{hint}</Text></View></Card>;
}
