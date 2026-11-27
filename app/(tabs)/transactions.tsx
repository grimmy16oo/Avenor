import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import SalesScreen from './sales';
import ExpensesScreen from './expenses';
import type { TransactionSection } from '@/src/components/transactions/TransactionSwitcher';
import { motion } from '@/src/theme/motion';

export default function TransactionsScreen() {
  const [section, setSection] = useState<TransactionSection>('sales');
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    const target = section === 'sales' ? 0 : 1;
    if (reduceMotion) {
      progress.value = target;
      return;
    }
    progress.value = withSpring(target, motion.spring.gentle);
  }, [progress, reduceMotion, section]);

  const salesStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [{ translateX: -progress.value * 18 }],
  }));

  const expensesStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateX: (1 - progress.value) * 18 }],
  }));

  return (
    <View className="flex-1 bg-background">
      <Animated.View
        pointerEvents={section === 'sales' ? 'auto' : 'none'}
        style={[StyleSheet.absoluteFill, salesStyle]}
      >
        <SalesScreen onChangeSection={setSection} />
      </Animated.View>
      <Animated.View
        pointerEvents={section === 'expenses' ? 'auto' : 'none'}
        style={[StyleSheet.absoluteFill, expensesStyle]}
      >
        <ExpensesScreen onChangeSection={setSection} />
      </Animated.View>
    </View>
  );
}
