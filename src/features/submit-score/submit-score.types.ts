export interface SubmitScorePayload {
  score: number;
}

export interface SubmitScoreResponse {
  success: boolean;
  new_rank: number;
  timestamp: string;
}
