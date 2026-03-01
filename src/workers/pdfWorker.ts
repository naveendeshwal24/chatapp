import { getDocument } from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';

declare const self: DedicatedWorkerGlobalScope;

self.onmessage = async (e: MessageEvent) => {
  const { file } = e.data;
  try {
    const loadingTask = getDocument(file);
    const pdf: PDFDocumentProxy = await loadingTask.promise;
    const numPages = pdf.numPages;
    self.postMessage({ success: true, metadata: { pages: numPages } });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    self.postMessage({ success: false, error: message });
  }
};
