"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { clearSession } from "@/utils/session";
import type { RootState } from "@/types";

const AuthStatus: React.FC = () => {
  const dispatch = useDispatch();
  const status = useSelector((state: RootState) => state.auth.status);

  const handleLogout = () => {
    dispatch(logout());
    clearSession();
    window.location.href = "/login";
  };

  if (status !== "authenticated") return null;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{
          display: 'inline-block', width: 7, height: 7, borderRadius: '50%',
          background: '#4ade80', boxShadow: '0 0 6px rgba(74,222,128,0.7)',
        }} />
        <span style={{ fontSize: '0.78rem', color: '#a5b4fc', fontWeight: 600, letterSpacing: '0.04em' }}>
          admin
        </span>
      </div>
      <button
        onClick={handleLogout}
        style={{
          fontSize: '0.75rem', fontWeight: 600,
          padding: '4px 12px', borderRadius: 20,
          border: '1px solid rgba(248,113,113,0.4)',
          color: '#fca5a5', background: 'rgba(239,68,68,0.1)',
          cursor: 'pointer', letterSpacing: '0.04em',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => {
          (e.target as HTMLButtonElement).style.background = 'rgba(239,68,68,0.25)';
        }}
        onMouseLeave={e => {
          (e.target as HTMLButtonElement).style.background = 'rgba(239,68,68,0.1)';
        }}
      >
        Sign Out
      </button>
    </div>
  );
};

export default AuthStatus;
