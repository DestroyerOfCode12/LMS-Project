/*
  # Fix RLS Policies for Borrowers Table

  1. Changes
    - Update RLS policies for borrowers table
    - Add proper role-based access control
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Allow authenticated users to read borrowers" ON borrowers;
DROP POLICY IF EXISTS "Allow authenticated users to insert borrowers" ON borrowers;
DROP POLICY IF EXISTS "Allow authenticated users to update borrowers" ON borrowers;

-- Create new policies
CREATE POLICY "Allow authenticated users to read borrowers"
  ON borrowers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert borrowers"
  ON borrowers FOR INSERT
  TO authenticated
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update borrowers"
  ON borrowers FOR UPDATE
  TO authenticated
  USING (auth.role() = 'authenticated');