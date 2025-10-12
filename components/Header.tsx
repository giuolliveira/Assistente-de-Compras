import React from 'react';

const ShoppingBagIcon: React.FC<{className: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 20.25l-7.682-7.682a4.5 4.5 0 010-6.364z" />
    </svg>
);

const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const HistoryIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


interface HeaderProps {
    onToggleFavorites: () => void;
    favoritesCount: number;
    onLogout: () => void;
    onToggleHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleFavorites, favoritesCount, onLogout, onToggleHistory }) => {
  return (
    <header className="bg-white/60 border-b border-pink-200 p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShoppingBagIcon className="h-8 w-8 text-pink-500" />
          <h1 className="text-2xl font-bold tracking-tight text-pink-900">Assistente de Compras IA</h1>
        </div>
        <div className="flex items-center gap-2">
            <button
              onClick={onToggleHistory}
              className="p-2 text-pink-500 hover:bg-pink-100 rounded-full transition-colors"
              aria-label="Ver histórico de conversas"
            >
              <HistoryIcon className="h-7 w-7" />
            </button>
            <button 
              onClick={onToggleFavorites}
              className="relative p-2 text-pink-500 hover:bg-pink-100 rounded-full transition-colors"
              aria-label="Ver favoritos"
            >
              <HeartIcon className="h-7 w-7" />
              {favoritesCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-pink-600 text-white text-xs font-bold ring-2 ring-white/80">
                  {favoritesCount}
                </span>
              )}
            </button>
            <button
                onClick={onLogout}
                className="p-2 text-gray-500 hover:bg-pink-100 hover:text-pink-600 rounded-full transition-colors"
                aria-label="Sair"
            >
                <LogoutIcon className="h-7 w-7" />
            </button>
        </div>
      </div>
    </header>
  );
};
