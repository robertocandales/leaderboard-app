import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { queryKeys, useHighlightedRankStore } from '@/shared';
import { getLeaderboard } from './leaderboard.api';

export function useLeaderboardQuery() {
  const userRef = useRef<any[]>([]);
  const queryClient = useQueryClient();
  const highlightedRank = useHighlightedRankStore((s) => s.highlightedRank);
  const setHighlightedRank = useHighlightedRankStore((s) => s.setHighlightedRank);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');

  const query = useQuery({
    queryKey: queryKeys.leaderboard,
    queryFn: getLeaderboard,
  });

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: queryKeys.leaderboard });
  }, [queryClient]);

  const clearHighlight = useCallback(() => setHighlightedRank(null), [setHighlightedRank]);
  useEffect(() => {
    setUsers(query.data ?? []);
    userRef.current = query.data ?? [];
  }, [query.data]);

  useEffect(() => {
    const filterUsersByName = (name: any) => {
      const usersFiltered = userRef.current?.filter((user: any) => user.username.includes(name));
      console.log(usersFiltered, 'usersFiltered');
      setUsers(usersFiltered);
      console.log(usersFiltered, 'usersFiltered');
    };

    if (name.length > 0) {
      filterUsersByName(name);
    } else {
      setUsers(userRef.current);
    }
  }, [name]);
  console.log(users, 'users');
  console.log(userRef, 'userRef');
  return {
    entries: users,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error?.message ?? null,
    isEmpty: query.isSuccess && (query.data?.length ?? 0) === 0,
    highlightedRank,
    refresh,
    clearHighlight,
    refetch: query.refetch,
    name,
    setName,
  };
}
