import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 20.25l-7.682-7.682a4.5 4.5 0 010-6.364z" />
    </svg>
);

const SolidHeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);


export const ProductCard: React.FC<ProductCardProps> = ({ product, isFavorite, onToggleFavorite }) => {
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product);
  };

  return (
    <a 
      href={product.productUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="relative flex flex-col bg-white/70 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden border border-pink-200 transition-all duration-300 hover:shadow-pink-500/20 hover:border-pink-500/50 transform hover:-translate-y-1 group"
    >
      <button 
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        className={`absolute top-2 right-2 z-10 p-2 bg-black/30 rounded-full text-white transition-all duration-300 ${isFavorite ? 'opacity-100 text-pink-400' : 'opacity-0 group-hover:opacity-100 hover:text-pink-400'}`}
      >
        {isFavorite ? <SolidHeartIcon className="h-5 w-5"/> : <HeartIcon className="h-5 w-5" />}
      </button>

      <div className="relative">
        <img 
          src={product.imageUrl}
          alt={product.productName} 
          className="w-full h-32 object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-pink-900 mb-2">{product.productName}</h3>
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>
        
        <div>
            <h4 className="text-sm font-semibold text-pink-800 mb-2">Principais Características:</h4>
            <ul className="space-y-2">
                {product.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 text-pink-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="flex-grow"></div>

        <div className="text-right pt-4 mt-4 border-t border-pink-100">
          <span className="text-lg font-bold text-pink-600">{product.priceRange}</span>
        </div>
      </div>
    </a>
  );
};