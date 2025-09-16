import React, { useState } from 'react';
import { Borrower } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import { Mail, Phone, BookOpen, Trash2, Edit } from 'lucide-react';
import EditBorrowerForm from './EditBorrowerForm';

interface BorrowerCardProps {
  borrower: Borrower;
}

const BorrowerCard: React.FC<BorrowerCardProps> = ({ borrower }) => {
  const { books, deleteBorrower } = useLibrary();
  const [showEditForm, setShowEditForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  
  const borrowedBooks = books.filter(book => 
    book.borrowerId === borrower.id && book.status !== 'available'
  );
  
  const handleDelete = () => {
    if (confirmDelete) {
      deleteBorrower(borrower.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };
  
  const canDelete = borrowedBooks.length === 0;
  
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 transition-all duration-200 hover:shadow-md">
      <div className="p-5">
        <h3 className="font-semibold text-gray-800 text-lg mb-2">{borrower.name}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Mail size={16} className="mr-2 text-gray-400" />
            <a href={`mailto:${borrower.email}`} className="hover:text-blue-600">
              {borrower.email}
            </a>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Phone size={16} className="mr-2 text-gray-400" />
            <a href={`tel:${borrower.phone}`} className="hover:text-blue-600">
              {borrower.phone}
            </a>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Borrowed Books</span>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {borrowedBooks.length}
            </span>
          </div>
          
          {borrowedBooks.length > 0 ? (
            <ul className="text-sm text-gray-600 space-y-1">
              {borrowedBooks.slice(0, 3).map(book => (
                <li key={book.id} className="flex items-start">
                  <BookOpen size={14} className="mr-1 mt-1 flex-shrink-0 text-gray-400" />
                  <span className="truncate">{book.title}</span>
                </li>
              ))}
              {borrowedBooks.length > 3 && (
                <li className="text-gray-500 text-xs italic">
                  + {borrowedBooks.length - 3} more book(s)
                </li>
              )}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 italic">No books currently borrowed</p>
          )}
        </div>
      </div>
      
      <div className="border-t border-gray-100 p-3 bg-gray-50 flex justify-between">
        <button 
          onClick={() => setShowEditForm(true)}
          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
        >
          <Edit size={16} className="mr-1" />
          Edit
        </button>
        
        <button 
          onClick={handleDelete}
          className={`text-sm flex items-center ${
            canDelete 
              ? confirmDelete ? 'text-red-600' : 'text-gray-500 hover:text-red-600' 
              : 'text-gray-400 cursor-not-allowed'
          }`}
          disabled={!canDelete}
          title={!canDelete ? "Can't delete borrower with active borrows" : ""}
        >
          <Trash2 size={16} className="mr-1" />
          {confirmDelete ? 'Confirm' : 'Delete'}
        </button>
      </div>
      
      {showEditForm && (
        <EditBorrowerForm 
          borrower={borrower}
          onClose={() => setShowEditForm(false)} 
        />
      )}
    </div>
  );
};

export default BorrowerCard;