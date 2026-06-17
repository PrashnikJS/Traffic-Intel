import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  colorClass: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, colorClass }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel p-4 rounded-xl border-l-4 ${colorClass} flex items-center justify-between`}
    >
      <div>
        <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
      <div className={`text-3xl ${colorClass.replace('border-', 'text-')}`}>
        {icon}
      </div>
    </motion.div>
  );
};
