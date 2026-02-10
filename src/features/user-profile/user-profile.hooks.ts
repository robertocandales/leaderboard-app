import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/shared';
import { getUserProfile } from './user-profile.api';

export function useUserProfileQuery(userId: string | undefined) {
  const query = useQuery({
    queryKey: queryKeys.userProfile(userId ?? ''),
    queryFn: () => getUserProfile(userId!),
    enabled: !!userId,
  });

  return {
    profile: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error?.message ?? null,
    retry: query.refetch,
  };
}
