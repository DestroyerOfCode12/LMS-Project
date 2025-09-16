/**
 * Supabase Client Configuration
 * 
 * This file initializes and configures the Supabase client for the Library Management System.
 * It handles environment variable validation, client configuration, and provides debugging
 * information for connection issues.
 * 
 * Environment Variables Required:
 * - VITE_SUPABASE_URL: Your Supabase project URL
 * - VITE_SUPABASE_ANON_KEY: Your Supabase anonymous/public API key
 */
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/supabase';

// Get environment variables from Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug environment variables (helps with troubleshooting)
// Debug environment variables
console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Anon Key exists:', !!supabaseAnonKey);

// Validate that required environment variables are present
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:');
  console.error('VITE_SUPABASE_URL:', supabaseUrl);
  console.error('VITE_SUPABASE_ANON_KEY exists:', !!supabaseAnonKey);
  throw new Error(`Missing Supabase environment variables. URL: ${!!supabaseUrl}, Key: ${!!supabaseAnonKey}`);
}

/**
 * Supabase Client Instance
 * 
 * Configured with:
 * - TypeScript support via Database type
 * - Persistent sessions (survives page reloads)
 * - Automatic token refresh
 * - Custom headers for client identification
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Keep user logged in across browser sessions
    persistSession: true,
    // Automatically refresh expired tokens
    autoRefreshToken: true,
  },
  global: {
    headers: {
      // Identify requests from this application
      'X-Client-Info': 'library-management-system',
    },
  },
});