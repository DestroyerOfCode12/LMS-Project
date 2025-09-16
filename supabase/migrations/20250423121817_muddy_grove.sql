/*
  # Add Classroom Management Tables

  1. New Tables
    - `classrooms`
      - `id` (uuid, primary key)
      - `name` (text)
      - `teacher` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `classroom_students`
      - `id` (uuid, primary key)
      - `classroom_id` (uuid, foreign key)
      - `borrower_id` (uuid, foreign key)
      - `created_at` (timestamp)

  2. Changes
    - Add classroom_id to transactions table
    - Add indexes for performance
    - Add foreign key constraints

  3. Security
    - Enable RLS on new tables
    - Add policies for authenticated users
*/

-- Create classrooms table
CREATE TABLE IF NOT EXISTS classrooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  teacher text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create classroom_students table
CREATE TABLE IF NOT EXISTS classroom_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  classroom_id uuid REFERENCES classrooms(id) ON DELETE CASCADE,
  borrower_id uuid REFERENCES borrowers(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(classroom_id, borrower_id)
);

-- Add classroom_id to transactions
ALTER TABLE transactions ADD COLUMN IF NOT EXISTS classroom_id uuid REFERENCES classrooms(id) ON DELETE SET NULL;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_classroom_students_classroom_id ON classroom_students(classroom_id);
CREATE INDEX IF NOT EXISTS idx_classroom_students_borrower_id ON classroom_students(borrower_id);
CREATE INDEX IF NOT EXISTS idx_transactions_classroom_id ON transactions(classroom_id);

-- Enable RLS
ALTER TABLE classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE classroom_students ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow authenticated users to read classrooms"
  ON classrooms FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert classrooms"
  ON classrooms FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update classrooms"
  ON classrooms FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to read classroom_students"
  ON classroom_students FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert classroom_students"
  ON classroom_students FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update classroom_students"
  ON classroom_students FOR UPDATE
  TO authenticated
  USING (true);