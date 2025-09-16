import React from 'react';
import { Book } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import StatusBadge from '../StatusBadge';
import { X, BookOpen, User, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

interface BookDetailProps {
  book: Book;
  onClose: () => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ book, onClose }) => {
  const { borrowers } = useLibrary();
  
  // Find borrower info if book is borrowed
  const borrower = book.borrowerId 
    ? borrowers.find(b => b.id === book.borrowerId)
    : null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">Book Details</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Book Cover */}
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="bg-gray-100 rounded-lg overflow-hidden h-[260px] flex items-center justify-center">
                {book.coverUrl ? (
                  <img 
                    src={book.coverUrl} 
                    alt={`Cover of ${book.title}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <BookOpen size={64} className="text-gray-400" />
                )}
              </div>
              
              <div className="mt-4 flex justify-center">
                <StatusBadge status={book.status} className="px-4 py-1 text-sm" />
              </div>
            </div>
            
            {/* Book Information */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-2">{book.title}</h2>
              <p className="text-gray-600 mb-4">by {book.author}</p>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-gray-500 w-28">ISBN:</span>
                  <span className="text-gray-900">{book.isbn}</span>
                </div>
                
                <div className="flex items-start">
                  <span className="text-gray-500 w-28">Genre:</span>
                  <span className="text-gray-900">{book.genre}</span>
                </div>
                
                <div className="flex items-start">
                  <span className="text-gray-500 w-28">Published:</span>
                  <span className="text-gray-900">{book.publishedYear || 'Unknown'}</span>
                </div>
                
                <div className="pt-3 border-t border-gray-100">
                  <h4 className="font-medium text-gray-800 mb-2">Current Status</h4>
                  
                  {book.status === 'available' ? (
                    <p className="text-green-600 flex items-center">
                      <BookOpen size={18} className="mr-2" />
                      Available for borrowing
                    </p>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <User size={18} className="text-gray-400 mr-2" />
                        <span className="text-gray-500 mr-2">Borrowed by:</span>
                        <span className="text-gray-900 font-medium">
                          {borrower?.name || 'Unknown'}
                        </span>
                      </div>
                      
                      {book.borrowDate && (
                        <div className="flex items-center">
                          <Calendar size={18} className="text-gray-400 mr-2" />
                          <span className="text-gray-500 mr-2">Borrowed on:</span>
                          <span className="text-gray-900">
                            {formatDate(book.borrowDate)}
                          </span>
                        </div>
                      )}
                      
                      {book.returnDate && (
                        <div className="flex items-center">
                          <Calendar size={18} className="text-gray-400 mr-2" />
                          <span className="text-gray-500 mr-2">Due date:</span>
                          <span className={`${book.status === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                            {formatDate(book.returnDate)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;