"use client";
import React, { useRef, useCallback, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { useSelector, useDispatch } from 'react-redux';
import { setPage, setZoom } from '@/store/slices/viewerSlice';
import type { RootState } from '@/types';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface VirtualizedPdfViewerProps {
  fileUrl: string;
  // numPages prop is kept for API compatibility but the real count
  // always comes from the PDF itself via onLoadSuccess
  numPages?: number;
  // fired once the real page count is known from the loaded PDF
  onNumPagesLoad?: (n: number) => void;
}

const PAGE_WIDTH = 595;

const VirtualizedPdfViewer: React.FC<VirtualizedPdfViewerProps> = ({ fileUrl, onNumPagesLoad }) => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state: RootState) => state.viewer.page);
  const zoom = useSelector((state: RootState) => state.viewer.zoom);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Real page count comes from the loaded PDF — never from mock data
  const [realNumPages, setRealNumPages] = useState<number>(0);

  const handleDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setRealNumPages(numPages);
    onNumPagesLoad?.(numPages);
    // Reset to page 1 whenever a new document loads
    dispatch(setPage(1));
  }, [dispatch, onNumPagesLoad]);

  const handlePageChange = useCallback((page: number) => {
    const clamped = Math.max(1, Math.min(realNumPages, page));
    dispatch(setPage(clamped));
    pageRefs.current[clamped - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [dispatch, realNumPages]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
      {/* Toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '6px 12px', background: '#f8f7ff', borderBottom: '1px solid #e0e7ff',
        flexWrap: 'wrap', gap: 6, flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1 || realNumPages === 0}
            style={{
              padding: '4px 10px', borderRadius: 8, border: '1px solid #e0e7ff',
              background: '#fff', color: '#6366f1', fontSize: '0.8rem', cursor: 'pointer',
              opacity: currentPage <= 1 || realNumPages === 0 ? 0.4 : 1,
            }}
          >← Prev</button>
          <span style={{ fontSize: '0.8rem', color: '#475569', padding: '0 6px', whiteSpace: 'nowrap' }}>
            {realNumPages === 0
              ? 'Loading…'
              : <>Page <strong>{currentPage}</strong> / {realNumPages}</>}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= realNumPages || realNumPages === 0}
            style={{
              padding: '4px 10px', borderRadius: 8, border: '1px solid #e0e7ff',
              background: '#fff', color: '#6366f1', fontSize: '0.8rem', cursor: 'pointer',
              opacity: currentPage >= realNumPages || realNumPages === 0 ? 0.4 : 1,
            }}
          >Next →</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            onClick={() => dispatch(setZoom(Math.max(0.25, zoom - 0.15)))}
            style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #e0e7ff', background: '#fff', color: '#6366f1', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >−</button>
          <span style={{ fontSize: '0.78rem', color: '#6366f1', fontWeight: 700, minWidth: 42, textAlign: 'center' }}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => dispatch(setZoom(Math.min(3, zoom + 0.15)))}
            style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #e0e7ff', background: '#fff', color: '#6366f1', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >+</button>
        </div>
      </div>

      {/* Scrollable PDF Pages */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', background: '#e8eaf0', padding: 16 }}>
        <Document
          file={fileUrl}
          onLoadSuccess={handleDocumentLoadSuccess}
          loading={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', color: '#6366f1', gap: 12 }}>
              <div style={{ width: 32, height: 32, border: '3px solid #e0e7ff', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              <span style={{ fontSize: '0.85rem' }}>Loading PDF…</span>
            </div>
          }
          error={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', color: '#ef4444', fontSize: '0.875rem' }}>
              ⚠ Failed to load PDF. Please try a different file.
            </div>
          }
        >
          {/* Only render pages that actually exist in the PDF */}
          {realNumPages > 0 && Array.from({ length: realNumPages }, (_, i) => (
            <div
              key={i}
              ref={el => { pageRefs.current[i] = el; }}
              style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}
            >
              <Page
                pageNumber={i + 1}
                width={Math.round(PAGE_WIDTH * zoom)}
                renderTextLayer
                renderAnnotationLayer
                loading={
                  <div style={{
                    background: '#fff', border: '1px solid #e0e7ff',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#94a3b8', fontSize: '0.82rem', borderRadius: 4,
                    width: Math.round(PAGE_WIDTH * zoom),
                    height: Math.round(PAGE_WIDTH * zoom * 1.414),
                  }}>
                    Loading page {i + 1}…
                  </div>
                }
                error={
                  <div style={{
                    background: '#fff', border: '1px solid #fecaca',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#ef4444', fontSize: '0.82rem', borderRadius: 4,
                    width: Math.round(PAGE_WIDTH * zoom), height: 80,
                  }}>
                    ⚠ Page {i + 1} failed
                  </div>
                }
              />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
};

export default React.memo(VirtualizedPdfViewer);
