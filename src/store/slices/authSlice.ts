import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, Tokens } from '@/types';

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  status: 'idle',
  isRefreshing: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Tokens>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.status = 'authenticated';
    },
    startRefresh(state) {
      state.isRefreshing = true;
    },
    finishRefresh(state, action: PayloadAction<Tokens>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isRefreshing = false;
    },
    logout(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.status = 'idle';
      state.isRefreshing = false;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setTokens, startRefresh, finishRefresh, logout, setError } = authSlice.actions;
export default authSlice.reducer;
