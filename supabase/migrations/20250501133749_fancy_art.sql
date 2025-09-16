/*
  # Add Groups and Roles Management

  1. New Tables
    - `roles`
      - `id` (uuid, primary key)
      - `name` (text)
      - `permissions` (jsonb)
      - `created_at` (timestamp)

    - `user_roles`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `role_id` (uuid, foreign key)
      - `created_at` (timestamp)

  2. Changes
    - Add role-based access control
    - Add superuser role with all permissions
    - Update RLS policies

  3. Security
    - Enable RLS on new tables
    - Add policies for role-based access
*/

-- Create roles table
CREATE TABLE IF NOT EXISTS roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  permissions jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create user_roles table
CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, role_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role_id ON user_roles(role_id);

-- Enable RLS
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow authenticated users to read roles"
  ON roles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow superusers to manage roles"
  ON roles FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'superuser'
    )
  );

CREATE POLICY "Allow authenticated users to read user_roles"
  ON user_roles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow superusers to manage user_roles"
  ON user_roles FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'superuser'
    )
  );

-- Insert default roles
INSERT INTO roles (name, permissions) VALUES
  ('superuser', '{"all": true}'::jsonb),
  ('librarian', '{"books": {"read": true, "write": true}, "borrowers": {"read": true, "write": true}, "transactions": {"read": true, "write": true}, "classrooms": {"read": true, "write": true}}'::jsonb),
  ('teacher', '{"books": {"read": true}, "borrowers": {"read": true}, "transactions": {"read": true}, "classrooms": {"read": true, "write": true}}'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Update existing policies to check for role-based access
CREATE OR REPLACE FUNCTION has_permission(permission text)
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles ur
    JOIN roles r ON ur.role_id = r.id
    WHERE ur.user_id = auth.uid()
    AND (
      r.permissions->>'all' = 'true'
      OR r.permissions->permission->>'write' = 'true'
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update books policies
DROP POLICY IF EXISTS "Allow authenticated users to insert books" ON books;
CREATE POLICY "Allow authenticated users to insert books"
  ON books FOR INSERT
  TO authenticated
  WITH CHECK (has_permission('books'));

DROP POLICY IF EXISTS "Allow authenticated users to update books" ON books;
CREATE POLICY "Allow authenticated users to update books"
  ON books FOR UPDATE
  TO authenticated
  USING (has_permission('books'));

-- Update borrowers policies
DROP POLICY IF EXISTS "Allow authenticated users to insert borrowers" ON borrowers;
CREATE POLICY "Allow authenticated users to insert borrowers"
  ON borrowers FOR INSERT
  TO authenticated
  WITH CHECK (has_permission('borrowers'));

DROP POLICY IF EXISTS "Allow authenticated users to update borrowers" ON borrowers;
CREATE POLICY "Allow authenticated users to update borrowers"
  ON borrowers FOR UPDATE
  TO authenticated
  USING (has_permission('borrowers'));

-- Update transactions policies
DROP POLICY IF EXISTS "Allow authenticated users to insert transactions" ON transactions;
CREATE POLICY "Allow authenticated users to insert transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (has_permission('transactions'));

DROP POLICY IF EXISTS "Allow authenticated users to update transactions" ON transactions;
CREATE POLICY "Allow authenticated users to update transactions"
  ON transactions FOR UPDATE
  TO authenticated
  USING (has_permission('transactions'));

-- Update classrooms policies
DROP POLICY IF EXISTS "Allow authenticated users to insert classrooms" ON classrooms;
CREATE POLICY "Allow authenticated users to insert classrooms"
  ON classrooms FOR INSERT
  TO authenticated
  WITH CHECK (has_permission('classrooms'));

DROP POLICY IF EXISTS "Allow authenticated users to update classrooms" ON classrooms;
CREATE POLICY "Allow authenticated users to update classrooms"
  ON classrooms FOR UPDATE
  TO authenticated
  USING (has_permission('classrooms'));