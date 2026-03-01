import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ChatState, ChatMessage } from '@/types';

const initialState: ChatState = {
  messages: [],
  streaming: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
    },
    setStreaming(state, action: PayloadAction<boolean>) {
      state.streaming = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    clearMessages(state) {
      state.messages = [];
    },
  },
});

export const { addMessage, setStreaming, setError, clearMessages } = chatSlice.actions;
export default chatSlice.reducer;
