import React from 'react';
import { motion } from 'framer-motion';

interface GenreDistributionProps {
  distribution: Record<string, number>;
}

const GenreDistribution: React.FC<GenreDistributionProps> = ({ distribution }) => {
  const total = Object.values(distribution).reduce((sum, count) => sum + count, 0);
  const sortedGenres = Object.entries(distribution)
    .sort(([, a], [, b]) => b - a);

  return (
    <div className="space-y-4">
      {sortedGenres.map(([genre, count], index) => {
        const percentage = (count / total) * 100;
        return (
          <div key={genre} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-gray-700">{genre}</span>
              <span className="text-gray-500">{count} books ({percentage.toFixed(1)}%)</span>
            </div>
            <motion.div 
              className="h-2 bg-gray-100 rounded-full overflow-hidden"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};

export default GenreDistribution;