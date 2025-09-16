import React from 'react';
import { BorrowTransaction } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import { formatDate } from '../../utils/helpers';
import StatusBadge from '../StatusBadge';

interface RecentActivitiesProps {
  transactions: BorrowTransaction[];
  expanded?: boolean;
}

const RecentActivities: React.FC<RecentActivitiesProps> = ({ transactions, expanded = false }) => {
  const { books, borrowers } = useLibrary();
  
  const getBookTitle = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    return book ? book.title : 'Unknown Book';
  };
  
  const getBorrowerName = (borrowerId: string) => {
    const borrower = borrowers.find(b => b.id === borrowerId);
    return borrower ? borrower.name : 'Unknown Borrower';
  };
  
  if (transactions.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No recent activities to display
      </div>
    );
  }
  
  const displayTransactions = expanded ? transactions : transactions.slice(0, 5);
  
  return (
    <div className="overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {displayTransactions.map(transaction => (
          <li key={transaction.id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">
                  {getBookTitle(transaction.bookId)}
                </p>
                <p className="text-sm text-gray-600">
                  Borrower: {getBorrowerName(transaction.borrowerId)}
                </p>
                <div className="flex items-center mt-1 space-x-2">
                  <span className="text-xs text-gray-500">
                    {formatDate(transaction.borrowDate)}
                  </span>
                  <StatusBadge status={transaction.status} />
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  Due: {formatDate(transaction.dueDate)}
                </p>
                {transaction.returnDate && (
                  <p className="text-xs text-gray-500">
                    Returned: {formatDate(transaction.returnDate)}
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      
      {!expanded && transactions.length > 5 && (
        <div className="px-6 py-3 bg-gray-50 text-center text-sm text-gray-500">
          {transactions.length - 5} more activities
        </div>
      )}
    </div>
  );
};

export default RecentActivities;