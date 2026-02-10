/** Shape of leaderboard list (API + cache); shared so submit-score can do optimistic updates. */
export interface LeaderboardEntry {
  user_id: string;
  username: string;
  score: number;
  rank: number;
  timestamp: string;
  avatar_url: string;
}
