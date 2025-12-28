export interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  sources?: Source[];
  isTyping?: boolean;
}

export interface Source {
  id: string;
  bookName: string;
  pageNumbers: number[];
  confidence: 'high' | 'medium' | 'low';
  snippet?: string;
}

export interface Book {
  id: string;
  title: string;
  author?: string;
  uploadedAt: Date;
  pageCount: number;
  status: 'processing' | 'ready' | 'error';
}
