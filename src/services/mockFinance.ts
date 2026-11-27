import type { ExpenseRecord, InventoryItem, Transaction } from '@/src/types/finance';

export const dashboardSummary = {
  businessName: 'Maya Boutique',
  dateLabel: 'THURSDAY, 27 NOVEMBER',
  balance: 128450,
  todaySales: 18400,
  todayExpenses: 4650,
  receivables: 32700,
};

export const weeklyCashFlow = [
  { day: 'Sat', sales: 15400, expenses: 6200, net: 9200 },
  { day: 'Sun', sales: 11200, expenses: 4800, net: 6400 },
  { day: 'Mon', sales: 19800, expenses: 8500, net: 11300 },
  { day: 'Tue', sales: 17600, expenses: 7100, net: 10500 },
  { day: 'Wed', sales: 22100, expenses: 9200, net: 12900 },
  { day: 'Thu', sales: 18400, expenses: 4650, net: 13750 },
  { day: 'Fri', sales: 24600, expenses: 10300, net: 14300 },
];

export const sampleCreditScore = 684;

export const demoDues = [
  { id: 'd1', name: 'Rahim Store', area: 'Mirpur 10, Dhaka', amount: 12500, since: '12 days', phone: '+880 1712-345678' },
  { id: 'd2', name: 'Nusrat Jahan', area: 'Dhanmondi, Dhaka', amount: 8400, since: '8 days', phone: '+880 1812-456789' },
  { id: 'd3', name: 'Karim Fashion House', area: 'New Market, Dhaka', amount: 11800, since: '21 days', phone: '+880 1912-567890' },
];

export const demoApplicants = [
  { id: 'a1', name: 'Maya Boutique', owner: 'Maya Akter', area: 'New Market, Dhaka', sector: 'Boutique & Apparel', amount: 150000, score: 684, risk: 'Moderate', sales: 18400, cashFlow: weeklyCashFlow },
  { id: 'a2', name: 'Rahim Grocery', owner: 'Abdul Rahim', area: 'Mirpur, Dhaka', sector: 'Grocery & Essentials', amount: 90000, score: 712, risk: 'Lower', sales: 22700, cashFlow: weeklyCashFlow.map((item) => ({ ...item, sales: Math.round(item.sales * 1.16), net: Math.round(item.net * 1.12) })) },
  { id: 'a3', name: 'Sultana Crafts', owner: 'Sultana Begum', area: 'Chattogram', sector: 'Handmade Goods', amount: 120000, score: 641, risk: 'Review', sales: 14600, cashFlow: weeklyCashFlow.map((item) => ({ ...item, sales: Math.round(item.sales * 0.83), net: Math.round(item.net * 0.78) })) },
];

export const recentTransactions: Transaction[] = [
  { id: '1', title: 'Sale · Panjabi', detail: 'Rahim Store · 10:42 AM', amount: 4200, kind: 'sale' },
  { id: '2', title: 'Fabric supply', detail: 'Islampur Textiles · 9:15 AM', amount: 6800, kind: 'expense' },
  { id: '3', title: 'Sale · Cotton saree', detail: 'Nusrat Jahan · Yesterday', amount: 5600, kind: 'sale' },
];

export const expenseCategories = [
  { name: 'Stock Purchase', amount: 9000, color: '#A77BEA' },
  { name: 'Rent', amount: 4000, color: '#D8B8F5' },
  { name: 'Transport', amount: 2000, color: '#B789F0' },
  { name: 'Utilities', amount: 1200, color: '#383044' },
  { name: 'Other', amount: 2000, color: '#C79AEF' },
];

export const initialExpenses: ExpenseRecord[] = [
  { id: 'e1', title: 'Stock Purchase', category: 'Inventory', amount: 1500, payment: 'Cash', date: '27 Nov 2026', dayLabel: 'Today', note: 'Weekly stock replenishment' },
  { id: 'e2', title: 'Transport', category: 'Delivery', amount: 350, payment: 'Cash', date: '27 Nov 2026', dayLabel: 'Today', note: '' },
  { id: 'e3', title: 'Packaging Materials', category: 'Supplies', amount: 600, payment: 'Cash', date: '27 Nov 2026', dayLabel: 'Today', note: '' },
  { id: 'e4', title: 'Shop Rent', category: 'Rent', amount: 4000, payment: 'Bank', date: '26 Nov 2026', dayLabel: 'Yesterday', note: '' },
  { id: 'e5', title: 'Electricity Bill', category: 'Utilities', amount: 850, payment: 'Bank', date: '26 Nov 2026', dayLabel: 'Yesterday', note: '' },
  { id: 'e6', title: 'Grocery Stock', category: 'Inventory', amount: 2200, payment: 'Cash', date: '26 Nov 2026', dayLabel: 'Yesterday', note: '' },
];

export const initialInventory: InventoryItem[] = [
  { id: 'i1', name: 'Embroidered Panjabi', category: 'Menswear', quantity: 28, unitPrice: 2450 },
  { id: 'i2', name: 'Cotton Saree', category: 'Sarees', quantity: 18, unitPrice: 3800 },
  { id: 'i3', name: 'Silk Dupatta', category: 'Accessories', quantity: 8, unitPrice: 850 },
  { id: 'i4', name: 'Linen Kurta', category: 'Menswear', quantity: 24, unitPrice: 1750 },
  { id: 'i5', name: 'Handmade Potli Bag', category: 'Accessories', quantity: 50, unitPrice: 1200 },
];

export const formatBDT = (amount: number) => `৳${amount.toLocaleString('en-BD')}`;
