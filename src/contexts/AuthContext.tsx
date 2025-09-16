/**
 * Authentication Context Provider
 * 
 * This context manages user authentication state throughout the application using Supabase Auth.
 * It provides methods for sign in, sign up, sign out, password reset, and profile updates.
 * 
 * Features:
 * - Automatic session persistence across page reloads
 * - Real-time auth state changes
 * - Token refresh handling
 * - Comprehensive error handling with user-friendly messages
 * - Network connectivity error detection
 */
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../utils/supabase';
import { toast } from 'react-hot-toast';

// Define the shape of our authentication context
interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: AuthError }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: AuthError }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error?: AuthError }>;
  updateProfile: (updates: { name?: string; email?: string }) => Promise<{ error?: AuthError }>;
}

// Create the authentication context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider Component
 * 
 * Wraps the application and provides authentication state and methods to all child components.
 * Handles initial session loading, auth state changes, and provides auth methods.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  // Authentication state
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session when component mounts
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.error('Error getting session:', error);
        } else {
          setSession(session);
          setUser(session?.user ?? null);
        }
      } catch (error) {
        console.error('Error getting initial session:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Set up listener for authentication state changes
    // This handles sign in, sign out, token refresh, etc.
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);

        // Show appropriate toast messages for different auth events
        // Handle different auth events
        switch (event) {
          case 'SIGNED_IN':
            toast.success('Successfully signed in!');
            break;
          case 'SIGNED_OUT':
            toast.success('Successfully signed out!');
            break;
          case 'TOKEN_REFRESHED':
            console.log('Token refreshed');
            break;
          case 'USER_UPDATED':
            toast.success('Profile updated successfully!');
            break;
        }
      }
    );

    // Cleanup subscription on component unmount
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  /**
   * Sign in with email and password
   * 
   * @param email - User's email address
   * @param password - User's password
   * @returns Promise with optional error
   */
  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      
      // Debug logging for troubleshooting
      // Debug network connectivity
      console.log('Attempting to sign in with:', email);
      console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Supabase auth error:', error);
        
        // Handle specific error types with user-friendly messages
        if (error.message.includes('Failed to fetch')) {
          toast.error('Unable to connect to authentication service. Please check your internet connection.');
        } else {
          toast.error(error.message);
        }
        return { error };
      }

      return { error: undefined };
    } catch (error) {
      console.error('Network/Connection error:', error);
      const authError = error as AuthError;
      
      // Handle network connectivity issues
      // Check if it's a network error
      if (error instanceof TypeError && error.message.includes('fetch')) {
        toast.error('Unable to connect to authentication service. Please check your internet connection.');
      } else {
        toast.error('An unexpected error occurred during sign in');
      }
      
      return { error: authError };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign up a new user with email, password, and name
   * 
   * @param email - User's email address
   * @param password - User's password
   * @param name - User's display name
   * @returns Promise with optional error
   */
  const signUp = async (email: string, password: string, name: string) => {
    try {
      setLoading(true);
      
      console.log('Attempting to sign up with:', email);
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
          }
        }
      });

      if (error) {
        console.error('Supabase signup error:', error);
        toast.error(error.message);
        return { error };
      }

      // Handle email confirmation requirement
      if (data.user && !data.session) {
        toast.success('Please check your email to confirm your account!');
      }

      return { error: undefined };
    } catch (error) {
      console.error('Network/Connection error during signup:', error);
      const authError = error as AuthError;
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        toast.error('Unable to connect to authentication service. Please check your internet connection.');
      } else {
        toast.error('An unexpected error occurred during sign up');
      }
      
      return { error: authError };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign out the current user
   * Clears the session and redirects to login
   */
  const signOut = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast.error(error.message);
      }
    } catch (error) {
      toast.error('Error signing out');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Send password reset email to user
   * 
   * @param email - User's email address
   * @returns Promise with optional error
   */
  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast.error(error.message);
        return { error };
      }

      toast.success('Password reset email sent!');
      return { error: undefined };
    } catch (error) {
      const authError = error as AuthError;
      toast.error('An unexpected error occurred');
      return { error: authError };
    }
  };

  /**
   * Update user profile information
   * 
   * @param updates - Object containing name and/or email updates
   * @returns Promise with optional error
   */
  const updateProfile = async (updates: { name?: string; email?: string }) => {
    try {
      const { error } = await supabase.auth.updateUser({
        email: updates.email,
        data: { name: updates.name }
      });

      if (error) {
        toast.error(error.message);
        return { error };
      }

      return { error: undefined };
    } catch (error) {
      const authError = error as AuthError;
      toast.error('An unexpected error occurred');
      return { error: authError };
    }
  };

  // Create the context value object
  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to use the authentication context
 * 
 * @returns AuthContextType object with user state and auth methods
 * @throws Error if used outside of AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}