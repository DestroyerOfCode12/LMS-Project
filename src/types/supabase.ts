export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      books: {
        Row: {
          id: string
          title: string
          author: string
          genre: string
          isbn: string
          published_year: number
          cover_url: string | null
          status: string
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          author: string
          genre: string
          isbn: string
          published_year: number
          cover_url?: string | null
          status?: string
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          author?: string
          genre?: string
          isbn?: string
          published_year?: number
          cover_url?: string | null
          status?: string
          created_at?: string | null
          updated_at?: string | null
        }
      }
      borrowers: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          address: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone: string
          address?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string
          address?: string | null
          created_at?: string | null
        }
      }
      transactions: {
        Row: {
          id: string
          book_id: string | null
          borrower_id: string | null
          borrow_date: string
          due_date: string
          return_date: string | null
          status: string
          created_at: string | null
        }
        Insert: {
          id?: string
          book_id?: string | null
          borrower_id?: string | null
          borrow_date?: string
          due_date: string
          return_date?: string | null
          status?: string
          created_at?: string | null
        }
        Update: {
          id?: string
          book_id?: string | null
          borrower_id?: string | null
          borrow_date?: string
          due_date?: string
          return_date?: string | null
          status?: string
          created_at?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      update_overdue_status: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}