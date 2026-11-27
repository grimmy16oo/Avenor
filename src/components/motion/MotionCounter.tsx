import { useEffect } from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { createAnimatedComponent, ReduceMotion, useAnimatedProps, useAnimatedReaction, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';
import { useMotionRevealProgress } from './MotionScrollContext';

type CounterVariant = 'body' | 'medium' | 'semibold' | 'heading' | 'display' | 'muted';
type AnimatedCounterProps = Omit<TextInputProps, 'value' | 'defaultValue'> & { value: number; prefix?: string; suffix?: string; duration?: number; variant?: CounterVariant };
type AnimatedTextProps = Omit<TextInputProps, 'value' | 'defaultValue'> & { text?: string; defaultValue?: string };
const AnimatedTextInput = createAnimatedComponent(TextInput);

export function MotionCounter({ value, prefix = '', suffix = '', duration = motion.duration.count, variant = 'body', className = '', ...props }: AnimatedCounterProps) {
  const reduceMotion = useReducedMotion();
  const revealProgress = useMotionRevealProgress();
  const animatedValue = useSharedValue(reduceMotion ? value : 0);
  useEffect(() => {
    if (reduceMotion) animatedValue.value = value;
    else if (!revealProgress || revealProgress.value >= 0.98) animatedValue.value = withTiming(value, { duration, easing: motion.easing, reduceMotion: ReduceMotion.System });
    else animatedValue.value = 0;
  }, [animatedValue, duration, reduceMotion, revealProgress, value]);
  useAnimatedReaction(() => revealProgress ? revealProgress.value >= 0.98 : true, (visible, previous) => {
    // Reanimated reactions run as UI-thread worklets, where shared-value writes are expected.
    // eslint-disable-next-line react-hooks/immutability
    if (visible && !previous && !reduceMotion) animatedValue.value = withTiming(value, { duration, easing: motion.easing, reduceMotion: ReduceMotion.System });
  }, [duration, reduceMotion, revealProgress, value]);
  const animatedProps = useAnimatedProps<AnimatedTextProps>(() => {
    const display = `${prefix}${Math.round(animatedValue.value).toLocaleString('en-BD')}${suffix}`;
    return { text: display, defaultValue: display };
  });
  const fontClass = variant === 'display' ? 'font-display' : variant === 'heading' ? 'font-heading' : variant === 'semibold' ? 'font-semibold' : variant === 'medium' ? 'font-medium' : variant === 'muted' ? 'font-body text-secondary' : 'font-body';
  return <AnimatedTextInput {...props} animatedProps={animatedProps} editable={false} underlineColorAndroid="transparent" accessibilityLabel={`${prefix}${value.toLocaleString('en-BD')}${suffix}`} className={`${fontClass} text-white ${className}`} style={[{ padding: 0, includeFontPadding: false }, props.style]}/>;
}
