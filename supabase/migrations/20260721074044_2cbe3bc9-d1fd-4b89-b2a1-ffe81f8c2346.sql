
DO $$ BEGIN
  CREATE TYPE public.contact_status AS ENUM ('new','in_progress','resolved','archived');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS status public.contact_status NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS admin_notes text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON public.contact_submissions;
CREATE TRIGGER update_contact_submissions_updated_at
BEFORE UPDATE ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION internal.update_updated_at_column();

DROP POLICY IF EXISTS "Admins update contact" ON public.contact_submissions;
CREATE POLICY "Admins update contact" ON public.contact_submissions
  FOR UPDATE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (internal.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins delete contact" ON public.contact_submissions;
CREATE POLICY "Admins delete contact" ON public.contact_submissions
  FOR DELETE TO authenticated
  USING (internal.has_role(auth.uid(), 'admin'::app_role));
