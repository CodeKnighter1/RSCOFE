import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Heart, ShoppingBag, User, Settings } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

export const BottomNav: React.FC = () => {
  const { state } = useCart();
  const location = useLocation();
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'favorites', icon: Heart, label: 'Favorites', path: '/favorites' },
    { id: 'shop', icon: ShoppingBag, label: 'Shop', path: '/shop' },
    { id: 'profile', icon: User, label: 'Profile', path: '/profile' },
    { id: 'settings', icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50"
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path === '/' && location.pathname === '/home');
          
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className="flex flex-col items-center py-2 px-3 relative"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                className={`flex flex-col items-center ${
                  isActive ? 'text-green-600' : 'text-gray-500'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.id === 'shop' && itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium"
                    >
                      {itemCount > 99 ? '99+' : itemCount}
                    </motion.span>
                  )}
                </div>
                <span className="text-xs mt-1">{item.label}</span>
              </motion.div>
            </NavLink>
          );
        })}
      </div>
    </motion.div>
  );
};