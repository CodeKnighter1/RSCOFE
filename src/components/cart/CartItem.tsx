import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { CartItem as CartItemType } from '../../types/product';
import { useCart, getCartItemId } from '../../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { dispatch } = useCart();
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      minimumFractionDigits: 0,
    }).format(price).replace('UZS', 'so\'m');
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    const cartItemId = getCartItemId(item.id, item.selectedOptions);
    dispatch({ 
      type: 'UPDATE_QUANTITY', 
      payload: { id: cartItemId, quantity: newQuantity }
    });
  };

  const handleRemoveItem = () => {
    const cartItemId = getCartItemId(item.id, item.selectedOptions);
    dispatch({ type: 'REMOVE_ITEM', payload: cartItemId });
  };

  // Get selected size details
  const selectedSize = item.sizes.find(size => size.id === item.selectedOptions.size);
  
  // Get selected options details
  const getSelectedOptionsText = () => {
    const options: string[] = [];
    
    if (selectedSize) {
      options.push(`${selectedSize.name}${selectedSize.volume ? ` (${selectedSize.volume})` : ''}`);
    }
    
    if (item.options && item.selectedOptions.options) {
      item.options.forEach(option => {
        const selectedChoices = item.selectedOptions.options[option.id];
        if (selectedChoices) {
          const choices = Array.isArray(selectedChoices) ? selectedChoices : [selectedChoices];
          const choiceNames = choices
            .map(choiceId => option.choices.find(c => c.id === choiceId)?.name)
            .filter(Boolean);
          
          if (choiceNames.length > 0) {
            options.push(`${option.name}: ${choiceNames.join(', ')}`);
          }
        }
      });
    }
    
    return options;
  };

  const selectedOptionsText = getSelectedOptionsText();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm"
    >
      <div className="flex gap-4">
        {/* Product Image */}
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl flex-shrink-0"
        />

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-800 text-sm md:text-base truncate pr-2">
              {item.name}
            </h3>
            <button
              onClick={handleRemoveItem}
              className="p-1 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors flex-shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Selected Options */}
          {selectedOptionsText.length > 0 && (
            <div className="mb-3">
              {selectedOptionsText.map((option, index) => (
                <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-md mb-1 inline-block mr-2">
                  {option}
                </div>
              ))}
            </div>
          )}

          {/* Price and Quantity */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-800">
                {formatPrice(item.finalPrice * item.quantity)}
              </span>
              <span className="text-xs text-gray-500">
                {formatPrice(item.finalPrice)} each
              </span>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-2 py-1">
              <motion.button
                onClick={() => handleUpdateQuantity(item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="p-1 hover:bg-gray-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                whileTap={{ scale: 0.95 }}
              >
                <Minus className="w-4 h-4" />
              </motion.button>
              
              <span className="w-8 text-center font-semibold text-sm">
                {item.quantity}
              </span>
              
              <motion.button
                onClick={() => handleUpdateQuantity(item.quantity + 1)}
                className="p-1 hover:bg-gray-200 rounded-full"
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};