import { PackageCheck, TriangleAlert } from 'lucide-react-native';
import { View } from 'react-native';
import { Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
export function InventoryOverview({ quantity, lowStock }: { quantity: number; lowStock: number }) {
  return (
    <View className="mb-5 flex-row gap-3">
      <Card className="flex-1 px-4 py-4"><View className="mb-3 h-9 w-9 items-center justify-center rounded-xl bg-primary/20"><PackageCheck size={18} color="#D8B8F5"/></View><Text variant="muted" className="text-[11px]">ITEMS IN STOCK</Text><Text variant="display" className="mt-1 text-[24px]">{quantity}</Text><Text variant="muted" className="mt-1 text-[10px]">across your catalog</Text></Card>
      <Card className="flex-1 px-4 py-4"><View className="mb-3 h-9 w-9 items-center justify-center rounded-xl bg-[#472C53]"><TriangleAlert size={18} color="#D8B8F5"/></View><Text variant="muted" className="text-[11px]">LOW STOCK</Text><Text variant="display" className="mt-1 text-[24px]">{lowStock}</Text><Text variant="muted" className="mt-1 text-[10px]">items to replenish</Text></Card>
    </View>
  );
}
