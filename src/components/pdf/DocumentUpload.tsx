"use client";
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFile, setMetadata } from '@/store/slices/documentSlice';
import { mockUploadDocument, mockParseMetadata } from '@/services/api/mockBackend';

const DocumentUpload: React.FC = () => {
  const dispatch = useDispatch();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setLoading(true);
    setError(null);
    for (const file of Array.from(files)) {
      try {
        const uploaded = await mockUploadDocument(file);
        dispatch(addFile({ id: uploaded.id, name: uploaded.name, size: uploaded.size }));
        const metadata = await mockParseMetadata(file);
        dispatch(setMetadata({ id: uploaded.id, metadata: { ...metadata, url: URL.createObjectURL(file) } }));
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Upload failed');
      }
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 10,
          padding: '9px 16px',
          border: `2px dashed ${dragging ? '#6366f1' : '#c7d2fe'}`,
          borderRadius: 12, cursor: 'pointer',
          background: dragging ? '#eef2ff' : '#fff',
          transition: 'all 0.15s',
          fontSize: '0.82rem', color: '#6366f1', fontWeight: 500,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
        {dragging ? 'Drop to upload…' : 'Drag & drop PDF(s) here, or click to browse'}
        <input
          type="file" multiple ref={inputRef}
          style={{ display: 'none' }}
          onChange={e => handleFiles(e.target.files)}
          accept="application/pdf"
        />
      </div>
      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6366f1', fontSize: '0.8rem', fontWeight: 600 }}>
          <div style={{ width: 16, height: 16, border: '2px solid #e0e7ff', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          Uploading…
        </div>
      )}
      {error && (
        <div style={{ fontSize: '0.78rem', color: '#dc2626', display: 'flex', gap: 6, alignItems: 'center' }}>
          <span>⚠ {error}</span>
          <button onClick={() => setError(null)} style={{ color: '#6366f1', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.78rem' }}>Retry</button>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;
