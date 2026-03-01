import type { RootState } from "@/types";

// Auth selectors
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.status === "authenticated";
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectIsRefreshing = (state: RootState) => state.auth.isRefreshing;

// Document selectors
export const selectFiles = (state: RootState) => state.document.files;
export const selectActiveDocumentId = (state: RootState) =>
  state.document.activeDocument;
export const selectActiveMetadata = (state: RootState) => {
  const id = state.document.activeDocument;
  return id ? state.document.metadata[id] ?? null : null;
};

// Viewer selectors
export const selectCurrentPage = (state: RootState) => state.viewer.page;
export const selectZoom = (state: RootState) => state.viewer.zoom;

// Chat selectors
export const selectMessages = (state: RootState) => state.chat.messages;
export const selectStreaming = (state: RootState) => state.chat.streaming;
export const selectChatError = (state: RootState) => state.chat.error;

// Session selectors
export const selectRehydrated = (state: RootState) => state.session.rehydrated;

// UI selectors
export const selectToasts = (state: RootState) => state.ui.toasts;
