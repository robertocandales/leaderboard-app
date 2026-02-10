import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/shared/theme';

interface ToastProps {
  message: string;
  variant?: 'error' | 'success';
  visible: boolean;
  onDismiss?: () => void;
  autoHideMs?: number;
}

export function Toast({
  message,
  variant = 'error',
  visible,
  onDismiss,
  autoHideMs = 4000,
}: ToastProps) {
  const { colors, spacing, typography } = useTheme();
  useEffect(() => {
    if (!visible || !onDismiss || autoHideMs <= 0) return;
    const id = setTimeout(onDismiss, autoHideMs);
    return () => clearTimeout(id);
  }, [visible, onDismiss, autoHideMs]);

  if (!visible) return null;
  const bg = variant === 'error' ? colors.error : colors.success;
  return (
    <View
      style={[
        styles.container,
        {
          left: spacing.md,
          right: spacing.md,
          bottom: spacing.xl,
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.lg,
          backgroundColor: bg,
        },
      ]}
    >
      <Text style={[typography.body, styles.text]} numberOfLines={2}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 1000,
  },
  text: { color: '#FFFFFF', textAlign: 'center' },
});
