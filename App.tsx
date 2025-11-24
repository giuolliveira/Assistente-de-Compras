import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatWindow } from './components/ChatWindow';
import { InputField } from './components/InputField';
import { Header } from './components/Header';
import { FavoritesSidebar } from './components/FavoritesSidebar';
import { HistorySidebar } from './components/HistorySidebar';
import { Auth } from './components/Auth';
import { Message, MessageType, Product, Conversation } from './types';
import { initChat, sendMessageToAI } from './services/geminiService';
import type { Chat, Content } from '@google/genai';

const mapMessagesToHistory = (messages: Message[]): Content[] => {
  return messages.slice(1) // Skip the initial AI greeting
    .map(msg => ({
      role: msg.type === MessageType.USER ? 'user' : 'model',
      parts: [{ text: msg.text || (msg.products ? JSON.stringify(msg.products) : '') }],
    }))
    .filter(c => c.parts[0].text && c.parts[0].text.trim() !== ''); // Ensure content exists
};

const App: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isFavoritesOpen, setFavoritesOpen] = useState(false);
  const [isHistoryOpen, setHistoryOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const chatRef = useRef<Chat | null>(null);

  const handleNewChat = useCallback(() => {
    chatRef.current = initChat();
    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      title: "Nova Conversa",
      messages: [{
        id: 'init',
        type: MessageType.AI,
        text: '"Olá! Sou seu assistente de compras pessoal. O que você deseja encontrar hoje?',
      }],
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
  }, []);
  
  const handleSelectConversation = useCallback((id: string) => {
    const conversation = conversations.find(c => c.id === id);
    if (conversation) {
      setCurrentConversationId(id);
      const history = mapMessagesToHistory(conversation.messages);
      chatRef.current = initChat(history);
    }
  }, [conversations]);

  // Load conversations from localStorage on initial auth
  useEffect(() => {
    if (isAuthenticated) {
      const savedConversations = localStorage.getItem('chatHistory');
      if (savedConversations) {
        const parsedConversations: Conversation[] = JSON.parse(savedConversations);
        if (parsedConversations.length > 0) {
          setConversations(parsedConversations);
          // Manually find and call select conversation to avoid stale state issues in useEffect
          const conversation = parsedConversations.find(c => c.id === parsedConversations[0].id);
            if (conversation) {
              setCurrentConversationId(conversation.id);
              const history = mapMessagesToHistory(conversation.messages);
              chatRef.current = initChat(history);
            }
        } else {
          handleNewChat();
        }
      } else {
        handleNewChat();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && conversations.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(conversations));
    } else if (isAuthenticated && conversations.length === 0) { // Also handle deletion of last item
      localStorage.removeItem('chatHistory');
    }
  }, [conversations, isAuthenticated]);

  const handleDeleteConversation = useCallback((id: string) => {
    const remainingConversations = conversations.filter(c => c.id !== id);
    setConversations(remainingConversations);
    
    if (currentConversationId === id) {
      if (remainingConversations.length > 0) {
        // Select the next conversation
        const conversation = remainingConversations.find(c => c.id === remainingConversations[0].id);
        if (conversation) {
          setCurrentConversationId(conversation.id);
          const history = mapMessagesToHistory(conversation.messages);
          chatRef.current = initChat(history);
        }
      } else {
        handleNewChat();
      }
    }
  }, [conversations, currentConversationId, handleNewChat]);

  const handleToggleFavorite = useCallback((productToToggle: Product) => {
    setFavorites(currentFavorites => {
      const isFavorited = currentFavorites.some(p => p.productUrl === productToToggle.productUrl);
      if (isFavorited) {
        return currentFavorites.filter(p => p.productUrl !== productToToggle.productUrl);
      } else {
        return [...currentFavorites, productToToggle];
      }
    });
  }, []);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading || !currentConversationId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: MessageType.USER,
      text: inputText,
    };

    setConversations(prev => prev.map(conv => {
      if (conv.id === currentConversationId) {
        const isFirstUserMessage = conv.messages.filter(m => m.type === MessageType.USER).length === 0;
        return {
          ...conv,
          title: isFirstUserMessage ? inputText.substring(0, 40) + (inputText.length > 40 ? '...' : '') : conv.title,
          messages: [...conv.messages, userMessage],
        };
      }
      return conv;
    }));
    
    setIsLoading(true);

    try {
      if (!chatRef.current) {
        throw new Error("Chat not initialized");
      }
      const { products, sources } = await sendMessageToAI(chatRef.current, inputText);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: MessageType.AI,
        products: products,
        sources: sources,
      };
      setConversations(prev => prev.map(conv => 
          conv.id === currentConversationId 
          ? { ...conv, messages: [...conv.messages, aiMessage] }
          : conv
      ));

    } catch (error) {
      console.error("Failed to get response from AI:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: MessageType.AI,
        text: 'Desculpe, ocorreu um erro ao buscar recomendações. Por favor, tente novamente.',
        isError: true,
      };
       setConversations(prev => prev.map(conv => 
          conv.id === currentConversationId 
          ? { ...conv, messages: [...conv.messages, errorMessage] }
          : conv
      ));
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, currentConversationId]);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Clear session data
    setConversations([]);
    setCurrentConversationId(null);
    setFavorites([]);
    setFavoritesOpen(false);
    setHistoryOpen(false);
    chatRef.current = null;
  };

  const currentMessages = conversations.find(c => c.id === currentConversationId)?.messages || [];

  if (!isAuthenticated) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="bg-pink-100 text-gray-800 flex flex-col h-screen font-sans">
        <Header 
          onToggleFavorites={() => setFavoritesOpen(true)}
          onToggleHistory={() => setHistoryOpen(true)} 
          favoritesCount={favorites.length}
          onLogout={handleLogout}
        />
        <div className="flex-grow overflow-hidden">
            <ChatWindow 
              messages={currentMessages} 
              isLoading={isLoading} 
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
        </div>
        <div className="p-4 bg-white/60 border-t border-pink-200 shadow-inner">
            <InputField onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
        <FavoritesSidebar 
          isOpen={isFavoritesOpen}
          onClose={() => setFavoritesOpen(false)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
        <HistorySidebar
          isOpen={isHistoryOpen}
          onClose={() => setHistoryOpen(false)}
          conversations={conversations}
          currentConversationId={currentConversationId}
          onSelectConversation={handleSelectConversation}
          onDeleteConversation={handleDeleteConversation}
          onNewChat={handleNewChat}
        />
    </div>
  );
};

export default App;
