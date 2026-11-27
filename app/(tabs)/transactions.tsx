import { useState } from 'react';
import { View } from 'react-native';
import SalesScreen from './sales';
import ExpensesScreen from './expenses';
import type { TransactionSection } from '@/src/components/transactions/TransactionSwitcher';

export default function TransactionsScreen() {
  const [section, setSection] = useState<TransactionSection>('sales');
  return <View className="flex-1 bg-background">
    <View className="flex-1" style={{ display: section === 'sales' ? 'flex' : 'none' }}>
      <SalesScreen onChangeSection={setSection}/>
    </View>
    <View className="flex-1" style={{ display: section === 'expenses' ? 'flex' : 'none' }}>
      <ExpensesScreen onChangeSection={setSection}/>
    </View>
  </View>;
}
