export const queryKeys = {
  leaderboard: ['leaderboard'] as const,
  userProfile: (userId: string) => ['user-profile', userId] as const,
};
