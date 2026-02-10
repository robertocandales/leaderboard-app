import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/shared/theme';

const MIN_TOUCH_TARGET = 44;

export function HeaderSubmitButton() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  return (
    <Pressable
      onPress={() => router.push('/submit-score')}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.primary,
          paddingVertical: spacing.xs,
          paddingHorizontal: spacing.sm,
          marginRight: spacing.xxs,
        },
        pressed && { backgroundColor: colors.primaryPressed, opacity: 0.95 },
      ]}
      hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
      accessibilityRole="button"
      accessibilityLabel="Submit score"
      accessibilityHint="Opens the screen to submit your score"
    >
      <Text style={[styles.label, typography.label]}>Submit score</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    borderRadius: 20,
  },
  label: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
