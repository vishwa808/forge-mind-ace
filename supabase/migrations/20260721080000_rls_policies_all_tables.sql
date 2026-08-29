-- Enable Row-Level Security (RLS) and define explicit policies for all tables.
-- This migration makes security reviewable in version control.
--
-- Tables covered:
--   - blog_posts
--   - careers_open_roles
--   - contact_submissions
--   - program_applications
--   - user_roles

-- =========================================================================
-- blog_posts
-- =========================================================================
-- Public (anon) and authenticated users can only read published posts.
-- Admins can read, insert, update, and delete all posts.
-- =========================================================================
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published blog posts" ON public.blog_posts;
CREATE POLICY "Public read published blog posts" ON public.blog_posts
  FOR SELECT TO anon, authenticated
  USING (published = true);

DROP POLICY IF EXISTS "Admins manage blog posts" ON public.blog_posts;
CREATE POLICY "Admins manage blog posts" ON public.blog_posts
  FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- careers_open_roles
-- =========================================================================
-- Public (anon) and authenticated users can read active open roles.
-- Admins can insert, update, and delete open roles.
-- =========================================================================
ALTER TABLE public.careers_open_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read active open roles" ON public.careers_open_roles;
CREATE POLICY "Public read active open roles" ON public.careers_open_roles
  FOR SELECT TO anon, authenticated
  USING (active = true);

DROP POLICY IF EXISTS "Admins manage open roles" ON public.careers_open_roles;
CREATE POLICY "Admins manage open roles" ON public.careers_open_roles
  FOR INSERT, UPDATE, DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- contact_submissions
-- =========================================================================
-- Anyone (anon) can insert a contact submission (public contact form).
-- Admins can read, update, and delete all submissions.
-- The existing migration already defines admin UPDATE and DELETE policies;
-- here we add the anon INSERT policy and admin SELECT policy.
-- =========================================================================
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions
  FOR INSERT TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins read contact submissions" ON public.contact_submissions;
CREATE POLICY "Admins read contact submissions" ON public.contact_submissions
  FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- program_applications
-- =========================================================================
-- Anyone (anon) can insert a program application (public application form).
-- Admins can read, update, and delete all applications.
-- =========================================================================
ALTER TABLE public.program_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit program application" ON public.program_applications;
CREATE POLICY "Anyone can submit program application" ON public.program_applications
  FOR INSERT TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage program applications" ON public.program_applications;
CREATE POLICY "Admins manage program applications" ON public.program_applications
  FOR SELECT, UPDATE, DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================================
-- user_roles
-- =========================================================================
-- Authenticated users can only see their own role (prevents admin enumeration).
-- Admins can read, insert, update, and delete all roles.
-- =========================================================================
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own role" ON public.user_roles;
CREATE POLICY "Users can read own role" ON public.user_roles
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins manage user roles" ON public.user_roles;
CREATE POLICY "Admins manage user roles" ON public.user_roles
  FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));
