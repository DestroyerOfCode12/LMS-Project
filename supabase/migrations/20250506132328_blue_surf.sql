/*
  # Add Default Roles and Superuser

  1. Changes
    - Insert default roles if they don't exist
    - Create superuser account
*/

-- Ensure roles exist
INSERT INTO roles (name, permissions) VALUES
  ('superuser', '{"all": true}'::jsonb),
  ('librarian', '{"books": {"read": true, "write": true}, "borrowers": {"read": true, "write": true}, "transactions": {"read": true, "write": true}, "classrooms": {"read": true, "write": true}}'::jsonb),
  ('teacher', '{"books": {"read": true}, "borrowers": {"read": true}, "transactions": {"read": true}, "classrooms": {"read": true, "write": true}}'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Create superuser account
DO $$
DECLARE
  user_id uuid;
BEGIN
  -- Create user in auth.users
  user_id := (
    SELECT id FROM auth.users
    WHERE email = 'admin@library.com'
    LIMIT 1
  );

  IF user_id IS NULL THEN
    user_id := gen_random_uuid();
    
    INSERT INTO auth.users (
      id,
      email,
      encrypted_password,
      email_confirmed_at,
      created_at,
      updated_at
    ) VALUES (
      user_id,
      'admin@library.com',
      crypt('Admin123!', gen_salt('bf')),
      now(),
      now(),
      now()
    );
  END IF;

  -- Assign superuser role
  INSERT INTO user_roles (user_id, role_id)
  SELECT user_id, r.id
  FROM roles r
  WHERE r.name = 'superuser'
  ON CONFLICT DO NOTHING;
END
$$;