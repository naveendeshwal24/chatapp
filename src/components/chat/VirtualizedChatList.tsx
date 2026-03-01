"use client";
import React, { useRef, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/types';

// Simple markdown → HTML converter (no external dep needed for basic formatting)
function renderMarkdown(text: string): string {
  return text
    // headings
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    // bold + italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // horizontal rule
    .replace(/^---$/gm, '<hr/>')
    // blockquote
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    // numbered list
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    // unordered list
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    // wrap consecutive <li> in <ul> (simple wrap)
    .replace(/(<li>[\s\S]+?<\/li>)(\s*(?!<li>))/g, (m) => `<ul>${m}</ul>`)
    // paragraphs: double newline
    .replace(/\n\n+/g, '</p><p>')
    // single newline
    .replace(/\n/g, '<br/>')
    // wrap everything in <p> if not already headings
    .replace(/^(?!<[hupbol])(.+)$/gm, (m) => m.trim() ? m : '')
    // clean up empty <p></p>
    .replace(/<p>\s*<\/p>/g, '')
    .replace(/<p>(<[hupbol])/g, '$1')
    .replace(/(<\/[hupbol][^>]*>)<\/p>/g, '$1');
}

const UserBubble: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex justify-end mb-3 msg-appear">
    <div
      style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
        color: '#fff',
        borderRadius: '18px 18px 4px 18px',
        padding: '10px 16px',
        maxWidth: '78%',
        fontSize: '0.875rem',
        lineHeight: 1.6,
        boxShadow: '0 2px 12px rgba(79,70,229,0.3)',
      }}
    >
      <div style={{ fontSize: '0.7rem', opacity: 0.7, marginBottom: '4px', fontWeight: 600, letterSpacing: '0.05em' }}>
        YOU
      </div>
      <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{text}</div>
    </div>
  </div>
);

const AIBubble: React.FC<{ text: string }> = ({ text }) => {
  const html = useMemo(() => renderMarkdown(text), [text]);
  return (
    <div className="flex justify-start mb-3 msg-appear">
      {/* Avatar */}
      <div style={{
        width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 8,
        background: 'linear-gradient(135deg, #06b6d4, #4f46e5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(79,70,229,0.25)', alignSelf: 'flex-end',
      }}>
        {/* mini eye icon */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <circle cx="12" cy="12" r="3" fill="white" stroke="none" />
        </svg>
      </div>
      <div style={{
        background: '#ffffff',
        border: '1px solid #e0e7ff',
        borderRadius: '18px 18px 18px 4px',
        padding: '12px 16px',
        maxWidth: '80%',
        fontSize: '0.85rem',
        lineHeight: 1.65,
        boxShadow: '0 2px 16px rgba(99,102,241,0.1)',
      }}>
        <div style={{ fontSize: '0.68rem', color: '#6366f1', marginBottom: '6px', fontWeight: 700, letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#06b6d4' }} />
          TRINETRA AI
        </div>
        <div
          className="ai-content"
          dangerouslySetInnerHTML={{ __html: `<p>${html}</p>` }}
        />
      </div>
    </div>
  );
};

const VirtualizedChatList: React.FC = () => {
  const messages = useSelector((state: RootState) => state.chat.messages);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (messages.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontSize: '0.875rem', gap: 8 }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'linear-gradient(135deg, #e0e7ff, #dbeafe)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 4,
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.8">
            <ellipse cx="12" cy="12" rx="10" ry="6" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div style={{ fontWeight: 600, color: '#475569', fontSize: '0.9rem' }}>Ask Trinetra AI</div>
        <div style={{ fontSize: '0.78rem', color: '#94a3b8', textAlign: 'center', maxWidth: 200 }}>
          Upload a PDF and start asking questions about its content
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '12px', overflowY: 'auto', height: '100%' }}>
      {messages.map((msg) =>
        msg.sender === 'user'
          ? <UserBubble key={msg.id} text={msg.text} />
          : <AIBubble key={msg.id} text={msg.text} />
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default React.memo(VirtualizedChatList);
