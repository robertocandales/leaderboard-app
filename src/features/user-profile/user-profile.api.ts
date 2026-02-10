import { apiClient } from '@/services';
import type { UserProfile } from './user-profile.types';

export async function getUserProfile(userId: string): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>(`/api/v1/users/${encodeURIComponent(userId)}`);
  return data;
}
