import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import sessionReducer from './slices/sessionSlice';
import documentReducer from './slices/documentSlice';
import viewerReducer from './slices/viewerSlice';
import chatReducer from './slices/chatSlice';
import uiReducer from './slices/uiSlice';
import loggerMiddleware from './middleware/logger';

const store = configureStore({
  reducer: {
    auth: authReducer,
    session: sessionReducer,
    document: documentReducer,
    viewer: viewerReducer,
    chat: chatReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

export type AppDispatch = typeof store.dispatch;
export default store;
