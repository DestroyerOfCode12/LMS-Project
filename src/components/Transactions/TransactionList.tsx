import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { Search, Filter, CheckCircle } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import StatusBadge from '../StatusBadge';

const TransactionList: React.FC = () => {
  const { books, borrowers, transactions, returnBook } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Helper function to get book title by ID
  const getBookTitle = (bookId: string) => {
    const book = books.find(book => book.id === bookId);
    return book ? book.title : 'Unknown Book';
  };
  
  // Helper function to get borrower name by ID
  const getBorrowerName = (borrowerId: string) => {
    const borrower = borrowers.find(borrower => borrower.id === borrowerId);
    return borrower ? borrower.name : 'Unknown Borrower';
  };
  
  // Apply filters to transactions
  const filteredTransactions = transactions.filter(transaction => {
    // Status filter
    if (statusFilter !== 'all' && transaction.status !== statusFilter) {
      return false;
    }
    
    // Search term
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      const bookTitle = getBookTitle(transaction.bookId).toLowerCase();
      const borrowerName = getBorrowerName(transaction.borrowerId).toLowerCase();
      
      return (
        bookTitle.includes(lowerSearchTerm) ||
        borrowerName.includes(lowerSearchTerm)
      );
    }
    
    return true;
  });
  
  // Sort transactions by borrow date (newest first)
  const sortedTransactions = [...filteredTransactions].sort((a, b) => 
    new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime()
  );
  
  // Handle book return
  const handleReturn = (transactionId: string) => {
    returnBook(transactionId);
  };
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Transactions</h2>
        <p className="text-gray-600">Manage book checkouts and returns</p>
      </div>
      
      {/* Filters and Search */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-3">
            <div className="flex items-center border rounded-md px-3 py-2 bg-white">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search by book title or borrower name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full focus:outline-none"
              />
            </div>
          </div>
          
          {/* Status Filter */}
          <div>
            <div className="flex items-center">
              <Filter size={18} className="text-gray-400 mr-2" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border-0 focus:ring-0 py-2 pl-2 pr-7 text-gray-700 rounded-md focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="returned">Returned</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Display number of transactions found */}
      <div className="mb-4 text-sm text-gray-600">
        {sortedTransactions.length} {sortedTransactions.length === 1 ? 'transaction' : 'transactions'} found
      </div>
      
      {/* Transactions Table */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Book
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Borrower
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Borrowed Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Due Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedTransactions.map(transaction => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {getBookTitle(transaction.bookId)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {getBorrowerName(transaction.borrowerId)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {formatDate(transaction.borrowDate)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm ${transaction.status === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                    {formatDate(transaction.dueDate)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={transaction.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {transaction.status === 'active' || transaction.status === 'overdue' ? (
                    <button
                      onClick={() => handleReturn(transaction.id)}
                      className="text-green-600 hover:text-green-900 flex items-center"
                    >
                      <CheckCircle size={16} className="mr-1" />
                      Return
                    </button>
                  ) : (
                    <span className="text-gray-400">
                      {transaction.returnDate ? formatDate(transaction.returnDate) : 'Returned'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            
            {sortedTransactions.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No transactions found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;