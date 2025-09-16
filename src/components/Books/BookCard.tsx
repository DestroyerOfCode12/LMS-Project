import React, { useState } from 'react';
import { Book } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import StatusBadge from '../StatusBadge';
import BookDetail from './BookDetail';
import BorrowForm from './BorrowForm';
import EditBookForm from './EditBookForm';
import { Info, BookOpen, Trash2, Edit } from 'lucide-react';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { deleteBook } = useLibrary();
  const [showDetail, setShowDetail] = useState(false);
  const [showBorrowForm, setShowBorrowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  
  const truncateTitle = (title: string, maxLength = 50) => {
    return title.length > maxLength ? `${title.substring(0, maxLength)}...` : title;
  };
  
  const handleDelete = () => {
    if (confirmDelete) {
      deleteBook(book.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 transition-all duration-200 hover:shadow-md">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {book.coverUrl ? (
          <img 
            src={book.coverUrl} 
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <BookOpen size={48} className="text-gray-400" />
          </div>
        )}
        <div className="absolute top-2 right-2">
          <StatusBadge status={book.status} />
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-1" title={book.title}>
          {truncateTitle(book.title, 30)}
        </h3>
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {book.genre}
          </span>
          <span className="text-xs text-gray-500">
            ISBN: {book.isbn.substring(book.isbn.length - 4)}
          </span>
        </div>
      </div>
      
      <div className="border-t border-gray-100 p-3 bg-gray-50 flex justify-between">
        <button 
          onClick={() => setShowDetail(true)}
          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
        >
          <Info size={16} className="mr-1" />
          Details
        </button>
        
        <button 
          onClick={() => setShowEditForm(true)}
          className="text-sm text-purple-600 hover:text-purple-800 flex items-center"
        >
          <Edit size={16} className="mr-1" />
          Edit
        </button>
        
        {book.status === 'available' && (
          <button 
            onClick={() => setShowBorrowForm(true)}
            className="text-sm text-green-600 hover:text-green-800 flex items-center"
          >
            <BookOpen size={16} className="mr-1" />
            Borrow
          </button>
        )}
        
        <button 
          onClick={handleDelete}
          className={`text-sm ${confirmDelete ? 'text-red-600' : 'text-gray-500 hover:text-red-600'} flex items-center`}
          disabled={book.status !== 'available'}
          title={book.status !== 'available' ? "Can't delete borrowed books" : ""}
        >
          <Trash2 size={16} className="mr-1" />
          {confirmDelete ? 'Confirm' : 'Delete'}
        </button>
      </div>
      
      {showDetail && (
        <BookDetail book={book} onClose={() => setShowDetail(false)} />
      )}
      
      {showBorrowForm && (
        <BorrowForm book={book} onClose={() => setShowBorrowForm(false)} />
      )}

      {showEditForm && (
        <EditBookForm book={book} onClose={() => setShowEditForm(false)} />
      )}
    </div>
  );
};

export default BookCard;