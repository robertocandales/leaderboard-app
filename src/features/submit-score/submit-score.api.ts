import { apiClient } from '@/services';
import type { SubmitScorePayload, SubmitScoreResponse } from './submit-score.types';

export async function submitScore(payload: SubmitScorePayload): Promise<SubmitScoreResponse> {
  const { data } = await apiClient.post<SubmitScoreResponse>('/api/v1/scores', payload);
  return data;
}
