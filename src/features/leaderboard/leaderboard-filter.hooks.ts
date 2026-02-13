import { useMemo, useState } from 'react';
import type { LeaderboardEntry } from '@/shared';

export function useLeaderboardFilter(data: LeaderboardEntry[]): {
  filteredData: LeaderboardEntry[];
  search: string;
  setSearch: (value: string) => void;
} {
  const [search, setSearch] = useState('');

  const filteredData = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return data;
    return data.filter((entry) => entry.username.toLowerCase().includes(term));
  }, [data, search]);

  return { filteredData, search, setSearch };
}
