import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserProfileQuery } from './user-profile.hooks';
import { formatDate } from './user-profile.utils';
import { Avatar, ErrorView, LoadingView } from '@/shared/components';
import { useTheme } from '@/shared/theme';

interface UserProfileViewProps {
  userId: string;
}

export function UserProfileView({ userId }: UserProfileViewProps) {
  const { colors, spacing, typography } = useTheme();
  const { profile, isLoading, isError, error, retry } = useUserProfileQuery(userId);

  const memberSince = useMemo(() => {
    if (!profile?.member_since) return '—';
    return formatDate(profile.member_since);
  }, [profile?.member_since]);

  const history = useMemo(
    () => profile?.score_history?.slice(0, 10) ?? [],
    [profile?.score_history]
  );

  const safeStyle = { flex: 1, backgroundColor: colors.background };

  if (!userId) {
    return (
      <SafeAreaView style={safeStyle} edges={['bottom']}>
        <ErrorView message="No user selected" />
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return <LoadingView message="Loading profile…" />;
  }

  if (isError) {
    return (
      <SafeAreaView style={safeStyle} edges={['bottom']}>
        <ErrorView message={error ?? 'Failed to load profile'} onRetry={retry} />
      </SafeAreaView>
    );
  }

  if (!profile) {
    return (
      <SafeAreaView style={safeStyle} edges={['bottom']}>
        <ErrorView message="Profile not found" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={safeStyle} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing.xxl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.headerCard,
            {
              paddingVertical: spacing.xl,
              paddingHorizontal: spacing.lg,
              backgroundColor: colors.surface,
              marginBottom: spacing.lg,
              borderRadius: 16,
            },
          ]}
        >
          <Avatar uri={profile.avatar_url} size={88} />
          <Text style={[typography.title, { color: colors.textPrimary, marginTop: spacing.md }]}>
            {profile.username}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted, marginTop: spacing.xxs }]}>
            Member since {memberSince}
          </Text>
        </View>

        <View style={[styles.stats, { gap: spacing.md, marginBottom: spacing.xl }]}>
          <View
            style={[
              styles.stat,
              {
                padding: spacing.lg,
                backgroundColor: colors.surface,
                borderRadius: 12,
                flex: 1,
              },
            ]}
          >
            <Text style={[typography.title, { color: colors.primary }]}>{profile.best_score}</Text>
            <Text style={[typography.caption, { color: colors.textMuted, marginTop: spacing.xxs }]}>
              Best score
            </Text>
          </View>
          <View
            style={[
              styles.stat,
              {
                padding: spacing.lg,
                backgroundColor: colors.surface,
                borderRadius: 12,
                flex: 1,
              },
            ]}
          >
            <Text style={[typography.title, { color: colors.primary }]}>
              {profile.total_punches}
            </Text>
            <Text style={[typography.caption, { color: colors.textMuted, marginTop: spacing.xxs }]}>
              Total punches
            </Text>
          </View>
        </View>

        <Text style={[typography.heading, { color: colors.textPrimary, marginBottom: spacing.sm }]}>
          Recent scores
        </Text>
        <Text style={[typography.caption, { color: colors.textMuted, marginBottom: spacing.md }]}>
          Last 10 submissions
        </Text>
        {history.length === 0 ? (
          <View
            style={[
              styles.emptyScores,
              {
                paddingVertical: spacing.xl,
                backgroundColor: colors.surface,
                borderRadius: 12,
              },
            ]}
          >
            <Text style={[typography.body, { color: colors.textSecondary }]}>No scores yet</Text>
          </View>
        ) : (
          history.map((item, index) => (
            <View
              key={`${item.timestamp}-${index}`}
              style={[
                styles.historyRow,
                {
                  paddingVertical: spacing.sm,
                  paddingHorizontal: spacing.md,
                  backgroundColor: colors.surface,
                  marginBottom: spacing.xs,
                  borderRadius: 12,
                },
              ]}
            >
              <Text style={[typography.body, { fontWeight: '600', color: colors.textPrimary }]}>
                {item.score}
              </Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {formatDate(item.timestamp)}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: {},
  headerCard: {
    alignItems: 'center',
  },
  stats: {
    flexDirection: 'row',
  },
  stat: {
    alignItems: 'center',
  },
  emptyScores: {
    alignItems: 'center',
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
