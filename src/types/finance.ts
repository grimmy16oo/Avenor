export type FinanceTab = 'Home' | 'Sales' | 'Expenses' | 'Inventory' | 'Profile';

export type Transaction = {
  id: string;
  title: string;
  detail: string;
  amount: number;
  kind: 'sale' | 'expense';
};

export type ExpenseRecord = {
  id: string;
  title: string;
  category: string;
  amount: number;
  payment: string;
  date: string;
  dayLabel: string;
  note: string;
};

export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
};

export type SaleFormValues = { customer: string; amount: string };
