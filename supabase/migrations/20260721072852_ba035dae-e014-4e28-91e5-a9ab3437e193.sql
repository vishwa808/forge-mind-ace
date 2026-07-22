
-- 1. Internal schema not exposed to the Data API
CREATE SCHEMA IF NOT EXISTS internal;
GRANT USAGE ON SCHEMA internal TO anon, authenticated, service_role;

-- 2. Recreate SECURITY DEFINER functions in internal schema
CREATE OR REPLACE FUNCTION internal.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;
REVOKE ALL ON FUNCTION internal.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION internal.has_role(uuid, public.app_role) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION internal.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 3. Recreate RLS policies to use internal.has_role
DROP POLICY IF EXISTS "Admins manage posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Admins read all posts" ON public.blog_posts;
CREATE POLICY "Admins manage posts" ON public.blog_posts FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins read all posts" ON public.blog_posts FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins manage roles" ON public.careers_open_roles;
DROP POLICY IF EXISTS "Admins read all roles" ON public.careers_open_roles;
CREATE POLICY "Admins manage roles" ON public.careers_open_roles FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins read all roles" ON public.careers_open_roles FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins read contact" ON public.contact_submissions;
CREATE POLICY "Admins read contact" ON public.contact_submissions FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins read applications" ON public.program_applications;
CREATE POLICY "Admins read applications" ON public.program_applications FOR SELECT TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins manage all roles" ON public.user_roles;
CREATE POLICY "Admins manage all roles" ON public.user_roles FOR ALL TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::public.app_role));

-- 4. Recreate triggers to use internal.update_updated_at_column
DROP TRIGGER IF EXISTS blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

DROP TRIGGER IF EXISTS careers_open_roles_updated_at ON public.careers_open_roles;
CREATE TRIGGER careers_open_roles_updated_at BEFORE UPDATE ON public.careers_open_roles
  FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

-- 5. Drop the now-unused public SECURITY DEFINER function surface
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);
DROP FUNCTION IF EXISTS public.update_updated_at_column();

-- 6. Remove pg_graphql exposure entirely (app uses REST/PostgREST only)
DROP EXTENSION IF EXISTS pg_graphql CASCADE;
