/*
  # Library Management System Schema

  1. Tables
    - Books (with status tracking)
    - Borrowers (with contact info)
    - Transactions (for lending history)
    
  2. Features
    - UUID primary keys
    - RLS policies
    - Status triggers
    - Automatic timestamps
*/

-- Create books table
DO $$ BEGIN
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
EXCEPTION
  WHEN duplicate_table THEN NULL;
END $$;

-- Create borrowers table
DO $$ BEGIN
  CREATE TABLE IF NOT EXISTS borrowers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    email text UNIQUE NOT NULL,
    phone text NOT NULL,
    address text,
    created_at timestamptz DEFAULT now()
  );
EXCEPTION
  WHEN duplicate_table THEN NULL;
END $$;

-- Create transactions table
DO $$ BEGIN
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
EXCEPTION
  WHEN duplicate_table THEN NULL;
END $$;

-- Enable RLS
DO $$ BEGIN
  ALTER TABLE books ENABLE ROW LEVEL SECURITY;
  ALTER TABLE borrowers ENABLE ROW LEVEL SECURITY;
  ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
EXCEPTION
  WHEN others THEN NULL;
END $$;

-- Create policies safely
DO $$ BEGIN
  DROP POLICY IF EXISTS "Allow authenticated users to read books" ON books;
  CREATE POLICY "Allow authenticated users to read books"
    ON books FOR SELECT
    TO authenticated
    USING (true);

  DROP POLICY IF EXISTS "Allow authenticated users to insert books" ON books;
  CREATE POLICY "Allow authenticated users to insert books"
    ON books FOR INSERT
    TO authenticated
    WITH CHECK (true);

  DROP POLICY IF EXISTS "Allow authenticated users to update books" ON books;
  CREATE POLICY "Allow authenticated users to update books"
    ON books FOR UPDATE
    TO authenticated
    USING (true);

  DROP POLICY IF EXISTS "Allow authenticated users to read borrowers" ON borrowers;
  CREATE POLICY "Allow authenticated users to read borrowers"
    ON borrowers FOR SELECT
    TO authenticated
    USING (true);

  DROP POLICY IF EXISTS "Allow authenticated users to insert borrowers" ON borrowers;
  CREATE POLICY "Allow authenticated users to insert borrowers"
    ON borrowers FOR INSERT
    TO authenticated
    WITH CHECK (true);

  DROP POLICY IF EXISTS "Allow authenticated users to update borrowers" ON borrowers;
  CREATE POLICY "Allow authenticated users to update borrowers"
    ON borrowers FOR UPDATE
    TO authenticated
    USING (true);

  DROP POLICY IF EXISTS "Allow authenticated users to read transactions" ON transactions;
  CREATE POLICY "Allow authenticated users to read transactions"
    ON transactions FOR SELECT
    TO authenticated
    USING (true);

  DROP POLICY IF EXISTS "Allow authenticated users to insert transactions" ON transactions;
  CREATE POLICY "Allow authenticated users to insert transactions"
    ON transactions FOR INSERT
    TO authenticated
    WITH CHECK (true);

  DROP POLICY IF EXISTS "Allow authenticated users to update transactions" ON transactions;
  CREATE POLICY "Allow authenticated users to update transactions"
    ON transactions FOR UPDATE
    TO authenticated
    USING (true);
END $$;

-- Create or replace functions and triggers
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

DROP TRIGGER IF EXISTS update_book_status_trigger ON transactions;
CREATE TRIGGER update_book_status_trigger
AFTER INSERT OR UPDATE ON transactions
FOR EACH ROW
EXECUTE FUNCTION update_book_status();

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