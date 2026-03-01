"use client";

import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage, setStreaming } from "@/store/slices/chatSlice";
import { mockSendMessage, mockAnalyzePastedContent } from "@/services/api/mockBackend";
import type { RootState } from "@/types";

const ChatInput: React.FC = () => {
  const dispatch = useDispatch();
  const streaming = useSelector((state: RootState) => state.chat.streaming);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  // Track whether the current input was pasted (not typed)
  const wasPasted = useRef(false);

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    const isPaste = wasPasted.current;
    wasPasted.current = false; // reset flag

    dispatch(
      addMessage({
        id: `u-${Date.now()}`,
        text: trimmed,
        sender: "user",
        timestamp: Date.now(),
      })
    );
    setText("");
    dispatch(setStreaming(true));

    try {
      // If the text was pasted AND is longer than 40 chars → treat as document content
      const response =
        isPaste && trimmed.length > 40
          ? await mockAnalyzePastedContent(trimmed)
          : await mockSendMessage(trimmed);
      dispatch(
        addMessage({
          id: response.id,
          text: response.text,
          sender: "ai",
          timestamp: response.timestamp,
        })
      );
    } catch {
      dispatch(
        addMessage({
          id: `err-${Date.now()}`,
          text: "Sorry, something went wrong. Please try again.",
          sender: "ai",
          timestamp: Date.now(),
        })
      );
    } finally {
      dispatch(setStreaming(false));
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Detect paste event — set flag so handleSend knows this is pasted content
  const handlePaste = () => {
    wasPasted.current = true;
  };

  return (
    <div>
      {/* Paste hint bar */}
      <div style={{
        padding: '4px 14px',
        display: 'flex', alignItems: 'center', gap: 5,
        borderTop: '1px solid #f0f0ff',
        background: '#fafbff',
        fontSize: '0.68rem', color: '#94a3b8',
      }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" strokeWidth="2">
          <rect x="9" y="2" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        <span>Paste any text from the PDF — AI will describe it for you</span>
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        borderTop: '1px solid #e0e7ff', padding: '10px 14px',
        background: '#fff',
      }}>
      {/* Typing dots when streaming */}
      {streaming && (
        <div style={{ display: 'flex', gap: 3, marginRight: 4 }}>
          <div className="dot-1" style={{ width: 5, height: 5, borderRadius: '50%', background: '#6366f1' }} />
          <div className="dot-2" style={{ width: 5, height: 5, borderRadius: '50%', background: '#6366f1' }} />
          <div className="dot-3" style={{ width: 5, height: 5, borderRadius: '50%', background: '#6366f1' }} />
        </div>
      )}
      <input
        ref={inputRef}
        type="text"
        placeholder={streaming ? 'Trinetra is thinking…' : 'Ask anything about the document…'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        disabled={streaming}
        style={{
          flex: 1, padding: '10px 14px',
          border: '1.5px solid #e0e7ff', borderRadius: 24,
          fontSize: '0.875rem', outline: 'none',
          background: streaming ? '#f8fafc' : '#fff',
          color: '#1e293b',
          transition: 'border-color 0.15s',
        }}
        onFocus={e => (e.target.style.borderColor = '#6366f1')}
        onBlur={e => (e.target.style.borderColor = '#e0e7ff')}
      />
      <button
        onClick={handleSend}
        disabled={streaming || !text.trim()}
        style={{
          width: 38, height: 38, borderRadius: '50%', border: 'none',
          cursor: streaming || !text.trim() ? 'not-allowed' : 'pointer',
          background: streaming || !text.trim()
            ? '#e0e7ff'
            : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
          color: streaming || !text.trim() ? '#94a3b8' : '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: streaming || !text.trim() ? 'none' : '0 2px 10px rgba(79,70,229,0.35)',
          transition: 'all 0.2s', flexShrink: 0,
        }}
      >
        {/* Send icon */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
      </div>
    </div>
  );
};

export default ChatInput;
