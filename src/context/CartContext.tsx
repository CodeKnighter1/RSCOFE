import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Product, CartItem, SelectedOptions, calculateProductPrice } from '../types/product';

interface CartState {
  items: CartItem[];
  total: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product } // Legacy support
  | { type: 'ADD_ITEM_WITH_OPTIONS'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number; selectedOptions?: SelectedOptions } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartState };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

// Helper function to generate unique cart item ID
const generateCartItemId = (productId: string, selectedOptions: SelectedOptions): string => {
  const optionsString = JSON.stringify({
    size: selectedOptions.size,
    options: Object.keys(selectedOptions.options).sort().reduce((sorted, key) => {
      sorted[key] = selectedOptions.options[key];
      return sorted;
    }, {} as Record<string, string | string[]>)
  });
  return `${productId}_${btoa(optionsString)}`;
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Legacy support - add with default options
      const product = action.payload;
      const defaultOptions: SelectedOptions = {
        size: product.sizes[1]?.id || product.sizes[0]?.id || '',
        options: {}
      };
      
      // Set default required options
      if (product.options) {
        product.options.forEach(option => {
          if (option.required) {
            defaultOptions.options[option.id] = option.choices[0].id;
          }
        });
      }

      const cartItemId = generateCartItemId(product.id, defaultOptions);
      const existingItem = state.items.find(item => 
        generateCartItemId(item.id, item.selectedOptions) === cartItemId
      );
      
      if (existingItem) {
        const updatedItems = state.items.map(item =>
          generateCartItemId(item.id, item.selectedOptions) === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        const total = updatedItems.reduce((sum, item) => 
          sum + (item.finalPrice * item.quantity), 0
        );
        return { items: updatedItems, total };
      } else {
        const finalPrice = calculateProductPrice(product, defaultOptions, 1);
        const newItem: CartItem = {
          ...product,
          quantity: 1,
          selectedOptions: defaultOptions,
          finalPrice: finalPrice
        };
        const newItems = [...state.items, newItem];
        const total = newItems.reduce((sum, item) => 
          sum + (item.finalPrice * item.quantity), 0
        );
        return { items: newItems, total };
      }
    }

    case 'ADD_ITEM_WITH_OPTIONS': {
      const newItem = action.payload;
      const cartItemId = generateCartItemId(newItem.id, newItem.selectedOptions);
      const existingItem = state.items.find(item => 
        generateCartItemId(item.id, item.selectedOptions) === cartItemId
      );
      
      if (existingItem) {
        const updatedItems = state.items.map(item =>
          generateCartItemId(item.id, item.selectedOptions) === cartItemId
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
        const total = updatedItems.reduce((sum, item) => 
          sum + (item.finalPrice * item.quantity), 0
        );
        return { items: updatedItems, total };
      } else {
        const newItems = [...state.items, newItem];
        const total = newItems.reduce((sum, item) => 
          sum + (item.finalPrice * item.quantity), 0
        );
        return { items: newItems, total };
      }
    }
    
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => 
        generateCartItemId(item.id, item.selectedOptions) !== action.payload
      );
      const total = newItems.reduce((sum, item) => 
        sum + (item.finalPrice * item.quantity), 0
      );
      return { items: newItems, total };
    }
    
    case 'UPDATE_QUANTITY': {
      const { id: cartItemId, quantity: newQuantity } = action.payload;
      
      if (newQuantity === 0) {
        const newItems = state.items.filter(item => 
          generateCartItemId(item.id, item.selectedOptions) !== cartItemId
        );
        const total = newItems.reduce((sum, item) => 
          sum + (item.finalPrice * item.quantity), 0
        );
        return { items: newItems, total };
      }
      
      const updatedItems = state.items.map(item => {
        const itemId = generateCartItemId(item.id, item.selectedOptions);
        return itemId === cartItemId
          ? { ...item, quantity: newQuantity }
          : item;
      });
      
      const total = updatedItems.reduce((sum, item) => 
        sum + (item.finalPrice * item.quantity), 0
      );
      return { items: updatedItems, total };
    }
    
    case 'CLEAR_CART':
      return { items: [], total: 0 };
      
    case 'LOAD_CART':
      return action.payload;
      
    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('rscofe-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    // TODO: Backend integration - sync cart with server
    // const syncCartWithServer = async () => {
    //   try {
    //     await api.updateCart({
    //       items: state.items,
    //       total: state.total,
    //       updatedAt: new Date().toISOString()
    //     });
    //   } catch (error) {
    //     console.error('Failed to sync cart with server:', error);
    //   }
    // };
    // syncCartWithServer();
    
    localStorage.setItem('rscofe-cart', JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Helper functions for components
export const getCartItemId = (productId: string, selectedOptions: SelectedOptions): string => {
  return generateCartItemId(productId, selectedOptions);
};