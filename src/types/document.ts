export interface DocumentFile {
  id: string;
  name: string;
  size: number;
}

export interface DocumentMetadata {
  name: string;
  size: number;
  pages: number;
  url?: string;
}

export interface DocumentState {
  files: DocumentFile[];
  metadata: Record<string, DocumentMetadata>;
  activeDocument: string | null;
}
