import React from 'react';

interface StatusBadgeProps {
  status: 'available' | 'borrowed' | 'overdue' | 'active' | 'returned';
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  let colorClasses = '';
  
  switch (status) {
    case 'available':
      colorClasses = 'bg-green-100 text-green-800';
      break;
    case 'borrowed':
    case 'active':
      colorClasses = 'bg-blue-100 text-blue-800';
      break;
    case 'overdue':
      colorClasses = 'bg-red-100 text-red-800';
      break;
    case 'returned':
      colorClasses = 'bg-gray-100 text-gray-800';
      break;
    default:
      colorClasses = 'bg-gray-100 text-gray-800';
  }
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${colorClasses} ${className}`}>
      {status}
    </span>
  );
};

export default StatusBadge;