import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/shared/theme';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorView({ message, onRetry, retryLabel = 'Try again' }: ErrorViewProps) {
  const { colors, spacing, typography } = useTheme();
  return (
    <View style={[styles.container, { padding: spacing.xl }]}>
      <Text style={[typography.body, { color: colors.error, textAlign: 'center' }]}>{message}</Text>
      {onRetry && (
        <TouchableOpacity
          style={[
            styles.button,
            {
              marginTop: spacing.lg,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.lg,
              backgroundColor: colors.primary,
            },
          ]}
          onPress={onRetry}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
        >
          <Text style={[typography.body, styles.buttonText]}>{retryLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    borderRadius: 8,
  },
  buttonText: { fontWeight: '600', color: '#FFFFFF' },
});
