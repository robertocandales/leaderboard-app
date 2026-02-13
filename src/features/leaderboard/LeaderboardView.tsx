import React, { useCallback } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { useLeaderboardQuery } from './leaderboard.hooks';
import { LeaderboardRow } from './components/LeaderboardRow';
import { EmptyView, ErrorView, Fab, LoadingView } from '@/shared/components';
import { useTheme } from '@/shared/theme';
import FilterEntries from './components/FilterEntries';

const LIST_BOTTOM_PADDING = 100;

export function LeaderboardView() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const {
    entries,
    isLoading,
    isError,
    error,
    isEmpty,
    highlightedRank,
    refresh,
    clearHighlight,
    name,
    setName,
  } = useLeaderboardQuery();

  const openProfile = useCallback(
    (userId: string) => {
      router.push(`/user-profile/${userId}`);
    },
    [router]
  );

  const goToSubmit = useCallback(() => router.push('/submit-score'), [router]);

  const renderItem = useCallback(
    ({ item }: { item: (typeof entries)[0] }) => (
      <LeaderboardRow
        entry={item}
        isHighlighted={highlightedRank !== null && item.rank === highlightedRank}
        onPress={() => openProfile(item.user_id)}
      />
    ),
    [highlightedRank, openProfile]
  );

  const keyExtractor = useCallback((item: (typeof entries)[0]) => item.user_id, []);

  useFocusEffect(useCallback(() => () => clearHighlight(), [clearHighlight]));

  const ListHeader = () => {
    return (
      <View>
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          Top 50 · Pull to refresh
        </Text>
      </View>
    );
  };

  //   const listHeader = useCallback(
  //     () => (
  //       <View
  //         style={[
  //           styles.listHeader,
  //           { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm },
  //         ]}
  //       >
  //         <Text style={[typography.caption, { color: colors.textMuted }]}>
  //           Top 50 · Pull to refresh
  //         </Text>
  //       </View>
  //     ),
  //     [colors.textMuted, spacing.lg, spacing.md, spacing.sm, typography.caption]
  //   );

  if (isLoading && entries.length === 0) {
    return <LoadingView message="Loading leaderboard…" />;
  }

  if (isError && entries.length === 0) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
        edges={['bottom']}
      >
        <ErrorView message={error ?? 'Something went wrong'} onRetry={refresh} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['bottom']}>
      {isEmpty ? (
        <View style={styles.emptyWrap}>
          <EmptyView />
          <Fab label="Submit score" onPress={goToSubmit} />
        </View>
      ) : (
        <>
          <FlatList
            data={entries}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            ListHeaderComponent={
              <>
                <ListHeader />
                <FilterEntries name={name} setName={setName} />
              </>
            }
            contentContainerStyle={[
              styles.listContent,
              { paddingBottom: LIST_BOTTOM_PADDING, paddingTop: spacing.xs },
            ]}
            refreshControl={
              <RefreshControl
                refreshing={isLoading && entries.length > 0}
                onRefresh={refresh}
                tintColor={colors.primary}
              />
            }
            showsVerticalScrollIndicator={false}
          />
          <Fab label="Submit score" onPress={goToSubmit} accessibilityLabel="Submit your score" />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  emptyWrap: { flex: 1 },
  listHeader: {},
  listContent: {},
});
