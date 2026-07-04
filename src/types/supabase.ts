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
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          image_url: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          image_url?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          image_url?: string | null
          created_at?: string | null
        }
      }
      products: {
        Row: {
          id: string
          category_id: string | null
          name: string
          slug: string
          description: string
          image_url: string
          gallery_urls: string[]
          base_price: number
          sizes: Json
          flavors: string[]
          is_featured: boolean
          is_available: boolean
          created_at: string | null
        }
        Insert: {
          id?: string
          category_id?: string | null
          name: string
          slug: string
          description?: string
          image_url: string
          gallery_urls?: string[]
          base_price: number
          sizes?: Json
          flavors?: string[]
          is_featured?: boolean
          is_available?: boolean
          created_at?: string | null
        }
        Update: {
          id?: string
          category_id?: string | null
          name?: string
          slug?: string
          description?: string
          image_url?: string
          gallery_urls?: string[]
          base_price?: number
          sizes?: Json
          flavors?: string[]
          is_featured?: boolean
          is_available?: boolean
          created_at?: string | null
        }
      }
      orders: {
        Row: {
          id: string
          customer_name: string
          email: string
          phone: string
          fulfillment_method: string
          delivery_address: string | null
          fulfillment_date: string
          notes: string | null
          subtotal: number
          total: number
          status: string
          payment_status: string
          created_at: string | null
        }
        Insert: {
          id?: string
          customer_name: string
          email: string
          phone: string
          fulfillment_method: string
          delivery_address?: string | null
          fulfillment_date: string
          notes?: string | null
          subtotal: number
          total: number
          status?: string
          payment_status?: string
          created_at?: string | null
        }
        Update: {
          id?: string
          customer_name?: string
          email?: string
          phone?: string
          fulfillment_method?: string
          delivery_address?: string | null
          fulfillment_date?: string
          notes?: string | null
          subtotal?: number
          total?: number
          status?: string
          payment_status?: string
          created_at?: string | null
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          product_name: string
          size_label: string | null
          flavor: string | null
          quantity: number
          unit_price: number
          line_total: number
          created_at: string | null
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          product_name: string
          size_label?: string | null
          flavor?: string | null
          quantity: number
          unit_price: number
          line_total: number
          created_at?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string | null
          product_name?: string
          size_label?: string | null
          flavor?: string | null
          quantity?: number
          unit_price?: number
          line_total?: number
          created_at?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
