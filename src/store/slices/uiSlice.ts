import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { UIState } from '@/types/ui';

const initialState: UIState = {
  modals: {},
  loaders: {},
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showModal(state, action: PayloadAction<{ id: string; visible: boolean }>) {
      state.modals[action.payload.id] = action.payload.visible;
    },
    setLoader(state, action: PayloadAction<{ id: string; loading: boolean }>) {
      state.loaders[action.payload.id] = action.payload.loading;
    },
    addToast(state, action: PayloadAction<string>) {
      state.toasts.push(action.payload);
    },
    clearToasts(state) {
      state.toasts = [];
    },
  },
});

export const { showModal, setLoader, addToast, clearToasts } = uiSlice.actions;
export default uiSlice.reducer;
