import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '@/shared/theme';

export default function FilterEntries({
  name,
  setName,
}: {
  name: string;
  setName: (name: string) => void;
}) {
  const { colors, spacing, typography } = useTheme();
  return (
    <View style={[styles.wrapper, { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm }]}>
      <View
        style={[
          styles.inputWrap,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
          },
        ]}
      >
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Search by name"
          placeholderTextColor={colors.textMuted}
          style={[typography.body, { color: colors.textPrimary, flex: 1, paddingVertical: 0 }]}
          accessibilityLabel="Search leaderboard by username"
          accessibilityRole="search"
        />
        {name.length > 0 && (
          <Pressable
            onPress={() => setName('')}
            hitSlop={8}
            style={({ pressed }) => [styles.clear, pressed && styles.clearPressed]}
            accessibilityLabel="Clear search"
            accessibilityRole="button"
          >
            <Text style={[typography.body, { color: colors.textMuted, fontSize: 18 }]}>×</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 44,
  },
  clear: {
    paddingLeft: 8,
    justifyContent: 'center',
  },
  clearPressed: { opacity: 0.7 },
});
