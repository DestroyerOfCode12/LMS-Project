import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { filterBooks, getUniqueGenres } from '../../utils/helpers';
import BookCard from './BookCard';
import AddBookForm from './AddBookForm';
import ImportModal from '../ImportModal';
import { Plus, Search, Filter, Upload, Users } from 'lucide-react';
import BookBorrowerSearch from './BookBorrowerSearch';

const BookList: React.FC = () => {
  const { books, fetchBooks } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [genreFilter, setGenreFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [showBorrowerSearch, setShowBorrowerSearch] = useState(false);
  
  // Get all unique genres from the books
  const genres = getUniqueGenres(books);
  
  // Apply filters to books
  const filteredBooks = filterBooks(books, searchTerm, {
    status: statusFilter === 'all' ? undefined : statusFilter,
    genre: genreFilter === 'all' ? undefined : genreFilter
  });
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Books</h2>
          <p className="text-gray-600">Manage your book collection</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
          >
            <Plus size={18} className="mr-2" />
            Add Book
          </button>
          
          <button
            onClick={() => setShowImport(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Upload size={18} className="mr-2" />
            Import
          </button>
          
          <button
            onClick={() => setShowBorrowerSearch(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Users size={18} className="mr-2" />
            Search History
          </button>
        </div>
      </div>
      
      {/* Filters and Search */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="flex items-center border rounded-md px-3 py-2 bg-white">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search by title, author, or ISBN..."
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
                <option value="available">Available</option>
                <option value="borrowed">Borrowed</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
          
          {/* Genre Filter */}
          <div>
            <div className="flex items-center">
              <Filter size={18} className="text-gray-400 mr-2" />
              <select
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value)}
                className="w-full border-0 focus:ring-0 py-2 pl-2 pr-7 text-gray-700 rounded-md focus:outline-none"
              >
                <option value="all">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Display number of books found */}
      <div className="mb-4 text-sm text-gray-600">
        {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found
      </div>
      
      {/* Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
        
        {filteredBooks.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            No books found matching your criteria
          </div>
        )}
      </div>
      
      {/* Add Book Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-800">Add New Book</h3>
            </div>
            
            <AddBookForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImport && (
        <ImportModal
          type="books"
          onClose={() => setShowImport(false)}
          onSuccess={() => {
            setShowImport(false);
            fetchBooks();
          }}
        />
      )}

      {/* Book Borrower Search Modal */}
      {showBorrowerSearch && (
        <BookBorrowerSearch onClose={() => setShowBorrowerSearch(false)} />
      )}
    </div>
  );
};

export default BookList;