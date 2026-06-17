import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIncidentStore } from '../store/useIncidentStore';
import { Bell, X } from 'lucide-react';

export const NotificationCenter: React.FC = () => {
  const { notifications, removeNotification } = useIncidentStore();

  return (
    <div className="absolute top-4 right-4 z-50 flex flex-col gap-2 w-80">
      <AnimatePresence>
        {notifications.map((msg, index) => (
          <motion.div
            key={`${msg}-${index}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gray-900 border border-gray-700 shadow-lg rounded-lg p-3 flex items-start gap-3"
          >
            <Bell className="w-5 h-5 text-accentBlue flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-200 flex-1">{msg}</p>
            <button 
              onClick={() => removeNotification(index)}
              className="text-gray-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
