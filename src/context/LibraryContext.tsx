/**
 * Library Management Context Provider
 * 
 * This context manages the core library data (books, borrowers, transactions) and provides
 * methods for CRUD operations. It integrates with Supabase for data persistence and
 * real-time synchronization across users.
 * 
 * Features:
 * - Real-time data synchronization with Supabase
 * - Automatic book status updates based on transactions
 * - Borrower activity tracking
 * - Toast notifications for user feedback
 * - Error handling for all operations
 */
import React, { createContext, useContext, ReactNode, useEffect } from 'react';
import { Book, Borrower, BorrowTransaction } from '../types';
import { generateId, updateBookStatuses } from '../utils/helpers';
import { supabase } from '../utils/supabase';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

// Define the shape of our library context
interface LibraryContextType {
  books: Book[];
  borrowers: Borrower[];
  transactions: BorrowTransaction[];
  loading: boolean;
  // Book management methods
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (book: Book) => void;
  deleteBook: (id: string) => void;
  // Borrower management methods
  addBorrower: (borrower: Omit<Borrower, 'id' | 'borrowedBooks'>) => void;
  updateBorrower: (borrower: Borrower) => void;
  deleteBorrower: (id: string) => void;
  // Transaction management methods
  borrowBook: (bookId: string, borrowerId: string, dueDate: string) => void;
  returnBook: (transactionId: string) => void;
  // Data fetching methods
  fetchBooks: () => Promise<void>;
  fetchBorrowers: () => Promise<void>;
  fetchTransactions: () => Promise<void>;
}

// Create the library context
const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

/**
 * LibraryProvider Component
 * 
 * Provides library data and management functions to all child components.
 * Handles data fetching, state management, and Supabase integration.
 */
