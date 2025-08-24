import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { useFavorites } from '../context/FavoritesContext';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const Favorites: React.FC = () => {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const favoriteProducts = products.filter(product =>
    favorites.includes(product.id)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 md:pt-6 md:pl-64 p-4 md:p-6 pb-20 md:pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-7 h-7 text-red-500" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Favorites</h1>
          </div>

          {favoriteProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {favoriteProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-600 mb-2">No favorites yet</h2>
              <p className="text-gray-500 mb-6">Start adding products to your favorites to see them here!</p>
              <button
                onClick={() => navigate('/')}
                className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-colors flex items-center gap-2 mx-auto">
                <ShoppingCart className="w-5 h-5" />
                Browse Products
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};