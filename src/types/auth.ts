export interface Tokens {
  accessToken: string | null;
  refreshToken: string | null;
}

export interface AuthState extends Tokens {
  status: 'idle' | 'authenticated' | 'refreshing';
  isRefreshing: boolean;
  error: string | null;
}
