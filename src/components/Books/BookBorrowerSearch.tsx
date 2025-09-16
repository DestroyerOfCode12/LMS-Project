import React, { useState, useMemo } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { Search, X, User, Calendar, Clock, CheckCircle } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import StatusBadge from '../StatusBadge';

interface BookBorrowerSearchProps {
  onClose: () => void;
}

const BookBorrowerSearch: React.FC<BookBorrowerSearchProps> = ({ onClose }) => {
  const { books, borrowers, transactions } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  // Filter books based on search term
  const filteredBooks = useMemo(() => {
    if (!searchTerm.trim()) return [];
    
    const term = searchTerm.toLowerCase();
    return books.filter(book => 
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.isbn.toLowerCase().includes(term)
    ).slice(0, 10); // Limit to 10 results for performance
  }, [books, searchTerm]);

  // Get borrowing history for selected book
  const bookBorrowingHistory = useMemo(() => {
    if (!selectedBookId) return [];
    
    const bookTransactions = transactions
      .filter(transaction => transaction.bookId === selectedBookId)
      .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime());

    return bookTransactions.map(transaction => {
      const borrower = borrowers.find(b => b.id === transaction.borrowerId);
      return {
        ...transaction,
        borrowerName: borrower?.name || 'Unknown Borrower',
        borrowerEmail: borrower?.email || '',
        borrowerPhone: borrower?.phone || ''
      };
    });
  }, [selectedBookId, transactions, borrowers]);

  const selectedBook = selectedBookId ? books.find(b => b.id === selectedBookId) : null;

  const handleBookSelect = (bookId: string) => {
    setSelectedBookId(bookId);
  };

  const clearSelection = () => {
    setSelectedBookId(null);
    setSearchTerm('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">
            Book Borrowing History Search
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Search Input */}
          <div className="mb-6">
            <div className="flex items-center border rounded-md px-3 py-2 bg-white shadow-sm">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search by book title, author, or ISBN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full focus:outline-none"
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-gray-400 hover:text-gray-600 ml-2"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Search Results */}
          {searchTerm && !selectedBookId && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                Search Results ({filteredBooks.length})
              </h4>
              <div className="max-h-60 overflow-y-auto border rounded-md">
                {filteredBooks.length > 0 ? (
                  <ul className="divide-y divide-gray-200">
                    {filteredBooks.map(book => (
                      <li 
                        key={book.id}
                        className="p-3 hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                        onClick={() => handleBookSelect(book.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">{book.title}</p>
                            <p className="text-sm text-gray-600">by {book.author}</p>
                            <p className="text-xs text-gray-500">ISBN: {book.isbn}</p>
                          </div>
                          <div className="ml-4">
                            <StatusBadge status={book.status} />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-6 text-center text-gray-500">
                    No books found matching your search
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Selected Book and Borrowing History */}
          {selectedBook && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-800">
                    Borrowing History for "{selectedBook.title}"
                  </h4>
                  <p className="text-sm text-gray-600">by {selectedBook.author}</p>
                </div>
                <button
                  onClick={clearSelection}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                >
                  <Search size={16} className="mr-1" />
                  New Search
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg overflow-hidden">
                {bookBorrowingHistory.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Borrower
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Contact
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Borrow Date
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Due Date
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Return Date
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {bookBorrowingHistory.map(record => (
                          <tr key={record.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-8 w-8">
                                  <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                                    <User size={16} className="text-indigo-600" />
                                  </div>
                                </div>
                                <div className="ml-3">
                                  <p className="text-sm font-medium text-gray-900">
                                    {record.borrowerName}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{record.borrowerEmail}</div>
                              <div className="text-sm text-gray-500">{record.borrowerPhone}</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center text-sm text-gray-900">
                                <Calendar size={14} className="mr-1 text-gray-400" />
                                {formatDate(record.borrowDate)}
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className={`flex items-center text-sm ${
                                record.status === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-900'
                              }`}>
                                <Clock size={14} className="mr-1 text-gray-400" />
                                {formatDate(record.dueDate)}
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              {record.returnDate ? (
                                <div className="flex items-center text-sm text-gray-900">
                                  <CheckCircle size={14} className="mr-1 text-green-500" />
                                  {formatDate(record.returnDate)}
                                </div>
                              ) : (
                                <span className="text-sm text-gray-400">Not returned</span>
                              )}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <StatusBadge status={record.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    <User size={48} className="mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium mb-2">No Borrowing History</p>
                    <p className="text-sm">This book has never been borrowed.</p>
                  </div>
                )}
              </div>

              {/* Summary Stats */}
              {bookBorrowingHistory.length > 0 && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      {bookBorrowingHistory.length}
                    </p>
                    <p className="text-sm text-blue-800">Total Borrows</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {bookBorrowingHistory.filter(r => r.status === 'returned').length}
                    </p>
                    <p className="text-sm text-green-800">Returned</p>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-amber-600">
                      {bookBorrowingHistory.filter(r => r.status === 'active' || r.status === 'overdue').length}
                    </p>
                    <p className="text-sm text-amber-800">Currently Out</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookBorrowerSearch;