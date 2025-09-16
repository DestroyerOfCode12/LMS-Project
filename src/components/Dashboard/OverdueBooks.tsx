import React from 'react';
import { Book } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import { formatDate, daysUntilDue } from '../../utils/helpers';
import { AlertCircle } from 'lucide-react';

interface OverdueBooksProps {
  books: Book[];
  expanded?: boolean;
}

const OverdueBooks: React.FC<OverdueBooksProps> = ({ books, expanded = false }) => {
  const { borrowers } = useLibrary();
  
  const getBorrowerName = (borrowerId?: string) => {
    if (!borrowerId) return 'Unknown';
    const borrower = borrowers.find(b => b.id === borrowerId);
    return borrower ? borrower.name : 'Unknown';
  };
  
  if (books.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No overdue books to display
      </div>
    );
  }
  
  const displayBooks = expanded ? books : books.slice(0, 5);
  
  return (
    <div className="overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {displayBooks.map(book => (
          <li key={book.id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-md bg-red-100 flex items-center justify-center">
                  <AlertCircle size={20} className="text-red-600" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate">
                  {book.title}
                </p>
                <p className="text-sm text-gray-600">
                  Borrower: {getBorrowerName(book.borrowerId)}
                </p>
              </div>
              
              <div className="text-right">
                {book.returnDate && (
                  <p className="text-sm font-medium text-red-600">
                    Due: {formatDate(book.returnDate)}
                  </p>
                )}
                {book.returnDate && (
                  <p className="text-xs text-red-500">
                    {Math.abs(daysUntilDue(book.returnDate))} days overdue
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      
      {!expanded && books.length > 5 && (
        <div className="px-6 py-3 bg-gray-50 text-center text-sm text-gray-500">
          {books.length - 5} more overdue books
        </div>
      )}
    </div>
  );
};

export default OverdueBooks;