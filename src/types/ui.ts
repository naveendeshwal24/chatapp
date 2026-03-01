export interface UIState {
  modals: Record<string, boolean>;
  loaders: Record<string, boolean>;
  toasts: string[];
}
