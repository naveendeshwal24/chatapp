import { getDocument } from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const workerSelf = self as any;

workerSelf.onmessage = async (e: MessageEvent) => {
  const { file } = e.data;
  try {
    const loadingTask = getDocument(file);
    const pdf: PDFDocumentProxy = await loadingTask.promise;
    const numPages = pdf.numPages;
    workerSelf.postMessage({ success: true, metadata: { pages: numPages } });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    workerSelf.postMessage({ success: false, error: message });
  }
};
