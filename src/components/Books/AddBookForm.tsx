import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { Book } from '../../types';
import BarcodeScanner from './BarcodeScanner';
import { fetchBookDetails } from '../../utils/bookApi';
import { Scan, Loader2 } from 'lucide-react';

interface AddBookFormProps {
  onClose: () => void;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ onClose }) => {
  const { addBook } = useLibrary();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    isbn: '',
    publishedYear: new Date().getFullYear(),
    coverUrl: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showScanner, setShowScanner] = useState(false);
  const [isLoadingBookData, setIsLoadingBookData] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
  
  const handleBarcodeScanned = async (barcode: string) => {
    setIsLoadingBookData(true);
    
    try {
      const bookDetails = await fetchBookDetails(barcode);
      
      if (bookDetails) {
        setFormData(prev => ({
          ...prev,
          title: bookDetails.title,
          author: bookDetails.author,
          isbn: bookDetails.isbn,
          publishedYear: bookDetails.publishedYear,
          coverUrl: bookDetails.coverUrl || '',
          // Try to determine genre from title/author if possible, otherwise keep current
          genre: prev.genre || 'Fiction' // Default fallback
        }));
        
        // Clear any existing errors for populated fields
        setErrors(prev => {
          const newErrors = { ...prev };
          if (bookDetails.title) delete newErrors.title;
          if (bookDetails.author) delete newErrors.author;
          if (bookDetails.isbn) delete newErrors.isbn;
          return newErrors;
        });
      } else {
        // Book not found, but still populate the ISBN
        setFormData(prev => ({ ...prev, isbn: barcode }));
        alert('Book details not found for this barcode. Please fill in the information manually.');
      }
    } catch (error) {
      console.error('Error fetching book details:', error);
      alert('Error fetching book details. Please try again or fill in manually.');
    } finally {
      setIsLoadingBookData(false);
    }
  };
  
  const validateISBN = (isbn: string): boolean => {
    // Remove hyphens and spaces
    const cleanISBN = isbn.replace(/[-\s]/g, '');
    
    // Check for ISBN-13
    if (cleanISBN.length === 13) {
      if (!/^\d{13}$/.test(cleanISBN)) return false;
      
      // Calculate ISBN-13 checksum
      let sum = 0;
      for (let i = 0; i < 12; i++) {
        sum += parseInt(cleanISBN[i]) * (i % 2 === 0 ? 1 : 3);
      }
      const checkDigit = (10 - (sum % 10)) % 10;
      return checkDigit === parseInt(cleanISBN[12]);
    }
    
    // Check for ISBN-10
    if (cleanISBN.length === 10) {
      if (!/^\d{9}[\dX]$/i.test(cleanISBN)) return false;
      
      // Calculate ISBN-10 checksum
      let sum = 0;
      for (let i = 0; i < 9; i++) {
        sum += parseInt(cleanISBN[i]) * (10 - i);
      }
      const lastChar = cleanISBN[9].toUpperCase();
      const checkDigit = lastChar === 'X' ? 10 : parseInt(lastChar);
      sum += checkDigit;
      
      return sum % 11 === 0;
    }
    
    return false;
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.genre.trim()) newErrors.genre = 'Genre is required';
    if (!formData.isbn.trim()) newErrors.isbn = 'ISBN is required';
    
    // ISBN validation
    if (formData.isbn && !validateISBN(formData.isbn)) {
      newErrors.isbn = 'Invalid ISBN format. Must be a valid ISBN-10 or ISBN-13';
    }
    
    // Year validation
    const year = Number(formData.publishedYear);
    if (isNaN(year) || year < 1000 || year > new Date().getFullYear()) {
      newErrors.publishedYear = 'Invalid publication year';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const newBook: Omit<Book, 'id' | 'status'> = {
      ...formData,
      publishedYear: Number(formData.publishedYear),
      status: 'available'
    };
    
    addBook(newBook);
    onClose();
  };
  
  // Common genres for selection
  const commonGenres = [
    'Fiction', 'Non-Fiction', 'Fantasy', 'Science Fiction', 'Mystery', 
    'Thriller', 'Romance', 'Biography', 'History', 'Science', 'Poetry',
    'Self-Help', 'Business', 'Children', 'Young Adult', 'Horror', 'Classic'
  ];
  
  return (
    <>
    <form onSubmit={handleSubmit} className="p-6">
      {/* Barcode Scanner Button */}
      <div className="mb-4 flex justify-center">
        <button
          type="button"
          onClick={() => setShowScanner(true)}
          disabled={isLoadingBookData}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoadingBookData ? (
            <>
              <Loader2 size={18} className="mr-2 animate-spin" />
              Loading book details...
            </>
          ) : (
            <>
              <Scan size={18} className="mr-2" />
              Scan Barcode
            </>
          )}
        </button>
      </div>
      
      {isLoadingBookData && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="flex items-center">
            <Loader2 size={16} className="mr-2 animate-spin text-blue-600" />
            <p className="text-sm text-blue-800">Fetching book details from barcode...</p>
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Book Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
        </div>
        
        {/* Author */}
        <div>
          <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
            Author <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.author ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.author && <p className="mt-1 text-sm text-red-500">{errors.author}</p>}
        </div>
        
        {/* Genre */}
        <div>
          <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-1">
            Genre <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="genre"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            list="genres"
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.genre ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          <datalist id="genres">
            {commonGenres.map(genre => (
              <option key={genre} value={genre} />
            ))}
          </datalist>
          {errors.genre && <p className="mt-1 text-sm text-red-500">{errors.genre}</p>}
        </div>
        
        {/* ISBN */}
        <div>
          <label htmlFor="isbn" className="block text-sm font-medium text-gray-700 mb-1">
            ISBN <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="ISBN-10 or ISBN-13 (with or without hyphens)"
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.isbn ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.isbn && <p className="mt-1 text-sm text-red-500">{errors.isbn}</p>}
          <p className="mt-1 text-xs text-gray-500">
            Example: 0-7475-3269-9 (ISBN-10) or 978-0-7475-3269-9 (ISBN-13)
          </p>
        </div>
        
        {/* Published Year */}
        <div>
          <label htmlFor="publishedYear" className="block text-sm font-medium text-gray-700 mb-1">
            Publication Year
          </label>
          <input
            type="number"
            id="publishedYear"
            name="publishedYear"
            value={formData.publishedYear}
            onChange={handleChange}
            min="1000"
            max={new Date().getFullYear()}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.publishedYear ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.publishedYear && <p className="mt-1 text-sm text-red-500">{errors.publishedYear}</p>}
        </div>
        
        {/* Cover URL */}
        <div>
          <label htmlFor="coverUrl" className="block text-sm font-medium text-gray-700 mb-1">
            Cover Image URL
          </label>
          <input
            type="url"
            id="coverUrl"
            name="coverUrl"
            value={formData.coverUrl}
            onChange={handleChange}
            placeholder="https://example.com/book-cover.jpg"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">Optional. Enter a URL for the book cover image.</p>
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
          Add Book
        </button>
      </div>
    </form>
    
    <BarcodeScanner
      isOpen={showScanner}
      onScan={handleBarcodeScanned}
      onClose={() => setShowScanner(false)}
    />
    </>
  );
};

export default AddBookForm;