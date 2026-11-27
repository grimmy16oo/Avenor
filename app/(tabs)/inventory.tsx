import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Boxes, Plus, Sparkles } from 'lucide-react-native';
import { Screen, Card } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { InventoryCatalog } from '@/src/components/inventory/InventoryCatalog';
import { InventoryItemForm } from '@/src/components/inventory/InventoryItemForm';
import { InventoryOverview } from '@/src/components/inventory/InventoryOverview';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Button } from '@/src/components/ui/Button';
import { MotionCounter } from '@/src/components/motion/MotionCounter';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { initialInventory, formatBDT } from '@/src/services/mockFinance';
import type { InventoryItem } from '@/src/types/finance';
import { colors } from '@/src/theme/tokens';

export default function InventoryScreen() {
  const [items, setItems] = useState<InventoryItem[]>(initialInventory);
  const [selected, setSelected] = useState<InventoryItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const quantity = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);
  const lowStock = useMemo(() => items.filter((item) => item.quantity <= 10).length, [items]);
  const stockValue = useMemo(() => items.reduce((total, item) => total + item.quantity * item.unitPrice, 0), [items]);

  const addItem = (name: string, category: string, count: number, unitPrice: number) => {
    const item = { id: `item-${Date.now()}`, name, category, quantity: count, unitPrice };
    setItems((current) => [item, ...current]);
    setSelected(item);
    setFormOpen(false);
  };

  return <>
    <Screen stickyTitle="Inventory">
      <PageHeader title="Inventory" subtitle="Keep your products in order." action={<View className="h-11 w-11 items-center justify-center rounded-full bg-card"><Boxes size={19} color={colors.lavender}/></View>}/>
      <MotionHero><MotionIn><InventoryOverview quantity={quantity} lowStock={lowStock}/></MotionIn></MotionHero>
      <MotionIn delay={60}><Card className="mb-6 flex-row items-center justify-between bg-elevated px-5 py-5"><View><Text variant="muted" className="text-[12px]">ESTIMATED STOCK VALUE</Text><MotionCounter value={stockValue} prefix="৳" variant="display" className="mt-1 text-[24px]"/></View><View className="h-10 w-10 items-center justify-center rounded-xl bg-primary/20"><Sparkles size={19} color={colors.lavender}/></View></Card></MotionIn>
      <MotionIn delay={110}><Button onPress={() => setFormOpen(true)} className="mb-6"><Plus size={19} color="white" strokeWidth={2.5}/><Text variant="semibold" className="ml-2 text-[15px]">Add Product</Text></Button></MotionIn>
      <MotionIn delay={150}><InventoryCatalog items={items} onSelect={setSelected}/></MotionIn>
      {selected && <MotionIn key={selected.id} distance={8}><Card className="mb-6 bg-elevated px-5 py-5"><Text variant="heading" className="text-[16px]">{selected.name}</Text><Text variant="muted" className="mt-1 text-[12px]">{selected.category}</Text><View className="my-4"/><View className="flex-row justify-between"><View><Text variant="muted" className="text-[12px]">QUANTITY</Text><Text variant="semibold" className="mt-1 text-[15px]">{selected.quantity} pcs</Text></View><View><Text variant="muted" className="text-[12px]">UNIT PRICE</Text><Text variant="semibold" className="mt-1 text-[15px]">{formatBDT(selected.unitPrice)}</Text></View><View><Text variant="muted" className="text-[12px]">STOCK VALUE</Text><Text variant="semibold" className="mt-1 text-[15px]">{formatBDT(selected.quantity * selected.unitPrice)}</Text></View></View></Card></MotionIn>}
    </Screen>
    <InventoryItemForm visible={formOpen} onClose={() => setFormOpen(false)} onSave={addItem}/>
  </>;
}
