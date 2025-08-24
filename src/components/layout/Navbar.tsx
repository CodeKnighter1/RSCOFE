import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Globe, Coffee } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

interface NavbarProps {
  onCartClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartClick }) => {
  const { state } = useCart();
  const navigate = useNavigate();
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCartClick = () => {
    navigate('/shop');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-4 items-center justify-between"
    >
      <motion.div 
        className="flex items-center gap-2 cursor-pointer"
        onClick={handleLogoClick}
        whileTap={{ scale: 0.95 }}
      >
        <Coffee className="w-8 h-8 text-amber-700" />
        <span className="text-2xl font-bold text-gray-800">RSCOFE</span>
      </motion.div>

      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search coffee, tea, desserts..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <Globe className="w-4 h-4" />
          EN
        </button>
        
        <motion.button 
          onClick={handleCartClick}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
          whileTap={{ scale: 0.95 }}
        >
          <ShoppingCart className="w-6 h-6 text-gray-600" />
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-medium"
            >
              {itemCount > 99 ? '99+' : itemCount}
            </motion.span>
          )}
        </motion.button>
        
        <motion.button 
          onClick={handleProfileClick}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          whileTap={{ scale: 0.95 }}
        >
          <User className="w-6 h-6 text-gray-600" />
        </motion.button>
      </div>
    </motion.nav>
  );
};