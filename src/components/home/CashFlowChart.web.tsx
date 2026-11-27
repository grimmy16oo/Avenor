import { useState } from 'react';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';
import { weeklyCashFlow } from '@/src/services/mockFinance';

export function CashFlowChart() {
  const [metric, setMetric] = useState<'sales' | 'net'>('sales');
  return <View>
    <View className="mb-3 flex-row gap-2">{(['sales', 'net'] as const).map((value) => <Pressable key={value} onPress={() => setMetric(value)} className={`rounded-full px-3 py-1.5 ${metric === value ? 'bg-primary/20' : 'bg-elevated'}`}><Text variant="medium" className={`text-[10px] ${metric === value ? 'text-lavender' : 'text-secondary'}`}>{value === 'sales' ? 'Sales' : 'Net flow'}</Text></Pressable>)}</View>
    <View style={{ width: '100%', height: 176 }}><ResponsiveContainer><LineChart data={weeklyCashFlow} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}><CartesianGrid stroke="#383044" strokeOpacity={0.55} vertical={false}/><XAxis dataKey="day" tick={{ fill: colors.secondary, fontSize: 10 }} axisLine={false} tickLine={false}/><YAxis tick={{ fill: colors.secondary, fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}/><Tooltip formatter={(value) => [`৳${Number(value).toLocaleString('en-BD')}`, metric === 'sales' ? 'Sales' : 'Net flow']} contentStyle={{ background: colors.elevated, border: 0, borderRadius: 12, color: colors.text }} labelStyle={{ color: colors.lavender }}/><Line type="monotone" dataKey={metric} stroke={metric === 'sales' ? colors.lavender : colors.primary} strokeWidth={3} dot={{ r: 3, fill: colors.primary, strokeWidth: 0 }} activeDot={{ r: 5 }}/></LineChart></ResponsiveContainer></View>
  </View>;
}
