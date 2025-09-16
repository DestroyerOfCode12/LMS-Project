/*
  # Initial Schema Setup for Library Management System

  1. New Tables
    - `books`
      - `id` (uuid, primary key)
      - `title` (text)
      - `author` (text)
      - `genre` (text)
      - `isbn` (text, unique)
      - `published_year` (integer)
      - `cover_url` (text, optional)
      - `status` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `borrowers`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `phone` (text)
      - `address` (text, optional)
      - `created_at` (timestamp)

    - `transactions`
      - `id` (uuid, primary key)
      - `book_id` (uuid, foreign key)
      - `borrower_id` (uuid, foreign key)
      - `borrow_date` (timestamp)
      - `due_date` (timestamp)
      - `return_date` (timestamp, optional)
      - `status` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  genre text NOT NULL,
  isbn text UNIQUE NOT NULL,
  published_year integer NOT NULL,
  cover_url text,
  status text NOT NULL DEFAULT 'available',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create borrowers table
CREATE TABLE IF NOT EXISTS borrowers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  address text,
  created_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id uuid REFERENCES books(id) ON DELETE CASCADE,
  borrower_id uuid REFERENCES borrowers(id) ON DELETE CASCADE,
  borrow_date timestamptz NOT NULL DEFAULT now(),
  due_date timestamptz NOT NULL,
  return_date timestamptz,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrowers ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow authenticated users to read books"
  ON books FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert books"
  ON books FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update books"
  ON books FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read borrowers"
  ON borrowers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert borrowers"
  ON borrowers FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update borrowers"
  ON borrowers FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update transactions"
  ON transactions FOR UPDATE
  TO authenticated
  USING (true);

-- Create function to update book status
CREATE OR REPLACE FUNCTION update_book_status()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE books SET status = 'borrowed' WHERE id = NEW.book_id;
  ELSIF TG_OP = 'UPDATE' AND NEW.return_date IS NOT NULL THEN
    UPDATE books SET status = 'available' WHERE id = NEW.book_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for book status updates
CREATE TRIGGER update_book_status_trigger
AFTER INSERT OR UPDATE ON transactions
FOR EACH ROW
EXECUTE FUNCTION update_book_status();

-- Create function to update overdue status
CREATE OR REPLACE FUNCTION update_overdue_status()
RETURNS void AS $$
BEGIN
  UPDATE transactions
  SET status = 'overdue'
  WHERE status = 'active'
    AND due_date < NOW()
    AND return_date IS NULL;

  UPDATE books
  SET status = 'overdue'
  WHERE id IN (
    SELECT book_id
    FROM transactions
    WHERE status = 'overdue'
  );
END;
$$ LANGUAGE plpgsql;