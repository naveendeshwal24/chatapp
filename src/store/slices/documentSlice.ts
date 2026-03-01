import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { DocumentState, DocumentFile, DocumentMetadata } from '@/types';

const initialState: DocumentState = {
  files: [],
  metadata: {},
  activeDocument: null,
};

const documentSlice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    addFile(state, action: PayloadAction<DocumentFile>) {
      state.files.push(action.payload);
    },
    removeFile(state, action: PayloadAction<string>) {
      state.files = state.files.filter((f: DocumentFile) => f.id !== action.payload);
      delete state.metadata[action.payload];
      if (state.activeDocument === action.payload) state.activeDocument = null;
    },
    setMetadata(state, action: PayloadAction<{ id: string; metadata: DocumentMetadata }>) {
      state.metadata[action.payload.id] = action.payload.metadata;
    },
    setActiveDocument(state, action: PayloadAction<string | null>) {
      state.activeDocument = action.payload;
    },
    clearFiles(state) {
      state.files = [];
      state.metadata = {};
      state.activeDocument = null;
    },
  },
});

export const { addFile, removeFile, setMetadata, setActiveDocument, clearFiles } = documentSlice.actions;
export default documentSlice.reducer;
