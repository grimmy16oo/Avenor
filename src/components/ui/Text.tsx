import type { PropsWithChildren } from 'react';
import { Text as NativeText, type TextProps } from 'react-native';
import { useLanguage } from '@/src/context/LanguageContext';

type Props = PropsWithChildren<TextProps & { variant?: 'body' | 'medium' | 'semibold' | 'heading' | 'display' | 'muted' }>;
const variants = {
  body: 'font-body text-[14px] leading-5',
  medium: 'font-medium text-[14px] leading-5',
  semibold: 'font-semibold text-[14px] leading-5',
  heading: 'font-heading leading-6',
  display: 'font-display tracking-tight',
  muted: 'font-body text-[13px] leading-[19px] text-secondary',
} as const;

export function Text({ children, variant = 'body', className = '', ...props }: Props) {
  const { t } = useLanguage();
  const localizedChildren = typeof children === 'string' ? t(children) : children;
  return <NativeText {...props} className={`${variants[variant]} text-white ${className}`}>{localizedChildren}</NativeText>;
}
