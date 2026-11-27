import { useRef, useState, type ElementRef } from 'react';
import { TextInput, View } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { WalletCards } from 'lucide-react-native';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { CategoryBreakdown, type ExpenseCategoryTotal } from '@/src/components/expenses/CategoryBreakdown';
import { ExpenseDetails } from '@/src/components/expenses/ExpenseDetails';
import { ExpenseForm } from '@/src/components/expenses/ExpenseForm';
import { ExpenseHistory } from '@/src/components/expenses/ExpenseHistory';
import { ExpenseSummary } from '@/src/components/expenses/ExpenseSummary';
import { PageHeader } from '@/src/components/ui/PageHeader';
import { Button } from '@/src/components/ui/Button';
import { MotionHero } from '@/src/components/motion/MotionHero';
import { MotionIn } from '@/src/components/motion/MotionIn';
import { MotionModal } from '@/src/components/motion/MotionModal';
import { expenseCategories, initialExpenses } from '@/src/services/mockFinance';
import type { ExpenseRecord } from '@/src/types/finance';
import { colors } from '@/src/theme/tokens';
import { TransactionSwitcher, type TransactionSection } from '@/src/components/transactions/TransactionSwitcher';

const initialMonthTotal = expenseCategories.reduce((sum, category) => sum + category.amount, 0);
const initialCategoryTotals = expenseCategories.map((category) => ({ ...category }));
const categoryGroup = (category: string) => category === 'Inventory' ? 'Stock Purchase' : category === 'Delivery' ? 'Transport' : category === 'Supplies' ? 'Other' : category;
const today = new Date();
const todayDate = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function ExpensesScreen({ onChangeSection }: { onChangeSection?: (section: TransactionSection) => void } = {}) {
  const titleRef = useRef<ElementRef<typeof TextInput>>(null);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(initialExpenses);
  const [categories, setCategories] = useState<ExpenseCategoryTotal[]>(initialCategoryTotals);
  const [monthTotal, setMonthTotal] = useState(initialMonthTotal);
  const [recordCount, setRecordCount] = useState(24);
  const [selectedExpense, setSelectedExpense] = useState<ExpenseRecord | null>(initialExpenses[0] ?? null);
  const [editingExpense, setEditingExpense] = useState<ExpenseRecord | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Inventory');
  const [amount, setAmount] = useState('');
  const [payment, setPayment] = useState('Cash');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const resetForm = () => { setEditingExpense(null); setTitle(''); setCategory('Inventory'); setAmount(''); setPayment('Cash'); setNote(''); setError(''); };
  const adjustCategory = (group: string, delta: number) => setCategories((current) => current.map((entry) => entry.name === group ? { ...entry, amount: Math.max(0, entry.amount + delta) } : entry));

  const saveExpense = () => {
    const parsedAmount = Number(amount.replace(/,/g, ''));
    if (!title.trim()) { setError('Enter an expense title.'); return; }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) { setError('Enter an amount greater than zero.'); return; }
    const next: ExpenseRecord = {
      id: editingExpense?.id ?? `expense-${Date.now()}`,
      title: title.trim(), category, amount: parsedAmount, payment,
      date: editingExpense?.date ?? todayDate,
      dayLabel: editingExpense?.dayLabel ?? 'Today', note: note.trim(),
    };
    if (editingExpense) {
      setExpenses((current) => current.map((entry) => entry.id === editingExpense.id ? next : entry));
      const delta = parsedAmount - editingExpense.amount;
      setMonthTotal((current) => current + delta);
      adjustCategory(categoryGroup(editingExpense.category), -editingExpense.amount);
      adjustCategory(categoryGroup(category), parsedAmount);
    } else {
      setExpenses((current) => [next, ...current]);
      setMonthTotal((current) => current + parsedAmount);
      setRecordCount((current) => current + 1);
      adjustCategory(categoryGroup(category), parsedAmount);
    }
    setSelectedExpense(next);
    resetForm();
  };

  const beginAdd = () => {
    resetForm();
    setTimeout(() => titleRef.current?.focus(), 200);
  };

  const beginEdit = () => {
    if (!selectedExpense) return;
    setEditingExpense(selectedExpense);
    setTitle(selectedExpense.title);
    setCategory(selectedExpense.category);
    setAmount(String(selectedExpense.amount));
    setPayment(selectedExpense.payment);
    setNote(selectedExpense.note);
    setError('');
  };

  const deleteSelected = () => {
    if (!selectedExpense) return;
    setExpenses((current) => current.filter((entry) => entry.id !== selectedExpense.id));
    setMonthTotal((current) => Math.max(0, current - selectedExpense.amount));
    setRecordCount((current) => Math.max(0, current - 1));
    adjustCategory(categoryGroup(selectedExpense.category), -selectedExpense.amount);
    setSelectedExpense(null);
    setConfirmDelete(false);
  };

  return (
    <>
      <Screen stickyTitle="Expenses">
        <PageHeader title="Expenses" subtitle="Know where your money goes." action={<Pressable accessibilityLabel="Wallet" className="h-11 w-11 items-center justify-center rounded-full bg-card active:opacity-80"><WalletCards size={18} color={colors.lavender}/></Pressable>}/>
        {onChangeSection ? <TransactionSwitcher value="expenses" onChange={onChangeSection}/> : null}

        <MotionHero><MotionIn><ExpenseSummary total={monthTotal} recordCount={recordCount}/></MotionIn></MotionHero>
        <MotionIn delay={60}><CategoryBreakdown categories={categories} total={monthTotal}/></MotionIn>
        <MotionIn delay={110}><Button onPress={beginAdd} className="mb-6"><Text variant="semibold" className="text-[16px]">+ Add Expense</Text></Button></MotionIn>
        <MotionIn delay={150}><ExpenseForm titleRef={titleRef} title={title} setTitle={setTitle} category={category} setCategory={setCategory} amount={amount} setAmount={setAmount} payment={payment} setPayment={setPayment} note={note} setNote={setNote} error={error} onSave={saveExpense} editing={Boolean(editingExpense)}/></MotionIn>
        <MotionIn delay={190}><ExpenseHistory expenses={expenses} onSelect={setSelectedExpense}/></MotionIn>
        {selectedExpense && <MotionIn key={selectedExpense.id} distance={8}><ExpenseDetails expense={selectedExpense} onEdit={beginEdit} onDelete={() => setConfirmDelete(true)}/></MotionIn>}
      </Screen>

      <MotionModal visible={confirmDelete} variant="dialog" onRequestClose={() => setConfirmDelete(false)}>
        <View className="w-full rounded-[24px] bg-card p-5"><Text variant="heading" className="text-[18px]">Delete this expense?</Text><Text variant="muted" className="mt-2 text-[13px] leading-5">{selectedExpense?.title} will be removed from your expense history.</Text><View className="mt-5 flex-row gap-3"><Pressable onPress={() => setConfirmDelete(false)} className="flex-1 items-center rounded-full bg-background py-3"><Text variant="semibold" className="text-[13px]">Cancel</Text></Pressable><Pressable onPress={deleteSelected} className="flex-1 items-center rounded-full bg-primary py-3"><Text variant="semibold" className="text-[13px]">Delete</Text></Pressable></View></View>
      </MotionModal>
    </>
  );
}
