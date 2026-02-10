import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { LeaderboardEntry } from '../leaderboard.types';
import { formatTimestamp } from '../leaderboard.utils';
import { useTheme } from '@/shared/theme';
import { Avatar } from '@/shared/components';

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  isHighlighted?: boolean;
  onPress: () => void;
}

const ROW_HEIGHT = 72;

export function LeaderboardRow({ entry, isHighlighted = false, onPress }: LeaderboardRowProps) {
  const { colors, spacing, typography } = useTheme();
  return (
    <Pressable
      style={({ pressed }) => [
        styles.row,
        {
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
          marginHorizontal: spacing.md,
          marginBottom: spacing.xs,
          borderRadius: 12,
          minHeight: ROW_HEIGHT,
        },
        isHighlighted && {
          backgroundColor: colors.highlight,
          borderLeftWidth: 3,
          borderLeftColor: colors.highlightBorder,
        },
        pressed && styles.rowPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${entry.username}, rank ${entry.rank}, score ${entry.score}. Open profile`}
    >
      <View style={[styles.rank, { marginRight: spacing.sm }]}>
        <Text style={[typography.heading, { color: colors.textSecondary }]}>{entry.rank}</Text>
      </View>
      <Avatar uri={entry.avatar_url} size={44} />
      <View style={[styles.info, { marginLeft: spacing.sm }]}>
        <Text
          style={[typography.body, { color: colors.textPrimary, fontWeight: '600' }]}
          numberOfLines={1}
        >
          {entry.username}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
          {formatTimestamp(entry.timestamp)}
        </Text>
      </View>
      <Text style={[typography.heading, { color: colors.primary }]}>{entry.score}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
  },
  rowPressed: { opacity: 0.85 },
  rank: { width: 28 },
  info: { flex: 1, minWidth: 0 },
});
