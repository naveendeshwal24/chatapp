"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useSelector, useDispatch } from "react-redux";
import VirtualizedChatList from "@/components/chat/VirtualizedChatList";
import ChatInput from "@/components/chat/ChatInput";
import DocumentUpload from "@/components/pdf/DocumentUpload";
import AuthStatus from "@/components/auth/AuthStatus";
import { setActiveDocument } from "@/store/slices/documentSlice";
import { clearMessages, addMessage, setStreaming } from "@/store/slices/chatSlice";
import type { RootState } from "@/types";
import Spinner from "@/components/ui/Spinner";
import { useInactivityLogout } from "@/hooks/useInactivityLogout";
import { mockDocumentOverview } from "@/services/api/mockBackend";

const VirtualizedPdfViewer = dynamic(
  () => import("@/components/pdf/VirtualizedPdfViewer"),
  { ssr: false, loading: () => <div className="flex items-center justify-center h-full"><Spinner size="lg" /></div> }
);

/* ── Blinking Eye Logo ────────────────────────────── */
const TrinetraLogo: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    {/* Logo mark */}
    <div
      className="logo-pulse"
      style={{
        width: 40, height: 40, borderRadius: '50%',
        background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <div className="eye-blink">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          {/* outer eye */}
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
            stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          {/* pupil */}
          <circle cx="12" cy="12" r="3.5" fill="white"/>
          {/* inner pupil */}
          <circle cx="12" cy="12" r="1.8" fill="#4f46e5"/>
          {/* highlight */}
          <circle cx="13.2" cy="10.8" r="0.7" fill="white" opacity="0.9"/>
        </svg>
      </div>
    </div>
    {/* Text */}
    <div>
      <div style={{
        fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.02em',
        background: 'linear-gradient(90deg, #fff 0%, #a5b4fc 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1.1,
      }}>
        Trinetra AI
      </div>
      <div style={{ fontSize: '0.65rem', color: '#a5b4fc', letterSpacing: '0.12em', fontWeight: 500 }}>
        DOCUMENT INTELLIGENCE
      </div>
    </div>
  </div>
);

/* ── Dashboard ─────────────────────────────────────── */
const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  useInactivityLogout();

  const files = useSelector((state: RootState) => state.document.files);
  const activeDocument = useSelector((state: RootState) => state.document.activeDocument);
  const metadata = useSelector(
    (state: RootState) => state.document.metadata[activeDocument || ""]
  );
  const messages = useSelector((state: RootState) => state.chat.messages);

  // Real page count from the loaded PDF (0 = not yet loaded)
  const [realPageCount, setRealPageCount] = React.useState(0);

  // Reset real page count whenever a different document is selected
  const prevDoc = useRef<string | null>(null);
  useEffect(() => {
    if (activeDocument !== prevDoc.current) {
      setRealPageCount(0);
      prevDoc.current = activeDocument ?? null;
    }
  }, [activeDocument]);

  // Track which documents have already had an overview generated
  const overviewSent = useRef<Set<string>>(new Set());

  // Auto-generate overview the first time a document is selected
  useEffect(() => {
    if (!activeDocument || !metadata) return;
    if (overviewSent.current.has(activeDocument)) return;
    if (messages.length > 0) return; // already has chat history for this doc

    overviewSent.current.add(activeDocument);
    dispatch(setStreaming(true));
    mockDocumentOverview(metadata.name || activeDocument)
      .then((response) => {
        dispatch(addMessage({ id: response.id, text: response.text, sender: 'ai', timestamp: response.timestamp }));
      })
      .finally(() => dispatch(setStreaming(false)));
  }, [activeDocument, metadata, dispatch, messages.length]);

  const handleSelectDocument = (id: string) => {
    dispatch(setActiveDocument(id));
    dispatch(clearMessages());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#f0f4ff', overflow: 'hidden' }}>

      {/* ── Header ── */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px', height: 60, flexShrink: 0,
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #1e40af 100%)',
        boxShadow: '0 2px 20px rgba(79,70,229,0.35)',
      }}>
        <TrinetraLogo />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: '0.7rem', color: '#a5b4fc', border: '1px solid rgba(165,180,252,0.3)',
            borderRadius: 20, padding: '2px 10px', letterSpacing: '0.06em',
          }}>
            BETA
          </span>
          <AuthStatus />
        </div>
      </header>

      {/* ── Upload bar ── */}
      <div style={{
        background: 'linear-gradient(90deg, #eef2ff 0%, #e0e7ff 100%)',
        borderBottom: '1px solid #c7d2fe',
        flexShrink: 0,
      }}>
        <DocumentUpload />
      </div>

      {/* ── Document Tabs ── */}
      {files.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 16px', background: '#fff',
          borderBottom: '1px solid #e0e7ff', overflowX: 'auto', flexShrink: 0,
        }}>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.08em', marginRight: 4 }}>
            DOCS
          </span>
          {files.map((f) => (
            <button
              key={f.id}
              onClick={() => handleSelectDocument(f.id)}
              style={{
                padding: '5px 14px',
                borderRadius: 20,
                fontSize: '0.78rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
                maxWidth: 200,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                background: activeDocument === f.id
                  ? 'linear-gradient(135deg, #4f46e5, #7c3aed)'
                  : '#f1f5f9',
                color: activeDocument === f.id ? '#fff' : '#475569',
                boxShadow: activeDocument === f.id ? '0 2px 10px rgba(79,70,229,0.3)' : 'none',
              }}
            >
              📄 {f.name}
            </button>
          ))}
        </div>
      )}

      {/* ── Main Content ── */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0, gap: 12, padding: 12 }}>

        {/* PDF Panel */}
        <div style={{
          flex: '0 0 62%',
          display: 'flex', flexDirection: 'column',
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(99,102,241,0.1)',
          border: '1px solid #e0e7ff',
          overflow: 'hidden',
        }}>
          {/* Panel header */}
          <div style={{
            padding: '10px 16px', borderBottom: '1px solid #e0e7ff',
            background: 'linear-gradient(90deg, #f5f3ff, #eff6ff)',
            display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#4f46e5', letterSpacing: '0.05em' }}>
              PDF VIEWER
            </span>
            {metadata && (
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', marginLeft: 'auto' }}>
                {realPageCount > 0
                  ? `${realPageCount} page${realPageCount !== 1 ? 's' : ''}`
                  : metadata ? 'Loading…' : ''}
              </span>
            )}
          </div>

          {/* PDF content — scrollable */}
          <div style={{ flex: 1, overflow: 'auto', background: '#f8fafc' }}>
            {activeDocument && metadata && metadata.url ? (
              <VirtualizedPdfViewer
                fileUrl={metadata.url}
                onNumPagesLoad={setRealPageCount}
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                <div style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e0e7ff, #dbeafe)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
                }}>
                  <svg width="36" height="36" fill="none" stroke="#6366f1" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="12" y1="18" x2="12" y2="12"/>
                    <line x1="9" y1="15" x2="15" y2="15"/>
                  </svg>
                </div>
                <p style={{ fontWeight: 600, color: '#475569', marginBottom: 4 }}>No document selected</p>
                <p style={{ fontSize: '0.8rem' }}>Upload a PDF above to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Panel */}
        <div style={{
          flex: '0 0 calc(38% - 12px)',
          display: 'flex', flexDirection: 'column',
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(99,102,241,0.1)',
          border: '1px solid #e0e7ff',
          overflow: 'hidden',
        }}>
          {/* Chat header */}
          <div style={{
            padding: '10px 16px', borderBottom: '1px solid #e0e7ff',
            background: 'linear-gradient(90deg, #f5f3ff, #eff6ff)',
            display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'linear-gradient(135deg, #06b6d4, #4f46e5)',
              boxShadow: '0 0 6px rgba(6,182,212,0.6)',
            }} />
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#4f46e5', letterSpacing: '0.05em' }}>
              AI CHAT
            </span>
            <span style={{ fontSize: '0.68rem', color: '#94a3b8', marginLeft: 'auto' }}>
              Ask anything about your PDF
            </span>
          </div>

          {/* Message list */}
          <div style={{ flex: 1, overflow: 'hidden', background: 'linear-gradient(180deg, #fafbff 0%, #f5f7ff 100%)' }}>
            <VirtualizedChatList />
          </div>

          {/* Input */}
          <ChatInput />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
