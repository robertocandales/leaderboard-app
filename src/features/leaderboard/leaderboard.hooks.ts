import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { queryKeys, useHighlightedRankStore } from '@/shared';
import { getLeaderboard } from './leaderboard.api';
import { useLeaderboardFilter } from './leaderboard-filter.hooks';

export function useLeaderboardQuery() {
  const queryClient = useQueryClient();
  const highlightedRank = useHighlightedRankStore((s) => s.highlightedRank);
  const setHighlightedRank = useHighlightedRankStore((s) => s.setHighlightedRank);

  const query = useQuery({
    queryKey: queryKeys.leaderboard,
    queryFn: getLeaderboard,
  });

  const { filteredData: entries, search, setSearch } = useLeaderboardFilter(query.data ?? []);

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: queryKeys.leaderboard });
  }, [queryClient]);

  const clearHighlight = useCallback(() => setHighlightedRank(null), [setHighlightedRank]);

  return {
    entries,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error?.message ?? null,
    isEmpty: query.isSuccess && (query.data?.length ?? 0) === 0,
    highlightedRank,
    refresh,
    clearHighlight,
    refetch: query.refetch,
    name: search,
    setName: setSearch,
  };
}
