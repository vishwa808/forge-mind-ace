
-- Reset over-permissive grants on all public tables
REVOKE ALL ON public.blog_posts, public.careers_open_roles, public.contact_submissions, public.program_applications, public.user_roles FROM anon, authenticated;

-- blog_posts: public reads published only (RLS enforced)
GRANT SELECT ON public.blog_posts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blog_posts TO authenticated;
GRANT ALL ON public.blog_posts TO service_role;

-- careers_open_roles: public reads active only
GRANT SELECT ON public.careers_open_roles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.careers_open_roles TO authenticated;
GRANT ALL ON public.careers_open_roles TO service_role;

-- contact_submissions: anyone may submit, only admins may read/manage
GRANT INSERT ON public.contact_submissions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;

-- program_applications: anyone may apply, only admins may read; no updates/deletes
GRANT INSERT ON public.program_applications TO anon;
GRANT SELECT, INSERT ON public.program_applications TO authenticated;
GRANT ALL ON public.program_applications TO service_role;

-- user_roles: never exposed to anonymous visitors
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

-- Ensure future tables are not auto-granted broad access
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
