"use client";
import React, { useState, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { setTokens, setError } from '@/store/slices/authSlice';
import { mockLogin } from '@/services/api/mockBackend';
import { saveSession } from '@/utils/session';
import type { RootState } from '@/types';

const LoginForm: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionExpired = searchParams.get('reason') === 'inactive';
  const authError = useSelector((state: RootState) => state.auth.error);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLocalError(null);
    try {
      const tokens = await mockLogin(username, password);
      dispatch(setTokens(tokens));
      saveSession(tokens);
      document.cookie = `accessToken=${tokens.accessToken}; path=/`;
      router.push('/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed';
      dispatch(setError(message));
      setLocalError(message);
    } finally {
      setLoading(false);
    }
  };

  const errorMsg = localError || authError;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #1a1a5e 100%)',
    }}>
      {/* Background decoration */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 200 + i * 80, height: 200 + i * 80,
            borderRadius: '50%',
            border: '1px solid rgba(99,102,241,0.2)',
            top: `${20 + i * 10}%`, left: `${10 + i * 15}%`,
            opacity: 0.4,
          }} />
        ))}
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.97)',
        borderRadius: 24,
        padding: '40px 36px',
        width: '100%', maxWidth: 380,
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 68, height: 68, borderRadius: '50%', margin: '0 auto 14px',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #4f46e5 60%, #06b6d4 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 30px rgba(79,70,229,0.4)',
          }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="3.5" fill="white"/>
              <circle cx="12" cy="12" r="1.8" fill="#4f46e5"/>
              <circle cx="13.2" cy="10.8" r="0.7" fill="white" opacity="0.9"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1e1b4b', letterSpacing: '-0.03em', marginBottom: 4 }}>
            Trinetra AI
          </h1>
          <p style={{ fontSize: '0.82rem', color: '#64748b', letterSpacing: '0.05em', fontWeight: 500 }}>
            DOCUMENT INTELLIGENCE SYSTEM
          </p>
        </div>

        {/* Session expired */}
        {sessionExpired && (
          <div style={{
            background: '#fefce8', border: '1px solid #fde68a',
            borderRadius: 10, padding: '10px 14px', marginBottom: 16,
            fontSize: '0.82rem', color: '#92400e', display: 'flex', gap: 8, alignItems: 'flex-start',
          }}>
            <span>⏰</span>
            <span>Session expired after 5 minutes of inactivity. Please sign in again.</span>
          </div>
        )}

        {/* Error */}
        {errorMsg && (
          <div style={{
            background: '#fef2f2', border: '1px solid #fecaca',
            borderRadius: 10, padding: '10px 14px', marginBottom: 16,
            fontSize: '0.82rem', color: '#dc2626', display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span>✕</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
              USERNAME
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #e2e8f0', borderRadius: 10,
                fontSize: '0.9rem', outline: 'none',
                transition: 'border-color 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={e => (e.target.style.borderColor = '#6366f1')}
              onBlur={e => (e.target.style.borderColor = '#e2e8f0')}
            />
          </div>

          <div style={{ marginBottom: 22 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #e2e8f0', borderRadius: 10,
                fontSize: '0.9rem', outline: 'none',
                transition: 'border-color 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={e => (e.target.style.borderColor = '#6366f1')}
              onBlur={e => (e.target.style.borderColor = '#e2e8f0')}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '12px',
              border: 'none', borderRadius: 12, cursor: loading ? 'not-allowed' : 'pointer',
              background: loading
                ? '#e0e7ff'
                : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              color: loading ? '#6366f1' : '#fff',
              fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.02em',
              boxShadow: loading ? 'none' : '0 4px 15px rgba(79,70,229,0.4)',
              transition: 'all 0.2s',
            }}
          >
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>

        {/* Demo creds */}
        <div style={{
          marginTop: 20, padding: '10px 14px',
          background: '#f8fafc', border: '1px dashed #cbd5e1',
          borderRadius: 10, textAlign: 'center',
        }}>
          <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: 4, letterSpacing: '0.06em' }}>DEMO CREDENTIALS</div>
          <div style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 600 }}>
            admin &nbsp;/&nbsp; 12345
          </div>
        </div>
      </div>
    </div>
  );
};

const LoginPage: React.FC = () => (
  <Suspense fallback={null}>
    <LoginForm />
  </Suspense>
);

export default LoginPage;
