/*
  # Update borrowers table RLS policies

  1. Changes
    - Remove existing restrictive RLS policies
    - Add new policies that:
      - Allow authenticated users to read all borrowers
      - Allow authenticated users with appropriate permissions to insert/update borrowers
  
  2. Security
    - Maintains security by checking user permissions for write operations
    - Allows read access to all authenticated users as this is required for the library system
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Allow authenticated users to insert borrowers" ON borrowers;
DROP POLICY IF EXISTS "Allow authenticated users to read borrowers" ON borrowers;
DROP POLICY IF EXISTS "Allow authenticated users to update borrowers" ON borrowers;

-- Create new policies
CREATE POLICY "Enable read access for authenticated users"
ON public.borrowers
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Enable insert for users with borrowers permission"
ON public.borrowers
FOR INSERT
TO authenticated
WITH CHECK (has_permission('borrowers'));

CREATE POLICY "Enable update for users with borrowers permission"
ON public.borrowers
FOR UPDATE
TO authenticated
USING (has_permission('borrowers'))
WITH CHECK (has_permission('borrowers'));