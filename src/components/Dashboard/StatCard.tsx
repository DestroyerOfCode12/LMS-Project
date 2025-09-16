import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  bgColor?: string;
  onClick?: () => void;
  isExpanded?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon,
  bgColor = 'bg-indigo-50',
  onClick,
  isExpanded = false
}) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -5 }}
      className={`p-6 rounded-2xl shadow-lg border border-gray-100/50 ${bgColor} backdrop-blur-sm transition-all duration-300 cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            {onClick && (
              <span className="text-gray-400">
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            )}
          </div>
          <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            {value}
          </p>
        </div>
        <div className="p-4 rounded-full bg-white/90 shadow-md ml-4">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;