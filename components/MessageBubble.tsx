import React from 'react';
import { Message, MessageType, Product } from '../types';
import { ProductCard } from './ProductCard';
import { Sources } from './Sources';

interface MessageBubbleProps {
  message: Message;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center font-bold text-white ${className}`}>
        U
    </div>
);

const AIIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-pink-400 flex items-center justify-center ${className}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
    </div>
);


export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, favorites, onToggleFavorite }) => {
  const isUser = message.type === MessageType.USER;

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <AIIcon />}
      <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
          {message.text && (
            <div
              className={`
                rounded-lg p-4 max-w-2xl shadow
                ${isUser ? 'bg-pink-500 text-white rounded-br-none' : 'bg-white text-gray-700 rounded-bl-none'}
                ${message.isError ? 'bg-red-100 border border-red-300 text-red-700' : ''}
              `}
            >
              {message.text}
            </div>
          )}
          
          {(message.products || message.sources) && (
            <div className="w-full">
                {message.products && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                        {message.products.map((product, index) => {
                            const isFavorite = favorites.some(fav => fav.productUrl === product.productUrl);
                            return (
                                <ProductCard 
                                    key={`${message.id}-${index}`} 
                                    product={product}
                                    isFavorite={isFavorite}
                                    onToggleFavorite={onToggleFavorite} 
                                />
                            );
                        })}
                    </div>
                )}
                {message.sources && <Sources sources={message.sources} />}
            </div>
          )}
      </div>
      {isUser && <UserIcon />}
    </div>
  );
};