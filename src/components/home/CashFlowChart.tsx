import { useEffect, useState } from 'react';
import {View} from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { createAnimatedComponent, ReduceMotion, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Text } from '@/src/components/ui/Text';
import { colors } from '@/src/theme/tokens';
import { weeklyCashFlow } from '@/src/services/mockFinance';

const AnimatedPath = createAnimatedComponent(Path);

export function CashFlowChart() {
  const [metric, setMetric] = useState<'sales' | 'net'>('sales');
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => { progress.value = reduceMotion ? 1 : withTiming(1, { duration: 1100, reduceMotion: ReduceMotion.System }); }, [progress, reduceMotion]);
  const lineProps = useAnimatedProps(() => ({ strokeDashoffset: 500 * (1 - progress.value) }));
  const max = Math.max(...weeklyCashFlow.map((point) => point[metric]));
  const points = weeklyCashFlow.map((point, index) => ({ x: 8 + index * 49, y: 136 - point[metric] / max * 100 }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${point.x} ${point.y}`).join(' ');
  return <View><View className="mb-3 flex-row gap-2">{(['sales', 'net'] as const).map((value) => <Pressable key={value} onPress={() => setMetric(value)} className={`rounded-full px-3 py-1.5 ${metric === value ? 'bg-primary/20' : 'bg-elevated'}`}><Text variant="medium" className={`text-[10px] ${metric === value ? 'text-lavender' : 'text-secondary'}`}>{value === 'sales' ? 'Sales' : 'Net flow'}</Text></Pressable>)}</View><Svg width="100%" height={160} viewBox="0 0 310 160" preserveAspectRatio="none">{[36, 83, 130].map((y) => <Line key={y} x1="2" y1={y} x2="308" y2={y} stroke="#383044" strokeOpacity="0.55"/>)}<AnimatedPath animatedProps={lineProps} d={path} fill="none" stroke={colors.lavender} strokeWidth="3" strokeDasharray="500"/>{points.map((point, index) => <Circle key={weeklyCashFlow[index].day} cx={point.x} cy={point.y} r="4" fill={colors.primary}/> )}</Svg><View className="mt-1 flex-row justify-between">{weeklyCashFlow.map(({ day }) => <Text key={day} variant="muted" className="text-[9px]">{day}</Text>)}</View></View>;
}
