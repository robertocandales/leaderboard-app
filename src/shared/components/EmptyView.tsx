import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/shared/theme';

interface EmptyViewProps {
  title?: string;
  message?: string;
}

export function EmptyView({
  title = 'No scores yet',
  message = 'Be the first to submit a score!',
}: EmptyViewProps) {
  const { colors, spacing, typography } = useTheme();
  return (
    <View style={[styles.container, { padding: spacing.xl }]}>
      <Text style={[typography.heading, { color: colors.textPrimary, marginBottom: spacing.xs }]}>
        {title}
      </Text>
      <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
