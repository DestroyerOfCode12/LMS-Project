/**
 * Utility Helper Functions
 * 
 * This file contains various utility functions used throughout the Library Management System
 * for data manipulation, formatting, validation, and local storage operations.
 */
import { Book, Borrower, BorrowTransaction } from '../types';

/**
 * Generate a unique ID for new items
 * Uses Math.random() to create a pseudo-unique identifier
 * 
 * @returns A random string of 9 characters
 */
// Generate a unique ID for new items
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11);
};

/**
 * Format a date string to a readable format
 * 
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @returns Formatted date string (e.g., "Jan 15, 2024")
 */
// Format date to readable format
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Calculate the number of days between two dates
 * 
 * @param date1 - First date string
 * @param date2 - Second date string
 * @returns Number of days between the dates (absolute value)
 */
// Calculate days between two dates
export const daysBetween = (date1: string, date2: string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Calculate days until a due date
 * Positive number = days remaining, Negative number = days overdue
 * 
 * @param dueDate - Due date string (YYYY-MM-DD)
 * @returns Number of days until due (negative if overdue)
 */
// Calculate days until due
export const daysUntilDue = (dueDate: string): number => {
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Check if a book is overdue based on its due date
 * 
 * @param dueDate - Due date string (YYYY-MM-DD)
 * @returns True if the book is overdue, false otherwise
 */
// Check if a book is overdue
export const isOverdue = (dueDate: string): boolean => {
  return daysUntilDue(dueDate) < 0;
};

/**
 * Filter books by search term and additional filters
 * Searches across title, author, and ISBN fields
 * 
 * @param books - Array of books to filter
 * @param searchTerm - Text to search for
 * @param filters - Additional filters (status, genre)
 * @returns Filtered array of books
 */
// Filter books by search term across multiple fields
export const filterBooks = (books: Book[], searchTerm: string, filters: {
  status?: string;
  genre?: string;
}): Book[] => {
  searchTerm = searchTerm.toLowerCase();
  
  return books.filter(book => {
    // Text search across multiple fields
    // Text search
    const matchesSearch = 
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.isbn.toLowerCase().includes(searchTerm);
    
    // Status filter (all = no filter)
    // Status filter
    const matchesStatus = !filters.status || filters.status === 'all' || 
      book.status === filters.status;
    
    // Genre filter (all = no filter)
    // Genre filter
    const matchesGenre = !filters.genre || filters.genre === 'all' || 
      book.genre === filters.genre;
    
    return matchesSearch && matchesStatus && matchesGenre;
  });
};

/**
 * Extract unique genres from a list of books
 * Useful for populating filter dropdowns
 * 
 * @param books - Array of books
 * @returns Sorted array of unique genre names
 */
// Get all unique genres from book list
export const getUniqueGenres = (books: Book[]): string[] => {
  const genres = books.map(book => book.genre);
  return [...new Set(genres)].sort();
};

/**
 * Get borrower name by ID from borrowers array
 * 
 * @param borrowers - Array of borrowers
 * @param borrowerId - ID of the borrower to find
 * @returns Borrower name or 'N/A' if not found
 */
// Get borrower name by ID
export const getBorrowerName = (borrowers: Borrower[], borrowerId?: string): string => {
  if (!borrowerId) return 'N/A';
  const borrower = borrowers.find(b => b.id === borrowerId);
  return borrower ? borrower.name : 'Unknown';
};

/**
 * Update book statuses based on current transactions
 * This function determines if books are available, borrowed, or overdue
 * 
 * @param books - Array of books to update
 * @param transactions - Array of current transactions
 * @returns Updated array of books with correct statuses
 */
// Update book status based on transactions
export const updateBookStatuses = (books: Book[], transactions: BorrowTransaction[]): Book[] => {
  const today = new Date();
  
  return books.map(book => {
    // Find active transaction for this book
    const transaction = transactions.find(t => 
      t.bookId === book.id && t.status === 'active'
    );
    
    // If no active transaction, book is available
    if (!transaction) {
      return { ...book, status: 'available', borrowerId: undefined, borrowDate: undefined, returnDate: undefined };
    }
    
    // Check if book is overdue
    const dueDate = new Date(transaction.dueDate);
    const status = today > dueDate ? 'overdue' : 'borrowed';
    
    // Return book with updated status and transaction info
    return {
      ...book,
      status,
      borrowerId: transaction.borrowerId,
      borrowDate: transaction.borrowDate,
      returnDate: transaction.dueDate
    };
  });
};

/**
 * Save data to localStorage with JSON serialization
 * 
 * @param key - Storage key
 * @param data - Data to store (will be JSON stringified)
 */
// Local storage helpers
export const saveToLocalStorage = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

/**
 * Load data from localStorage with JSON parsing
 * 
 * @param key - Storage key
 * @param defaultValue - Default value if key doesn't exist or parsing fails
 * @returns Parsed data or default value
 */
export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved) as T;
    } catch (e) {
      console.error('Error parsing stored data:', e);
      return defaultValue;
    }
  }
  return defaultValue;
};