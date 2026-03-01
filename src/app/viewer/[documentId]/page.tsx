"use client";
import React from 'react';
import { useParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import VirtualizedPdfViewer from '@/components/pdf/VirtualizedPdfViewer';
import type { RootState } from '@/types';

const ViewerPage: React.FC = () => {
  const { documentId } = useParams();
  const metadata = useSelector((state: RootState) => state.document.metadata[documentId as string]);

  if (!metadata || !metadata.url) {
    return <div className="flex items-center justify-center h-screen">Document not found</div>;
  }

  return (
    <div className="h-screen">
      <VirtualizedPdfViewer fileUrl={metadata.url} numPages={metadata.pages} />
    </div>
  );
};

export default ViewerPage;
