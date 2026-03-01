import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SessionState } from '@/types/session';

const initialState: SessionState = {
  rehydrated: false,
  flags: {},
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setRehydrated(state, action: PayloadAction<boolean>) {
      state.rehydrated = action.payload;
    },
    setFlag(state, action: PayloadAction<{ key: string; value: boolean }>) {
      state.flags[action.payload.key] = action.payload.value;
    },
    clearFlags(state) {
      state.flags = {};
    },
  },
});

export const { setRehydrated, setFlag, clearFlags } = sessionSlice.actions;
export default sessionSlice.reducer;
