-- Security Hardening Migration
-- Adds internal functions, tightens grants, and ensures RLS policies are explicit
-- Run after: 20260827140620_f4c07bf8-a337-4a00-b9fd-2253dc501cfa.sql

-- =========================================================================
-- internal schema functions
-- =========================================================================

-- Create internal schema if not exists
CREATE SCHEMA IF NOT EXISTS internal;

-- Function: internal.has_role(user_id, role_name)
-- Checks if a user has a specific role in user_roles table
-- Used by RLS policies for admin authorization
CREATE OR REPLACE FUNCTION internal.has_role(p_user_id uuid, p_role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = p_user_id
      AND role = p_role
  );
$$;

-- Function: internal.update_updated_at_column()
-- Trigger function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION internal.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Function: internal.is_admin(user_id)
-- RPC function for server-side admin checks
-- Returns true if user has admin role
CREATE OR REPLACE FUNCTION internal.is_admin(p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = p_user_id
      AND role = 'admin'::app_role
  );
$$;

-- =========================================================================
-- Table: blog_posts
-- =========================================================================
-- Ensure RLS is enabled
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Public (anon) and authenticated users can only read published posts
DROP POLICY IF EXISTS "Public read published blog posts" ON public.blog_posts;
CREATE POLICY "Public read published blog posts" ON public.blog_posts
  FOR SELECT TO anon, authenticated
  USING (published = true);

-- Admins can read, insert, update, and delete all posts
DROP POLICY IF EXISTS "Admins manage blog posts" ON public.blog_posts;
CREATE POLICY "Admins manage blog posts" ON public.blog_posts
  FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- Table: careers_open_roles
-- =========================================================================
-- Ensure RLS is enabled
ALTER TABLE public.careers_open_roles ENABLE ROW LEVEL SECURITY;

-- Public (anon) and authenticated users can read active open roles
DROP POLICY IF EXISTS "Public read active open roles" ON public.careers_open_roles;
CREATE POLICY "Public read active open roles" ON public.careers_open_roles
  FOR SELECT TO anon, authenticated
  USING (active = true);

-- Admins can insert, update, and delete open roles
DROP POLICY IF EXISTS "Admins manage open roles" ON public.careers_open_roles;
CREATE POLICY "Admins manage open roles" ON public.careers_open_roles
  FOR INSERT, UPDATE, DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- Table: contact_submissions
-- =========================================================================
-- Ensure RLS is enabled
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone (anon) can insert a contact submission (public contact form)
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions
  FOR INSERT TO anon
  WITH CHECK (true);

-- Admins can read, update, and delete all submissions
DROP POLICY IF EXISTS "Admins read contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins read contact submissions" ON public.contact_submissions
  FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins update contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins update contact submissions" ON public.contact_submissions
  FOR UPDATE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins delete contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins delete contact submissions" ON public.contact_submissions
  FOR DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- Table: program_applications
-- =========================================================================
-- Ensure RLS is enabled
ALTER TABLE public.program_applications ENABLE ROW LEVEL SECURITY;

-- Anyone (anon) can insert a program application (public application form)
DROP POLICY IF EXISTS "Anyone can submit program application" ON public.program_applications;
CREATE POLICY "Anyone can submit program application" ON public.program_applications
  FOR INSERT TO anon
  WITH CHECK (true);

-- Admins can read, update, and delete all applications
DROP POLICY IF EXISTS "Admins manage program applications" ON public.program_applications;
CREATE POLICY "Admins manage program applications" ON public.program_applications
  FOR SELECT, UPDATE, DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- Table: user_roles
-- =========================================================================
-- Ensure RLS is enabled
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Authenticated users can only see their own role (prevents admin enumeration)
DROP POLICY IF EXISTS "Users can read own role" ON public.user_roles;
CREATE POLICY "Users can read own role" ON public.user_roles
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- Admins can read, insert, update, and delete all roles
DROP POLICY IF EXISTS "Admins manage user roles" ON public.user_roles;
CREATE POLICY "Admins manage user roles" ON public.user_roles
  FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- Grants: Revoke over-permissive grants and apply least privilege
-- =========================================================================

-- blog_posts: public reads published only (RLS enforced)
REVOKE ALL ON public.blog_posts FROM anon, authenticated;
GRANT SELECT ON public.blog_posts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blog_posts TO authenticated;
GRANT ALL ON public.blog_posts TO service_role;

-- careers_open_roles: public reads active only
REVOKE ALL ON public.careers_open_roles FROM anon, authenticated;
GRANT SELECT ON public.careers_open_roles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.careers_open_roles TO authenticated;
GRANT ALL ON public.careers_open_roles TO service_role;

-- contact_submissions: anyone may submit, only admins may read/manage
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
GRANT INSERT ON public.contact_submissions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;

-- program_applications: anyone may apply, only admins may read; no updates/deletes by non-admins
REVOKE ALL ON public.program_applications FROM anon, authenticated;
GRANT INSERT ON public.program_applications TO anon;
GRANT SELECT, INSERT ON public.program_applications TO authenticated;
GRANT ALL ON public.program_applications TO service_role;

-- user_roles: never exposed to anonymous visitors
REVOKE ALL ON public.user_roles FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

-- Ensure future tables are not auto-granted broad access
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;

-- =========================================================================
-- Database constraints for data integrity
-- =========================================================================

-- contact_submissions: ensure status is valid
DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_status_check
    CHECK (status IN ('new', 'in_progress', 'resolved', 'archived'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- contact_submissions: ensure inquiry_type is valid
DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_inquiry_type_check
    CHECK (inquiry_type IN ('corporate', 'student', 'other'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- program_applications: ensure program_type is valid
DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_program_type_check
    CHECK (program_type IN ('internship', 'course', 'ambassador'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- program_applications: ensure program_name is valid for program_type
-- This is enforced at application level, but we add a check constraint for defense in depth
DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_program_name_check
    CHECK (
      (program_type = 'internship' AND program_name = 'Elite Internship Program') OR
      (program_type = 'course' AND program_name = 'Full-Stack Mastery Track') OR
      (program_type = 'ambassador' AND program_name = 'A Square Ambassador Program')
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- user_roles: ensure role is valid
DO $$ BEGIN
  ALTER TABLE public.user_roles
    ADD CONSTRAINT user_roles_role_check
    CHECK (role IN ('admin', 'user'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- careers_open_roles: ensure employment_type is valid if provided
DO $$ BEGIN
  ALTER TABLE public.careers_open_roles
    ADD CONSTRAINT careers_open_roles_employment_type_check
    CHECK (employment_type IS NULL OR employment_type IN ('Full-time', 'Part-time', 'Contract', 'Internship'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- =========================================================================
-- Triggers for updated_at columns
-- =========================================================================

-- blog_posts
DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

-- careers_open_roles
DROP TRIGGER IF EXISTS update_careers_open_roles_updated_at ON public.careers_open_roles;
CREATE TRIGGER update_careers_open_roles_updated_at
  BEFORE UPDATE ON public.careers_open_roles
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

-- contact_submissions
DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON public.contact_submissions;
CREATE TRIGGER update_contact_submissions_updated_at
  BEFORE UPDATE ON public.contact_submissions
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

-- program_applications
DROP TRIGGER IF EXISTS update_program_applications_updated_at ON public.program_applications;
CREATE TRIGGER update_program_applications_updated_at
  BEFORE UPDATE ON public.program_applications
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

-- user_roles
DROP TRIGGER IF EXISTS update_user_roles_updated_at ON public.user_roles;
CREATE TRIGGER update_user_roles_updated_at
  BEFORE UPDATE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();