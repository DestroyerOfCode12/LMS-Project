/*
  # Add Barcode to Books Table

  1. Changes
    - Add barcode column to books table
    - Make barcode unique
    - Add index for faster barcode lookups
*/

-- Add barcode column
ALTER TABLE books ADD COLUMN IF NOT EXISTS barcode text UNIQUE;

-- Create index for barcode lookups
CREATE INDEX IF NOT EXISTS idx_books_barcode ON books(barcode);