import React from 'react';
import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '@/shared/theme';

const MIN = 0;
const MAX = 999;

interface ScoreInputProps {
  value: string;
  onChangeText: (text: string) => void;
  error?: string | null;
  placeholder?: string;
  editable?: boolean;
  accessibilityLabel?: string;
}

function normalizeInput(text: string): string {
  const digits = text.replace(/\D/g, '');
  if (digits === '') return '';
  const num = parseInt(digits, 10);
  if (Number.isNaN(num)) return '';
  if (num > MAX) return String(MAX);
  return String(num);
}

export function ScoreInput({
  value,
  onChangeText,
  error,
  placeholder = '0',
  editable = true,
  accessibilityLabel = 'Score',
}: ScoreInputProps) {
  const { colors, spacing, typography } = useTheme();
  const handleChange = (text: string) => onChangeText(normalizeInput(text));
  const numericValue = value === '' ? null : parseInt(value, 10);
  const showError =
    error != null || (numericValue !== null && (numericValue < MIN || numericValue > MAX));
  const keyboardType: KeyboardTypeOptions = 'number-pad';

  return (
    <View style={[styles.wrapper, { marginBottom: spacing.md }]}>
      <TextInput
        style={[
          styles.input,
          typography.title,
          {
            borderColor: colors.border,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.lg,
            color: colors.textPrimary,
          },
          showError && { borderColor: colors.error },
          !editable && { backgroundColor: colors.divider },
        ]}
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={keyboardType}
        maxLength={3}
        editable={editable}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={`Enter a score between ${MIN} and ${MAX}`}
      />
      {showError && (
        <Text
          style={[
            typography.caption,
            { color: colors.error, marginTop: spacing.xs, textAlign: 'center' },
          ]}
        >
          {error ?? `Score must be between ${MIN} and ${MAX}`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  input: {
    borderWidth: 2,
    borderRadius: 12,
    textAlign: 'center',
    minHeight: 56,
  },
});
