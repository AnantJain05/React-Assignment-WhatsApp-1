export interface Connection {
  id: string;
  name: string;
  profileImg: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  text: string;
  timestamp: Date;
  conversationId: string;
}

export interface Conversation {
  id: string;
  connectionId: string;
  messages: Message[];
}
