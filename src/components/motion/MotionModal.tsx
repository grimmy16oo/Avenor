import { useEffect, useState, type PropsWithChildren } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '@/src/theme/motion';

type MotionModalProps = PropsWithChildren<{
  visible: boolean;
  onRequestClose: () => void;
  variant?: 'sheet' | 'dialog';
  containerClassName?: string;
}>;

/**
 * Spring-animated modal supporting bottom-sheet and centered dialog presentations.
 */
export function MotionModal({
  visible,
  onRequestClose,
  variant = 'sheet',
  containerClassName,
  children,
}: MotionModalProps) {
  const reduceMotion = useReducedMotion();
  const [rendered, setRendered] = useState(visible);
  const progress = useSharedValue(visible ? 1 : 0);

  if (visible && !rendered) {
    setRendered(true);
  }

  useEffect(() => {
    if (visible) {
      if (reduceMotion) {
        progress.value = 1;
      } else {
        progress.value = 0;
        progress.value = withSpring(1, motion.spring.sheet);
      }
      return;
    }

    if (!rendered) return;

    if (reduceMotion) {
      progress.value = 0;
      const timer = setTimeout(() => setRendered(false), 0);
      return () => clearTimeout(timer);
    }

    progress.value = withTiming(0, {
      duration: 210,
      easing: motion.easing,
      reduceMotion: ReduceMotion.System,
    });
    const timer = setTimeout(() => setRendered(false), 220);
    return () => clearTimeout(timer);
  }, [progress, reduceMotion, rendered, visible]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const contentStyle = useAnimatedStyle(() => {
    if (variant === 'dialog') {
      return {
        opacity: progress.value,
        transform: [{ scale: 0.94 + progress.value * 0.06 }, { translateY: (1 - progress.value) * 10 }],
      };
    }
    return {
      opacity: Math.min(1, progress.value * 1.15),
      transform: [{ translateY: (1 - progress.value) * 44 }],
    };
  });

  if (!rendered) return null;

  const defaultContainer =
    variant === 'dialog'
      ? 'flex-1 items-center justify-center px-6'
      : 'flex-1 justify-end';

  return (
    <Modal transparent visible={rendered} animationType="none" onRequestClose={onRequestClose}>
      <View className={containerClassName ?? defaultContainer}>
        <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
          <BlurView
            pointerEvents="none"
            tint="dark"
            intensity={18}
            blurMethod="dimezisBlurViewSdk31Plus"
            style={StyleSheet.absoluteFill}
          />
          <Pressable
            onPress={onRequestClose}
            accessibilityLabel="Close modal"
            style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(6, 4, 12, 0.62)' }]}
          />
        </Animated.View>
        <Animated.View style={contentStyle} pointerEvents="box-none">
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}
