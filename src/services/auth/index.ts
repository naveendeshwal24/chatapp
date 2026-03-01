import { mockLogin, mockRefreshToken, mockLogout } from "@/services/api/mockBackend";
import { saveSession, clearSession } from "@/utils/session";
import store from "@/store";
import { setTokens, logout, startRefresh, finishRefresh } from "@/store/slices/authSlice";

export async function login(username: string, password: string) {
  const tokens = await mockLogin(username, password);
  store.dispatch(setTokens(tokens));
  saveSession(tokens);
  return tokens;
}

export async function refreshAuth() {
  const refreshToken = store.getState().auth.refreshToken;
  if (!refreshToken) throw new Error("No refresh token");
  store.dispatch(startRefresh());
  const tokens = await mockRefreshToken(refreshToken);
  store.dispatch(finishRefresh(tokens));
  saveSession(tokens);
  return tokens;
}

export function logoutUser() {
  store.dispatch(logout());
  clearSession();
  mockLogout();
}
