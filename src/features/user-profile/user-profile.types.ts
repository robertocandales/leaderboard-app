export interface UserProfile {
  user_id: string;
  username: string;
  avatar_url: string;
  best_score: number;
  total_punches: number;
  member_since: string;
  score_history: { score: number; timestamp: string }[];
}
