import React from 'react';
import { Conversation } from '../types';

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const HistoryIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: Conversation[];
  currentConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id:string) => void;
  onNewChat: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ 
    isOpen, 
    onClose, 
    conversations, 
    currentConversationId, 
    onSelectConversation, 
    onDeleteConversation, 
    onNewChat 
}) => {

    const handleNewChat = () => {
        onNewChat();
        onClose();
    }

    const handleSelect = (id: string) => {
        onSelectConversation(id);
        onClose();
    }
    
    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        onDeleteConversation(id);
    }

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <aside 
                className={`fixed top-0 left-0 h-full w-full max-w-xs bg-pink-50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
                aria-modal="true"
                role="dialog"
                aria-labelledby="history-title"
            >
                <div className="flex items-center justify-between p-4 border-b border-pink-200">
                    <h2 id="history-title" className="text-xl font-bold text-pink-900 flex items-center gap-2">
                        <HistoryIcon className="h-6 w-6 text-pink-500" />
                        Histórico
                    </h2>
                    <button 
                      onClick={onClose} 
                      className="p-2 text-pink-500 hover:bg-pink-100 rounded-full transition-colors"
                      aria-label="Fechar histórico"
                    >
                        <CloseIcon className="h-6 w-6" />
                    </button>
                </div>
                
                <div className="p-2">
                    <button
                        onClick={handleNewChat}
                        className="w-full flex items-center justify-center gap-2 text-pink-600 font-semibold bg-white border-2 border-pink-200 hover:bg-pink-100 hover:border-pink-300 p-2 rounded-lg transition-all"
                    >
                        <PlusIcon className="h-5 w-5" />
                        Nova Conversa
                    </button>
                </div>

                <div className="p-2 overflow-y-auto h-[calc(100%-125px)]">
                    {conversations.length > 0 ? (
                        <ul className="space-y-1">
                            {conversations.map(conv => (
                                <li key={conv.id}>
                                    <button
                                        onClick={() => handleSelect(conv.id)}
                                        className={`w-full text-left p-2 rounded-md group flex items-center justify-between transition-colors ${currentConversationId === conv.id ? 'bg-pink-200/80 text-pink-800 font-semibold' : 'hover:bg-pink-100 text-gray-700'}`}
                                    >
                                        <span className="truncate flex-1 pr-2">{conv.title}</span>
                                        <div 
                                            onClick={(e) => handleDelete(e, conv.id)}
                                            className="p-1 text-gray-400 rounded-md opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-500"
                                            aria-label="Deletar conversa"
                                        >
                                            <TrashIcon className="h-4 w-4" />
                                        </div>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-pink-700/80 p-4">
                            <HistoryIcon className="h-16 w-16 text-pink-200 mb-4" />
                            <p className="font-semibold">Nenhuma conversa encontrada.</p>
                            <p className="text-sm mt-1">Comece uma nova conversa para vê-la aqui!</p>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};
