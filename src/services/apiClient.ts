import axios, { type AxiosError } from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4444';

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly body?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

apiClient.interceptors.response.use(
  (res) => res,
  (err: AxiosError<{ error?: string }>) => {
    const message =
      err.response?.data?.error ??
      (err.response?.status
        ? `Request failed: ${err.response.status}`
        : (err.message ?? 'Network error'));
    throw new ApiError(message, err.response?.status, err.response?.data);
  }
);
