import type { PropsWithChildren } from 'react';
import type { PressableProps } from 'react-native';
import { MotionPressable as Pressable } from '@/src/components/motion/MotionPressable';

type ButtonProps = PropsWithChildren<PressableProps & { className?: string; variant?: 'primary' | 'secondary' }>;

export function Button({ children, className = '', variant = 'primary', accessibilityRole = 'button', ...props }: ButtonProps) {
  const surface = variant === 'primary' ? 'bg-primary' : 'bg-elevated';
  return <Pressable {...props} accessibilityRole={accessibilityRole} className={`min-h-[54px] flex-row items-center justify-center rounded-full px-5 ${surface} ${className}`}>{children}</Pressable>;
}
