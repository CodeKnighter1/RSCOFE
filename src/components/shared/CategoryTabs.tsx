import React from 'react';
import { Coffee, Leaf, Cake, Heart, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export type CategoryType = 'all' | 'coffee' | 'tea' | 'dessert' | 'handmade' | 'pack';

interface CategoryTabsProps {
  activeCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
}

const categories = [
  { id: 'all' as CategoryType, label: 'All', icon: null },
  { id: 'coffee' as CategoryType, label: 'Coffee', icon: Coffee },
  { id: 'tea' as CategoryType, label: 'Tea', icon: Leaf },
  { id: 'dessert' as CategoryType, label: 'Dessert', icon: Cake },
  { id: 'handmade' as CategoryType, label: 'Handmade', icon: Heart },
  { id: 'pack' as CategoryType, label: 'Pack', icon: Package },
];

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className="mb-6">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;
          
          return (
            <motion.button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span className="font-medium">{category.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};