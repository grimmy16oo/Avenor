import { useState } from 'react';
import {Modal, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { X } from 'lucide-react-native';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import { colors } from '@/src/theme/tokens';
import { Button } from '@/src/components/ui/Button';

const categories = ['Menswear', 'Sarees', 'Accessories'];

export function InventoryItemForm({ visible, onClose, onSave }: { visible: boolean; onClose: () => void; onSave: (name: string, category: string, quantity: number, price: number) => void }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    const qty = Number(quantity);
    const unitPrice = Number(price.replace(/,/g, ''));
    if (!name.trim()) { setError('Enter a product name.'); return; }
    if (!Number.isInteger(qty) || qty < 0) { setError('Enter a valid quantity.'); return; }
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) { setError('Enter a unit price greater than zero.'); return; }
    onSave(name.trim(), category, qty, unitPrice);
    setName(''); setCategory(categories[0]); setQuantity(''); setPrice(''); setError('');
  };

  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View className="flex-1 justify-end bg-black/60"><View className="rounded-t-[28px]   bg-card px-5 pb-8 pt-5">
      <View className="mb-5 flex-row items-center justify-between"><Text variant="heading" className="text-[20px]">Add Product</Text><Pressable onPress={onClose} accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={18} color={colors.text}/></Pressable></View>
      <Text variant="muted" className="mb-1.5 text-[11px]">Product name</Text><TextField value={name} onChangeText={setName} placeholder="e.g. Cotton Kurta" placeholderTextColor={colors.secondary} className="mb-3 px-3.5"/>
      <Text variant="muted" className="mb-2 text-[11px]">Category</Text><View className="mb-3 flex-row gap-2">{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} className={`rounded-full px-3 py-2 ${category === item ? 'bg-primary' : 'bg-elevated'}`}><Text variant="medium" className={`text-[10px] ${category === item ? 'text-background' : 'text-lavender'}`}>{item}</Text></Pressable>)}</View>
      <View className="flex-row gap-3"><View className="flex-1"><Text variant="muted" className="mb-1.5 text-[11px]">Quantity</Text><TextField value={quantity} onChangeText={setQuantity} keyboardType="number-pad" placeholder="0" placeholderTextColor={colors.secondary}/></View><View className="flex-1"><Text variant="muted" className="mb-1.5 text-[11px]">Unit price (BDT)</Text><TextField value={price} onChangeText={setPrice} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={colors.secondary}/></View></View>
      {error ? <Text className="mt-3 text-[12px] text-rose-300">{error}</Text> : null}
      <Button onPress={save} className="mt-5"><Text variant="semibold" className="text-[15px]">Save Product</Text></Button>
    </View></View>
  </Modal>;
}
