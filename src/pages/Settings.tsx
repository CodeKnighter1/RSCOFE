import React, { useState } from 'react';
import { Settings as SettingsIcon, Moon, Sun, Globe, Bell, Shield, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export const Settings: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState(true);

  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          icon: isDarkMode ? Moon : Sun,
          label: 'Dark Mode',
          value: isDarkMode,
          type: 'toggle',
          onChange: setIsDarkMode
        }
      ]
    },
    {
      title: 'Localization',
      items: [
        {
          icon: Globe,
          label: 'Language',
          value: language,
          type: 'select',
          options: [
            { value: 'en', label: 'English' },
            { value: 'uz', label: 'O\'zbek' },
            { value: 'ru', label: 'Русский' }
          ],
          onChange: setLanguage
        }
      ]
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          value: notifications,
          type: 'toggle',
          onChange: setNotifications
        }
      ]
    },
    {
      title: 'Legal',
      items: [
        {
          icon: Shield,
          label: 'Privacy Policy',
          type: 'link'
        },
        {
          icon: Info,
          label: 'Terms of Service',
          type: 'link'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 md:pt-6 md:pl-64 p-4 md:p-6 pb-20 md:pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <SettingsIcon className="w-7 h-7 text-gray-600" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Settings</h1>
          </div>

          <div className="space-y-6">
            {settingSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800">{section.title}</h2>
                </div>

                <div className="divide-y divide-gray-100">
                  {section.items.map((item, index) => {
                    const Icon = item.icon;
                    
                    return (
                      <div key={index} className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-gray-600" />
                          <span className="font-medium text-gray-800">{item.label}</span>
                        </div>

                        {item.type === 'toggle' && (
                          <motion.button
                            onClick={() => item.onChange && item.onChange(!item.value)}
                            className={`relative w-12 h-6 rounded-full transition-colors ${
                              item.value ? 'bg-green-600' : 'bg-gray-300'
                            }`}
                            whileTap={{ scale: 0.95 }}
                          >
                            <motion.div
                              className="absolute top-1 w-4 h-4 bg-white rounded-full"
                              animate={{ x: item.value ? 26 : 2 }}
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                          </motion.button>
                        )}

                        {item.type === 'select' && (
                          <select
                            value={item.value}
                            onChange={(e) => item.onChange && item.onChange(e.target.value)}
                            className="px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            {item.options?.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        )}

                        {item.type === 'link' && (
                          <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                            View
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}

            {/* App Version */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center py-4"
            >
              <p className="text-sm text-gray-500">RSCOFE App v1.0.0</p>
              <p className="text-xs text-gray-400 mt-1">Made with ❤️ for coffee lovers</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};