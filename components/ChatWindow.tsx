import React, { useEffect, useRef } from 'react';
import { Message, Product } from '../types';
import { MessageBubble } from './MessageBubble';
import { LoadingSpinner } from './LoadingSpinner';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, favorites, onToggleFavorite }) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex flex-col gap-4">
        {messages.map((msg) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="flex items-center gap-3 bg-white rounded-lg p-3 max-w-lg shadow">
                    <LoadingSpinner />
                    <p className="text-pink-700 animate-pulse">Buscando as melhores ofertas...</p>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
};