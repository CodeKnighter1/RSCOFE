import React, { useState } from 'react';
import { Plus, Heart, Star } from 'lucide-react';
import { Product } from '../../types/product';
import { useFavorites } from '../../context/FavoritesContext';
import { ProductOptionsModal } from '../ProductOptionsModal';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddToCart = () => {
    setIsModalOpen(true);
  };

  const handleToggleFavorite = () => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product.id);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      minimumFractionDigits: 0,
    }).format(price).replace('UZS', 'so\'m');
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100"
        whileHover={{ y: -2 }}
      >
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-32 md:h-40 object-cover"
          />
          
          <motion.button
            onClick={handleToggleFavorite}
            className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm ${
              isFavorite(product.id)
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className={`w-4 h-4 ${isFavorite(product.id) ? 'fill-current' : ''}`} />
          </motion.button>
          
          {product.originalPrice && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </div>
          )}
          
          {product.isPopular && (
            <div className="absolute bottom-2 left-2 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              Popular
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
          
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm text-gray-600">{product.rating}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm text-gray-500">Starting from</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-800">
                  {formatPrice(product.price + (product.sizes[0]?.price || 0))}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
            
            <motion.button
              onClick={handleAddToCart}
              className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition-colors shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Options Modal */}
      <ProductOptionsModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};