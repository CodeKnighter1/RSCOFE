import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Heart, ShoppingBag, User, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'favorites', label: 'Favorites', icon: Heart, path: '/favorites' },
  { id: 'shop', label: 'Shop', icon: ShoppingBag, path: '/shop' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="hidden md:block fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 p-6 z-40"
    >
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path === '/' && location.pathname === '/home');
          
          return (
            <motion.div key={item.id}>
              <NavLink
                to={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
                style={{ textDecoration: 'none' }}
              >
                <motion.div 
                  className="flex items-center gap-3 w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              </NavLink>
            </motion.div>
          );
        })}
      </nav>
    </motion.aside>
  );
};