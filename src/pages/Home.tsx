import React, { useState, useMemo } from 'react';
import { OfferCarousel } from '../components/offer/OfferCarousel';
import { CategoryTabs, CategoryType } from '../components/shared/CategoryTabs';
import { ProductCard } from '../components/product/ProductCard';
import { products } from '../data/products';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 md:pt-6 md:pl-64 p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Great Offer Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Great Offers</h2>
            <OfferCarousel />
          </div>

          {/* Category Filter */}
          <CategoryTabs 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, index) => (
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

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 text-lg">No products found in this category</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};