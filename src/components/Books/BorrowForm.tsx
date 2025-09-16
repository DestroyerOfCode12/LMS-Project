import React, { useState } from 'react';
import { Book } from '../../types';
import { useLibrary } from '../../context/LibraryContext';
import { X, Search, User, Mail, Phone } from 'lucide-react';

interface BorrowFormProps {
  book: Book;
  onClose: () => void;
}

const BorrowForm: React.FC<BorrowFormProps> = ({ book, onClose }) => {
  const { borrowers, borrowBook } = useLibrary();
  
  const [formData, setFormData] = useState({
    borrowerId: '',
    borrowerName: '',
    dueDate: ''
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedBorrower, setSelectedBorrower] = useState<any>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowDropdown(value.length > 0);
    
    // Clear selection if search term changes
    if (selectedBorrower && !selectedBorrower.name.toLowerCase().includes(value.toLowerCase())) {
      setSelectedBorrower(null);
      setFormData(prev => ({ ...prev, borrowerId: '', borrowerName: '' }));
    }
    
    // Clear error when field is edited
    if (errors.borrowerId) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.borrowerId;
        return newErrors;
      });
    }
  };
  
  const handleBorrowerSelect = (borrower: any) => {
    setSelectedBorrower(borrower);
    setSearchTerm(borrower.name);
    setFormData(prev => ({ 
      ...prev, 
      borrowerId: borrower.id,
      borrowerName: borrower.name 
    }));
    setShowDropdown(false);
    
    // Clear error when borrower is selected
    if (errors.borrowerId) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.borrowerId;
        return newErrors;
      });
    }
  };
  
  // Filter borrowers based on search term
  const filteredBorrowers = borrowers.filter(borrower => {
    const searchLower = searchTerm.toLowerCase();
    return (
      borrower.name.toLowerCase().includes(searchLower) ||
      borrower.email.toLowerCase().includes(searchLower) ||
      borrower.phone.toLowerCase().includes(searchLower)
    );
  }).slice(0, 10); // Limit to 10 results for performance
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.borrowerId) newErrors.borrowerId = 'Please select a borrower';
    if (!formData.dueDate) newErrors.dueDate = 'Please select a due date';
    
    // Validate that due date is in the future
    if (formData.dueDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(formData.dueDate);
      
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date must be in the future';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    borrowBook(book.id, formData.borrowerId, formData.dueDate);
    onClose();
  };
  
  // Get default due date (2 weeks from today)
  const getDefaultDueDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date.toISOString().split('T')[0];
  };
  
  // Set default due date if not set
  if (!formData.dueDate) {
    setFormData(prev => ({ ...prev, dueDate: getDefaultDueDate() }));
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">Borrow Book</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <h4 className="font-medium text-gray-800 mb-2">Book Information</h4>
            <p className="text-gray-700">
              Title: <span className="font-medium">{book.title}</span>
            </p>
            <p className="text-gray-700">
              Author: <span className="font-medium">{book.author}</span>
            </p>
          </div>
          
          <div className="space-y-4">
            {/* Borrower Search */}
            <div>
              <label htmlFor="borrowerSearch" className="block text-sm font-medium text-gray-700 mb-1">
                Select Borrower <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="flex items-center border rounded-md px-3 py-2 bg-white">
                  <Search size={18} className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    id="borrowerSearch"
                    placeholder="Search borrowers by name, email, or phone..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    onFocus={() => setShowDropdown(searchTerm.length > 0)}
                    className={`w-full focus:outline-none ${
                      errors.borrowerId ? 'border-red-500' : ''
                    }`}
                  />
                  {selectedBorrower && (
                    <div className="ml-2 flex items-center text-green-600">
                      <User size={16} />
                    </div>
                  )}
                </div>
                
                {/* Dropdown Results */}
                {showDropdown && filteredBorrowers.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredBorrowers.map(borrower => (
                      <div
                        key={borrower.id}
                        className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => handleBorrowerSelect(borrower)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">{borrower.name}</p>
                            <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                              <div className="flex items-center">
                                <Mail size={14} className="mr-1 text-gray-400" />
                                <span>{borrower.email}</span>
                              </div>
                              <div className="flex items-center">
                                <Phone size={14} className="mr-1 text-gray-400" />
                                <span>{borrower.phone}</span>
                              </div>
                            </div>
                          </div>
                          <div className="ml-4">
                            <User size={20} className="text-gray-400" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* No Results Message */}
                {showDropdown && searchTerm && filteredBorrowers.length === 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-4 text-center text-gray-500">
                    No borrowers found matching "{searchTerm}"
                  </div>
                )}
              </div>
              {errors.borrowerId && <p className="mt-1 text-sm text-red-500">{errors.borrowerId}</p>}
              
              {/* Selected Borrower Info */}
              {selectedBorrower && (
                <div className="mt-2 p-3 bg-blue-50 rounded-md">
                  <p className="text-sm font-medium text-blue-800">Selected Borrower:</p>
                  <p className="text-sm text-blue-700">{selectedBorrower.name}</p>
                  <p className="text-xs text-blue-600">{selectedBorrower.email} • {selectedBorrower.phone}</p>
                </div>
              )}
            </div>
            
            {/* Due Date */}
            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                Due Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.dueDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.dueDate && <p className="mt-1 text-sm text-red-500">{errors.dueDate}</p>}
            </div>
          </div>
          
          {/* Form Buttons */}
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Confirm Borrow
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BorrowForm;