export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: number;
}

export interface ChatState {
  messages: ChatMessage[];
  streaming: boolean;
  error: string | null;
}
