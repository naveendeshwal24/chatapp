import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ViewerState } from '@/types/viewer';

const initialState: ViewerState = {
  page: 1,
  zoom: 1,
  viewport: { width: 0, height: 0 },
};

const viewerSlice = createSlice({
  name: 'viewer',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setZoom(state, action: PayloadAction<number>) {
      state.zoom = action.payload;
    },
    setViewport(state, action: PayloadAction<{ width: number; height: number }>) {
      state.viewport = action.payload;
    },
  },
});

export const { setPage, setZoom, setViewport } = viewerSlice.actions;
export default viewerSlice.reducer;
