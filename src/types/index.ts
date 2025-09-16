/**
 * Type Definitions for Library Management System
 * 
 * This file contains all the TypeScript interfaces and types used throughout
 * the application for type safety and better development experience.
 */

/**
 * Book Interface
 * 
 * Represents a book in the library system with all its properties
 * and current status information.
 */
export interface Book {
  id: string;                                    // Unique identifier
  title: string;                                 // Book title
  author: string;                                // Author name(s)
  genre: string;                                 // Book genre/category
  isbn: string;                                  // ISBN number (unique)
  status: 'available' | 'borrowed' | 'overdue'; // Current availability status
  coverUrl?: string;                             // Optional cover image URL
  publishedYear?: number;                        // Publication year
  borrowerId?: string;                           // ID of current borrower (if borrowed)
  borrowDate?: string;                           // Date when book was borrowed
  returnDate?: string;                           // Expected return date
}

/**
 * Borrower Interface
 * 
 * Represents a library member who can borrow books.
 * Contains contact information and list of currently borrowed books.
 */
export interface Borrower {
  id: string;                // Unique identifier
  name: string;              // Full name
  email: string;             // Email address (unique)
  phone: string;             // Phone number
  address?: string;          // Optional physical address
  borrowedBooks: string[];   // Array of book IDs currently borrowed
}

/**
 * BorrowTransaction Interface
 * 
 * Represents a book borrowing transaction, tracking the complete
 * lifecycle from checkout to return.
 */
export interface BorrowTransaction {
  id: string;                                  // Unique identifier
  bookId: string;                              // ID of borrowed book
  borrowerId: string;                          // ID of borrower
  borrowDate: string;                          // Date book was borrowed (YYYY-MM-DD)
  dueDate: string;                             // Date book is due (YYYY-MM-DD)
  returnDate?: string;                         // Date book was returned (YYYY-MM-DD)
  status: 'active' | 'returned' | 'overdue';  // Current transaction status
}