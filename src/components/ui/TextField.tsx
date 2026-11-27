import { forwardRef, useState, type ElementRef } from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { typography } from '@/src/theme/tokens';
import { useLanguage } from '@/src/context/LanguageContext';

export const TextField = forwardRef<ElementRef<typeof TextInput>, TextInputProps & { className?: string }>(function TextField({ className = '', onFocus, onBlur, style, ...props }, ref) {
  const [focused, setFocused] = useState(false);
  const { t } = useLanguage();
  return <TextInput ref={ref} {...props} placeholder={props.placeholder ? t(props.placeholder) : undefined} onFocus={(event) => { setFocused(true); onFocus?.(event); }} onBlur={(event) => { setFocused(false); onBlur?.(event); }} className={`h-[52px] rounded-2xl px-4 text-[14px] text-white ${focused ? 'bg-elevated' : 'bg-background'} ${className}`} style={[{ fontFamily: typography.body }, style]}/>;
});
