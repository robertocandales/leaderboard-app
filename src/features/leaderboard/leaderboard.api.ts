import { apiClient } from '@/services';
import type { LeaderboardEntry } from '@/shared';
export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const { data } = await apiClient.get<LeaderboardEntry[]>('/api/v1/leaderboard');
  return data;
}
