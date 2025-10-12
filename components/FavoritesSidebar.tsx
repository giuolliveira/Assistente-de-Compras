import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

const SolidHeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


interface FavoritesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

export const FavoritesSidebar: React.FC<FavoritesSidebarProps> = ({ isOpen, onClose, favorites, onToggleFavorite }) => {
    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <aside 
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-pink-50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
                aria-modal="true"
                role="dialog"
                aria-labelledby="favorites-title"
            >
                <div className="flex items-center justify-between p-4 border-b border-pink-200">
                    <h2 id="favorites-title" className="text-xl font-bold text-pink-900 flex items-center gap-2">
                        <SolidHeartIcon className="h-6 w-6 text-pink-500" />
                        Meus Favoritos
                    </h2>
                    <button 
                      onClick={onClose} 
                      className="p-2 text-pink-500 hover:bg-pink-100 rounded-full transition-colors"
                      aria-label="Fechar favoritos"
                    >
                        <CloseIcon className="h-6 w-6" />
                    </button>
                </div>

                <div className="p-4 overflow-y-auto h-[calc(100%-65px)]">
                    {favorites.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            {favorites.map(product => (
                                <ProductCard 
                                    key={product.productUrl} 
                                    product={product} 
                                    isFavorite={true}
                                    onToggleFavorite={onToggleFavorite} 
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-pink-700/80">
                            <SolidHeartIcon className="h-16 w-16 text-pink-200 mb-4" />
                            <p className="font-semibold">Sua lista de favoritos está vazia.</p>
                            <p className="text-sm mt-1">Clique no coração nos produtos para adicioná-los aqui!</p>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};