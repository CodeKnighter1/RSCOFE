import React, { useState } from 'react';
import { User, Edit2, Clock, Heart, LogOut, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface Order {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: 'completed' | 'pending' | 'cancelled';
}

const demoOrders: Order[] = [
  {
    id: '001',
    date: '2024-01-15',
    items: ['Cappuccino Supreme', 'Chocolate Croissant'],
    total: 53000,
    status: 'completed'
  },
  {
    id: '002',
    date: '2024-01-10',
    items: ['Latte Art Special', 'Green Tea Organic'],
    total: 60000,
    status: 'completed'
  },
  {
    id: '003',
    date: '2024-01-08',
    items: ['Coffee Bean Pack'],
    total: 120000,
    status: 'pending'
  }
];

export const Profile: React.FC = () => {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+998 90 123 45 67',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
  });

  const [isEditing, setIsEditing] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      minimumFractionDigits: 0,
    }).format(price).replace('UZS', 'so\'m');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 md:pt-6 md:pl-64 p-4 md:p-6 pb-20 md:pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <User className="w-7 h-7 text-blue-600" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Profile</h1>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <div className="text-center mb-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 mb-3"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>

              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span>My Favorites</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors text-red-600">
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>

            {/* Order History */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-6 h-6 text-gray-600" />
                <h3 className="text-xl font-semibold text-gray-800">Order History</h3>
              </div>

              <div className="space-y-4">
                {demoOrders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-800">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    
                    <div className="mb-2">
                      {order.items.map((item, i) => (
                        <p key={i} className="text-sm text-gray-600">• {item}</p>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800">{formatPrice(order.total)}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-current" />
                        <span className="text-sm text-gray-600">Rate Order</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};