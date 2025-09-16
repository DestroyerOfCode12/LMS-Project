import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, RefreshCw } from 'lucide-react';

interface BorrowerActivity {
  name: string;
  activeBooks: number;
  totalTransactions: number;
}

interface BorrowerStatsProps {
  borrowerActivity: BorrowerActivity[];
}

const BorrowerStats: React.FC<BorrowerStatsProps> = ({ borrowerActivity }) => {
  return (
    <div className="space-y-4">
      {borrowerActivity.slice(0, 5).map((borrower, index) => (
        <motion.div
          key={borrower.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gray-50 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">{borrower.name}</h4>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <BookOpen size={16} className="mr-1 text-indigo-500" />
                  <span>{borrower.activeBooks} active</span>
                </div>
                <div className="flex items-center">
                  <RefreshCw size={16} className="mr-1 text-purple-500" />
                  <span>{borrower.totalTransactions} total</span>
                </div>
              </div>
            </div>
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
              <span className="text-lg font-semibold text-indigo-600">
                {index + 1}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default BorrowerStats;