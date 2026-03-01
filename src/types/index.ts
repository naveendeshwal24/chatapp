export * from './auth';
export * from './session';
export * from './document';
export * from './chat';
export * from './viewer';
export * from './ui';

export interface RootState {
  auth: import('./auth').AuthState;
  session: import('./session').SessionState;
  document: import('./document').DocumentState;
  viewer: import('./viewer').ViewerState;
  chat: import('./chat').ChatState;
  ui: import('./ui').UIState;
}
