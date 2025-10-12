export enum MessageType {
  USER = 'user',
  AI = 'ai',
}

export interface Product {
  productName: string;
  description: string;
  keyFeatures: string[];
  priceRange: string;
  imageUrl: string;
  productUrl: string;
}

// FIX: Made `web` property optional, and its `uri` and `title` properties optional
// to match the type from @google/genai library. This resolves the type error
// in services/geminiService.ts.
export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  }
}

export interface Message {
  id: string;
  type: MessageType;
  text?: string;
  products?: Product[];
  isError?: boolean;
  sources?: GroundingChunk[];
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}
