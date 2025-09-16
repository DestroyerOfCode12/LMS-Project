/**
 * Main Application Component
 * 
 * This is the root component that sets up the application structure with:
 * - Authentication context for user management
 * - Library context for data management
 * - Conditional rendering based on authentication state
 * - Toast notifications for user feedback
 * - Responsive layout with header and main content area
 */
import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import AuthPage from './components/Auth/AuthPage';
import LoadingScreen from './components/Auth/LoadingScreen';
import Header from './components/Header';
import Dashboard from './components/Dashboard/Dashboard';
import BookList from './components/Books/BookList';
import BorrowerList from './components/Borrowers/BorrowerList';
import TransactionList from './components/Transactions/TransactionList';

/**
 * AppContent Component
 * 
 * The main application content that renders different views based on:
 * - Authentication state (shows login if not authenticated)
 * - Active tab selection (dashboard, books, borrowers, transactions)
 * 
 * This component is wrapped by AuthProvider to access authentication state.
 */
function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Show loading screen while checking authentication state
  if (loading) {
    return <LoadingScreen />;
  }

  // Show authentication page if user is not logged in
  if (!user) {
    return <AuthPage />;
  }

  // Main application interface for authenticated users
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation header with tab switching */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main content area with conditional rendering based on active tab */}
      <main className="container mx-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'books' && <BookList />}
        {activeTab === 'borrowers' && <BorrowerList />}
        {activeTab === 'transactions' && <TransactionList />}
      </main>
    </div>
  );
}

/**
 * Root App Component
 * 
 * Sets up the application with all necessary providers:
 * - AuthProvider: Manages user authentication state
 * - LibraryProvider: Manages library data and operations
 * - Toaster: Provides toast notifications throughout the app
 * 
 * The provider hierarchy ensures that:
 * 1. Authentication is available to all components
 * 2. Library data is only loaded when user is authenticated
 * 3. Toast notifications work from any component
 */
function App() {
  return (
    <AuthProvider>
      <LibraryProvider>
        <AppContent />
        {/* Global toast notification system */}
        <Toaster 
          position="top-right"
          toastOptions={{
            // Default toast settings
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            // Success toast customization
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            // Error toast customization
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </LibraryProvider>
    </AuthProvider>
  );
}

export default App;