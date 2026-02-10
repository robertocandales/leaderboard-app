import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { queryKeys, useHighlightedRankStore } from '@/shared';
import type { LeaderboardEntry } from '@/shared';
import { submitScore } from './submit-score.api';

const CURRENT_USER_ID = 'current_user';

function buildOptimisticLeaderboard(
  entries: LeaderboardEntry[],
  score: number,
  currentEntry?: LeaderboardEntry
): LeaderboardEntry[] {
  const withoutCurrent = entries.filter((e) => e.user_id !== CURRENT_USER_ID);
  const optimistic: LeaderboardEntry = {
    user_id: CURRENT_USER_ID,
    username: currentEntry?.username ?? 'You',
    score,
    rank: 0,
    timestamp: new Date().toISOString(),
    avatar_url: currentEntry?.avatar_url ?? '',
  };
  const merged = [...withoutCurrent, optimistic].sort((a, b) => b.score - a.score);
  return merged.slice(0, 50).map((e, i) => ({ ...e, rank: i + 1 }));
}

export function useSubmitScoreMutation() {
  const queryClient = useQueryClient();
  const setHighlightedRank = useHighlightedRankStore((s) => s.setHighlightedRank);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: submitScore,
    onMutate: async ({ score }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.leaderboard });
      const previous = queryClient.getQueryData<LeaderboardEntry[]>(queryKeys.leaderboard);
      const entries = previous ?? [];
      const currentEntry = entries.find((e) => e.user_id === CURRENT_USER_ID);
      const optimistic = buildOptimisticLeaderboard(entries, score, currentEntry);
      queryClient.setQueryData(queryKeys.leaderboard, optimistic);
      const newRank = optimistic.findIndex((e) => e.user_id === CURRENT_USER_ID) + 1;
      setHighlightedRank(newRank);
      return { previous };
    },
    onError: (err, _variables, context) => {
      if (context?.previous != null) {
        queryClient.setQueryData(queryKeys.leaderboard, context.previous);
      }
      setHighlightedRank(null);
      setSubmitError(err instanceof Error ? err.message : 'Network error. Please try again.');
    },
    onSuccess: (data) => {
      setHighlightedRank(data.new_rank);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leaderboard });
    },
  });

  const submit = useCallback(
    async (score: number): Promise<{ success: boolean; newRank?: number }> => {
      setSubmitError(null);
      try {
        const res = await mutation.mutateAsync({ score });
        return { success: res.success, newRank: res.new_rank };
      } catch {
        return { success: false };
      }
    },
    [mutation]
  );

  const clearError = useCallback(() => setSubmitError(null), []);

  return {
    submit,
    isSubmitting: mutation.isPending,
    submitError,
    clearError,
  };
}