export function LibraryProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  
  // Core library data state
  const [books, setBooks] = React.useState<Book[]>([]);
  const [borrowers, setBorrowers] = React.useState<Borrower[]>([]);
  const [transactions, setTransactions] = React.useState<BorrowTransaction[]>([]);
  const [loading, setLoading] = React.useState(true);

  /**
   * Fetch all books from Supabase
   * Transforms database format to application format
   */
  // Fetch data from Supabase
  const fetchBooks = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database format to application format
      const formattedBooks: Book[] = data.map(book => ({
        id: book.id,
        title: book.title,
        author: book.author,
        genre: book.genre,
        isbn: book.isbn,
        status: book.status as 'available' | 'borrowed' | 'overdue',
        coverUrl: book.cover_url,
        publishedYear: book.published_year,
      }));

      setBooks(formattedBooks);
    } catch (error) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books');
    }
  };

  /**
   * Fetch all borrowers from Supabase
   * Transforms database format to application format
   */
  const fetchBorrowers = async () => {
    try {
      const { data, error } = await supabase
        .from('borrowers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database format to application format
      const formattedBorrowers: Borrower[] = data.map(borrower => ({
        id: borrower.id,
        name: borrower.name,
        email: borrower.email,
        phone: borrower.phone,
        address: borrower.address,
        borrowedBooks: [], // Will be populated from transactions in useEffect
      }));

      setBorrowers(formattedBorrowers);
    } catch (error) {
      console.error('Error fetching borrowers:', error);
      toast.error('Failed to load borrowers');
    }
  };

  /**
   * Fetch all transactions from Supabase
   * Transforms database format to application format
   */
  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database format to application format
      const formattedTransactions: BorrowTransaction[] = data.map(transaction => ({
        id: transaction.id,
        bookId: transaction.book_id,
        borrowerId: transaction.borrower_id,
        borrowDate: transaction.borrow_date.split('T')[0], // Extract date part only
        dueDate: transaction.due_date.split('T')[0], // Extract date part only
        returnDate: transaction.return_date ? transaction.return_date.split('T')[0] : undefined, // Extract date part only
        status: transaction.status as 'active' | 'returned' | 'overdue',
      }));

      setTransactions(formattedTransactions);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      toast.error('Failed to load transactions');
    }
  };

  // Initial data fetch when user is authenticated
  // Initial data fetch when user is authenticated
  useEffect(() => {
    if (user) {
      // Load all data when user logs in
      const loadData = async () => {
        setLoading(true);
        await Promise.all([
          fetchBooks(),
          fetchBorrowers(),
          fetchTransactions(),
        ]);
        setLoading(false);
      };
      loadData();
    } else {
      // Clear data when user logs out for security
      // Clear data when user logs out
      setBooks([]);
      setBorrowers([]);
      setTransactions([]);
      setLoading(false);
    }
  }, [user]);

  // Update book statuses based on transactions (borrowed, overdue, available)
  // Update book statuses based on transactions
  useEffect(() => {
    if (transactions.length > 0) {
      setBooks(prevBooks => updateBookStatuses(prevBooks, transactions));
    }
  }, [transactions]);

  // Update borrower borrowed books list based on active transactions
  // Update borrower borrowed books based on transactions
  useEffect(() => {
    setBorrowers(prevBorrowers => 
      prevBorrowers.map(borrower => ({
        ...borrower,
        // Find all active transactions for this borrower
        borrowedBooks: transactions
          .filter(t => t.borrowerId === borrower.id && t.status === 'active')
          .map(t => t.bookId)
      }))
    );
  }, [transactions]);

  /**
   * Add a new book to the library
   * 
   * @param bookData - Book data without ID (ID is generated by Supabase)
   */
  // Add a new book
  const addBook = async (bookData: Omit<Book, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('books')
        .insert([{
          // Transform application format to database format
          title: bookData.title,
          author: bookData.author,
          genre: bookData.genre,
          isbn: bookData.isbn,
          published_year: bookData.publishedYear,
          cover_url: bookData.coverUrl,
          status: 'available',
        }])
        .select()
        .single();

      if (error) throw error;

      // Transform database response back to application format
      const newBook: Book = {
        id: data.id,
        title: data.title,
        author: data.author,
        genre: data.genre,
        isbn: data.isbn,
        status: data.status,
        coverUrl: data.cover_url,
        publishedYear: data.published_year,
      };

      // Add to local state (prepend to show newest first)
      setBooks(prev => [newBook, ...prev]);
      toast.success('Book added successfully!');
    } catch (error) {
      console.error('Error adding book:', error);
      toast.error('Failed to add book');
    }
  };

  /**
   * Update an existing book
   * 
   * @param updatedBook - Complete book object with updates
   */
  // Update a book
  const updateBook = async (updatedBook: Book) => {
    try {
      const { error } = await supabase
        .from('books')
        .update({
          // Transform application format to database format
          title: updatedBook.title,
          author: updatedBook.author,
          genre: updatedBook.genre,
          isbn: updatedBook.isbn,
          published_year: updatedBook.publishedYear,
          cover_url: updatedBook.coverUrl,
          status: updatedBook.status,
        })
        .eq('id', updatedBook.id);

      if (error) throw error;

      // Update local state
      setBooks(prev => prev.map(book => 
        book.id === updatedBook.id ? updatedBook : book
      ));
      toast.success('Book updated successfully!');
    } catch (error) {
      console.error('Error updating book:', error);
      toast.error('Failed to update book');
    }
  };

  /**
   * Delete a book from the library
   * Note: This will cascade delete related transactions due to foreign key constraints
   * 
   * @param id - Book ID to delete
   */
  // Delete a book
  const deleteBook = async (id: string) => {
    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // Remove from local state
      setBooks(prev => prev.filter(book => book.id !== id));
      toast.success('Book deleted successfully!');
    } catch (error) {
      console.error('Error deleting book:', error);
      toast.error('Failed to delete book');
    }
  };

  /**
   * Add a new borrower to the system
   * 
   * @param borrowerData - Borrower data without ID and borrowedBooks
   */
  // Add a new borrower
  const addBorrower = async (borrowerData: Omit<Borrower, 'id' | 'borrowedBooks'>) => {
    try {
      const { data, error } = await supabase
        .from('borrowers')
        .insert([{
          name: borrowerData.name,
          email: borrowerData.email,
          phone: borrowerData.phone,
          address: borrowerData.address,
        }])
        .select()
        .single();

      if (error) throw error;

      // Transform database response to application format
      const newBorrower: Borrower = {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        borrowedBooks: [],
      };

      // Add to local state (prepend to show newest first)
      setBorrowers(prev => [newBorrower, ...prev]);
      toast.success('Borrower added successfully!');
    } catch (error) {
      console.error('Error adding borrower:', error);
      toast.error('Failed to add borrower');
    }
  };

  /**
   * Update an existing borrower
   * 
   * @param updatedBorrower - Complete borrower object with updates
   */
  // Update a borrower
  const updateBorrower = async (updatedBorrower: Borrower) => {
    try {
      const { error } = await supabase
        .from('borrowers')
        .update({
          name: updatedBorrower.name,
          email: updatedBorrower.email,
          phone: updatedBorrower.phone,
          address: updatedBorrower.address,
        })
        .eq('id', updatedBorrower.id);

      if (error) throw error;

      // Update local state
      setBorrowers(prev => prev.map(borrower => 
        borrower.id === updatedBorrower.id ? updatedBorrower : borrower
      ));
      toast.success('Borrower updated successfully!');
    } catch (error) {
      console.error('Error updating borrower:', error);
      toast.error('Failed to update borrower');
    }
  };

  /**
   * Delete a borrower from the system
   * Prevents deletion if borrower has active borrows
   * 
   * @param id - Borrower ID to delete
   */
  // Delete a borrower
  const deleteBorrower = async (id: string) => {
    try {
      // Check if borrower has any active borrows before deletion
      // Check if borrower has any active borrows
      const hasActiveBorrows = transactions.some(
        transaction => transaction.borrowerId === id && transaction.status === 'active'
      );
      
      if (hasActiveBorrows) {
        toast.error('Cannot delete borrower with active borrows');
        return;
      }

      const { error } = await supabase
        .from('borrowers')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // Remove from local state
      setBorrowers(prev => prev.filter(borrower => borrower.id !== id));
      toast.success('Borrower deleted successfully!');
    } catch (error) {
      console.error('Error deleting borrower:', error);
      toast.error('Failed to delete borrower');
    }
  };

  /**
   * Create a new borrow transaction (checkout a book)
   * 
   * @param bookId - ID of the book to borrow
   * @param borrowerId - ID of the borrower
   * @param dueDate - Due date for return (YYYY-MM-DD format)
   */
  // Borrow a book
  const borrowBook = async (bookId: string, borrowerId: string, dueDate: string) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('transactions')
        .insert([{
          book_id: bookId,
          borrower_id: borrowerId,
          borrow_date: today,
          due_date: dueDate,
          status: 'active',
        }])
        .select()
        .single();

      if (error) throw error;

      // Transform database response to application format
      const newTransaction: BorrowTransaction = {
        id: data.id,
        bookId: data.book_id,
        borrowerId: data.borrower_id,
        borrowDate: data.borrow_date.split('T')[0],
        dueDate: data.due_date.split('T')[0],
        status: data.status,
      };

      // Add to local state (prepend to show newest first)
      setTransactions(prev => [newTransaction, ...prev]);
      toast.success('Book borrowed successfully!');
    } catch (error) {
      console.error('Error borrowing book:', error);
      toast.error('Failed to borrow book');
    }
  };

  /**
   * Return a borrowed book (complete a transaction)
   * 
   * @param transactionId - ID of the transaction to complete
   */
  // Return a book
  const returnBook = async (transactionId: string) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { error } = await supabase
        .from('transactions')
        .update({
          return_date: today,
          status: 'returned',
        })
        .eq('id', transactionId);

      if (error) throw error;

      // Update local state
      setTransactions(prev => prev.map(transaction => 
        transaction.id === transactionId 
          ? { ...transaction, returnDate: today, status: 'returned' as const }
          : transaction
      ));
      toast.success('Book returned successfully!');
    } catch (error) {
      console.error('Error returning book:', error);
      toast.error('Failed to return book');
    }
  };

  // Create the context value object
  const value = {
    books,
    borrowers,
    transactions,
    loading,
    addBook,
    updateBook,
    deleteBook,
    addBorrower,
    updateBorrower,
    deleteBorrower,
    borrowBook,
    returnBook,
    fetchBooks,
    fetchBorrowers,
    fetchTransactions,
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

/**
 * Custom hook to use the library context
 * 
 * @returns LibraryContextType object with library data and management methods
 * @throws Error if used outside of LibraryProvider
 */
export function useLibrary() {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}