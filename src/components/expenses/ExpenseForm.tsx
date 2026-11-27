import { useState, type ElementRef, type RefObject } from 'react';
import {Modal, TextInput, View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { ChevronDown, X } from 'lucide-react-native';
import { Text } from '@/src/components/ui/Text';
import { TextField } from '@/src/components/ui/TextField';
import { Button } from '@/src/components/ui/Button';
import { colors } from '@/src/theme/tokens';

const categories = ['Inventory', 'Rent', 'Delivery', 'Utilities', 'Supplies', 'Other'];
const paymentMethods = ['Cash', 'Bank', 'Mobile Wallet'];
type Picker = 'category' | 'payment' | null;

function FieldLabel({ children }: { children: string }) { return <Text variant="muted" className="mb-1.5 text-[12px]">{children}</Text>; }

function EntryInput({ value, onChangeText, placeholder, keyboardType = 'default' }: { value: string; onChangeText: (value: string) => void; placeholder: string; keyboardType?: 'default' | 'decimal-pad' }) {
  return <TextField value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.secondary} keyboardType={keyboardType} className="px-3.5"/>;
}

export function ExpenseForm({ titleRef, title, setTitle, category, setCategory, amount, setAmount, payment, setPayment, note, setNote, error, onSave, editing }: {
  titleRef: RefObject<ElementRef<typeof TextInput> | null>;
  title: string; setTitle: (value: string) => void; category: string; setCategory: (value: string) => void;
  amount: string; setAmount: (value: string) => void; payment: string; setPayment: (value: string) => void;
  note: string; setNote: (value: string) => void; error: string; onSave: () => void; editing: boolean;
}) {
  const [picker, setPicker] = useState<Picker>(null);
  const options = picker === 'category' ? categories : paymentMethods;
  const dateLabel = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return (
    <>
      <View className="mb-6 rounded-[24px]   bg-elevated p-5" style={{ shadowColor: '#05020B', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 2 }}>
        <Text variant="heading" className="mb-4 text-[17px]">{editing ? 'Edit Expense' : 'New Expense'}</Text>
        <FieldLabel>Expense title</FieldLabel><TextField ref={titleRef} value={title} onChangeText={setTitle} placeholder="e.g. Stock Purchase" placeholderTextColor={colors.secondary} className="px-3.5"/>
        <View className="mt-3 flex-row gap-3">
          <View className="flex-1"><FieldLabel>Category</FieldLabel><Pressable onPress={() => setPicker('category')} className="h-[47px] flex-row items-center justify-between rounded-2xl   bg-background px-3.5"><Text variant="medium" className="text-[13px]">{category}</Text><ChevronDown size={16} color={colors.lavender}/></Pressable></View>
          <View className="flex-1"><FieldLabel>Amount (৳)</FieldLabel><EntryInput value={amount} onChangeText={setAmount} placeholder="1,500" keyboardType="decimal-pad"/></View>
        </View>
        <View className="mt-3 flex-row gap-3">
          <View className="flex-1"><FieldLabel>Payment method</FieldLabel><Pressable onPress={() => setPicker('payment')} className="h-[47px] flex-row items-center justify-between rounded-2xl   bg-background px-3.5"><Text variant="medium" className="text-[13px]">{payment}</Text><ChevronDown size={16} color={colors.lavender}/></Pressable></View>
          <View className="flex-1"><FieldLabel>Date</FieldLabel><View className="h-[47px] justify-center rounded-2xl   bg-background px-3.5"><Text variant="medium" className="text-[13px]">{dateLabel}</Text></View></View>
        </View>
        <View className="mt-3"><FieldLabel>Notes (optional)</FieldLabel><EntryInput value={note} onChangeText={setNote} placeholder="Add a note"/></View>
        {error ? <Text className="mt-3 text-[12px] text-rose-300">{error}</Text> : null}
        <Button onPress={onSave} className="mt-5"><Text variant="semibold" className="text-[15px]">{editing ? 'Save Changes' : 'Save Expense'}</Text></Button>
      </View>
      <Modal visible={picker !== null} transparent animationType="fade" onRequestClose={() => setPicker(null)}>
        <Pressable onPress={() => setPicker(null)} className="flex-1 justify-end bg-black/60">
          <Pressable className="rounded-t-[25px]   bg-card px-5 pb-8 pt-5">
            <View className="mb-3 flex-row items-center justify-between"><Text variant="heading" className="text-[18px]">{picker === 'category' ? 'Choose category' : 'Payment method'}</Text><Pressable onPress={() => setPicker(null)} className="h-9 w-9 items-center justify-center rounded-full bg-elevated"><X size={17} color={colors.text}/></Pressable></View>
            {options.map((option) => <Pressable key={option} onPress={() => { if (picker === 'category') setCategory(option); else setPayment(option); setPicker(null); }} className="  py-3.5"><Text variant="medium" className="text-[14px]">{option}</Text></Pressable>)}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
