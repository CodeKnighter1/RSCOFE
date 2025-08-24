import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, SelectedOptions, calculateProductPrice } from '../types/product';
import { useCart } from '../context/CartContext';

interface ProductOptionsModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductOptionsModal: React.FC<ProductOptionsModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const { dispatch } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<SelectedOptions>({
    size: product.sizes[1]?.id || product.sizes[0]?.id || '', // Default to medium or first
    options: {}
  });

  // Initialize default options
  useEffect(() => {
    if (product.options) {
      const defaultOptions: Record<string, string | string[]> = {};
      product.options.forEach(option => {
        if (option.required) {
          defaultOptions[option.id] = option.choices[0].id;
        }
      });
      setSelectedOptions(prev => ({
        ...prev,
        options: defaultOptions
      }));
    }
  }, [product.options]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSelectedOptions({
        size: product.sizes[1]?.id || product.sizes[0]?.id || '',
        options: {}
      });
    }
  }, [isOpen, product.sizes]);

  const handleSizeChange = (sizeId: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      size: sizeId
    }));
  };

  const handleOptionChange = (optionId: string, choiceId: string, isMultiple: boolean) => {
    setSelectedOptions(prev => {
      const newOptions = { ...prev.options };
      
      if (isMultiple) {
        const currentChoices = newOptions[optionId] as string[] || [];
        if (currentChoices.includes(choiceId)) {
          newOptions[optionId] = currentChoices.filter(id => id !== choiceId);
        } else {
          newOptions[optionId] = [...currentChoices, choiceId];
        }
      } else {
        newOptions[optionId] = choiceId;
      }
      
      return {
        ...prev,
        options: newOptions
      };
    });
  };

  const handleQuantityChange = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleAddToCart = () => {
    const finalPrice = calculateProductPrice(product, selectedOptions, quantity);
    
    const cartItem = {
      ...product,
      quantity,
      selectedOptions,
      finalPrice: finalPrice / quantity // Store unit price
    };

    // TODO: Backend integration - send to API
    // const orderData = {
    //   productId: product.id,
    //   quantity,
    //   selectedOptions,
    //   finalPrice
    // };
    // await api.addToCart(orderData);

    dispatch({ type: 'ADD_ITEM_WITH_OPTIONS', payload: cartItem });
    onClose();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      minimumFractionDigits: 0,
    }).format(price).replace('UZS', 'so\'m');
  };

  const currentPrice = calculateProductPrice(product, selectedOptions, quantity);
  const selectedSize = product.sizes.find(size => size.id === selectedOptions.size);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 md:flex md:items-center md:justify-center"
            onClick={onClose}
          >
            {/* Mobile Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto"></div>
                  <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="flex gap-4 mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-2xl"
                  />
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-1">{product.name}</h2>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                  </div>
                </div>

                {/* Price Display */}
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-gray-800">
                    {formatPrice(currentPrice)}
                  </div>
                  {selectedSize && (
                    <div className="text-sm text-gray-600">
                      {selectedSize.name} • {selectedSize.volume || selectedSize.description}
                    </div>
                  )}
                </div>

                {/* Size Selection */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size.id}
                        onClick={() => handleSizeChange(size.id)}
                        className={`p-3 rounded-xl border-2 text-sm transition-all ${
                          selectedOptions.size === size.id
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium">{size.name}</div>
                        <div className="text-xs text-gray-600">{size.volume || size.description}</div>
                        {size.price !== 0 && (
                          <div className="text-xs font-medium">
                            {size.price > 0 ? '+' : ''}{formatPrice(size.price)}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Options */}
                {product.options?.map(option => (
                  <div key={option.id} className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3">
                      {option.name}
                      {option.required && <span className="text-red-500 ml-1">*</span>}
                    </h3>
                    
                    {option.type === 'single' ? (
                      <div className="space-y-2">
                        {option.choices.map(choice => (
                          <button
                            key={choice.id}
                            onClick={() => handleOptionChange(option.id, choice.id, false)}
                            className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                              selectedOptions.options[option.id] === choice.id
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{choice.name}</span>
                              {choice.price > 0 && (
                                <span className="text-sm font-medium">+{formatPrice(choice.price)}</span>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {option.choices.map(choice => {
                          const selectedChoices = selectedOptions.options[option.id] as string[] || [];
                          const isSelected = selectedChoices.includes(choice.id);
                          
                          return (
                            <button
                              key={choice.id}
                              onClick={() => handleOptionChange(option.id, choice.id, true)}
                              className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                                isSelected
                                  ? 'border-green-500 bg-green-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{choice.name}</span>
                                {choice.price > 0 && (
                                  <span className="text-sm font-medium">+{formatPrice(choice.price)}</span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

                {/* Quantity and Add to Cart */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-3 py-2">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="p-1 hover:bg-gray-200 rounded-full"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      className="p-1 hover:bg-gray-200 rounded-full"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart • {formatPrice(currentPrice)}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Desktop Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="hidden md:block bg-white rounded-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Desktop content similar to mobile but with different layout */}
              <div className="p-8">
                {/* Desktop Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Customize Order</h2>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="flex gap-6 mb-8">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-2xl"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600">{product.description}</p>
                    <div className="text-2xl font-bold text-gray-800 mt-3">
                      {formatPrice(currentPrice)}
                    </div>
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-800 mb-4">Choose Size</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {product.sizes.map(size => (
                      <button
                        key={size.id}
                        onClick={() => handleSizeChange(size.id)}
                        className={`p-4 rounded-xl border-2 text-sm transition-all ${
                          selectedOptions.size === size.id
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium">{size.name}</div>
                        <div className="text-xs text-gray-600 mt-1">{size.volume || size.description}</div>
                        {size.price !== 0 && (
                          <div className="text-xs font-medium mt-2">
                            {size.price > 0 ? '+' : ''}{formatPrice(size.price)}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Options */}
                {product.options?.map(option => (
                  <div key={option.id} className="mb-8">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      {option.name}
                      {option.required && <span className="text-red-500 ml-1">*</span>}
                    </h3>
                    
                    {option.type === 'single' ? (
                      <div className="grid grid-cols-2 gap-3">
                        {option.choices.map(choice => (
                          <button
                            key={choice.id}
                            onClick={() => handleOptionChange(option.id, choice.id, false)}
                            className={`p-4 rounded-xl border-2 text-left transition-all ${
                              selectedOptions.options[option.id] === choice.id
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{choice.name}</span>
                              {choice.price > 0 && (
                                <span className="text-sm font-medium">+{formatPrice(choice.price)}</span>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3">
                        {option.choices.map(choice => {
                          const selectedChoices = selectedOptions.options[option.id] as string[] || [];
                          const isSelected = selectedChoices.includes(choice.id);
                          
                          return (
                            <button
                              key={choice.id}
                              onClick={() => handleOptionChange(option.id, choice.id, true)}
                              className={`p-4 rounded-xl border-2 text-left transition-all ${
                                isSelected
                                  ? 'border-green-500 bg-green-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{choice.name}</span>
                                {choice.price > 0 && (
                                  <span className="text-sm font-medium">+{formatPrice(choice.price)}</span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

                {/* Quantity and Add to Cart */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-4 bg-gray-100 rounded-xl px-4 py-3">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="p-2 hover:bg-gray-200 rounded-full"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-8 text-center font-semibold text-lg">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      className="p-2 hover:bg-gray-200 rounded-full"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="bg-green-600 text-white py-4 px-8 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-green-700 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart • {formatPrice(currentPrice)}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};