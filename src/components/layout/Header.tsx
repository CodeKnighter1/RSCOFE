import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Bell, Coffee } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

interface HeaderProps {
  onCartClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { state } = useCart();
  const navigate = useNavigate();
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCartClick = () => {
    navigate('/shop');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <motion.header
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-3 md:hidden"
    >
      <div className="flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleLogoClick}
          whileTap={{ scale: 0.95 }}
        >
          <Coffee className="w-8 h-8 text-amber-700" />
          <span className="text-xl font-bold text-gray-800">RSCOFE</span>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          
          <motion.button 
            onClick={handleCartClick}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart className="w-5 h-5 text-gray-600" />
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
              >
                {itemCount > 99 ? '99+' : itemCount}
              </motion.span>
            )}
          </motion.button>
          
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </motion.header>
  );
};