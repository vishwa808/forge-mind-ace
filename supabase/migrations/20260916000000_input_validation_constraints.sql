-- Input Validation Constraints
-- Adds DB-level CHECK constraints to public submission tables.
--
-- These constraints serve as defense-in-depth: the API layer already enforces
-- tight limits via Zod, but a direct Supabase client call using the anon key
-- can bypass that layer. DB-level checks prevent unbounded payloads from
-- being inserted regardless of how the INSERT reaches the database.
--
-- Run after: 20260915000000_security_hardening.sql

-- ============================================================================
-- contact_submissions
-- ============================================================================

-- Enforce field-length limits that match the API-layer Zod schema.
-- Without these, an attacker with the anon key could insert multi-MB strings.

DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_name_length_check
    CHECK (length(name) <= 200);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_email_length_check
    CHECK (length(email) <= 320);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_message_length_check
    CHECK (length(message) <= 5000);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_phone_length_check
    CHECK (phone IS NULL OR length(phone) <= 40);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Basic email format sanity-check. Supabase allows any text in a text column,
-- so "not-an-email" is perfectly valid from the DB's perspective. The Zod
-- schema already enforces proper format, but this constraint prevents obvious
-- garbage from being inserted via a direct anon INSERT.
DO $$ BEGIN
  ALTER TABLE public.contact_submissions
    ADD CONSTRAINT contact_submissions_email_format_check
    CHECK (
      email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ============================================================================
-- program_applications
-- ============================================================================

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_full_name_length_check
    CHECK (length(full_name) <= 200);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_email_length_check
    CHECK (length(email) <= 320);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_motivation_length_check
    CHECK (motivation IS NULL OR length(motivation) <= 5000);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_experience_length_check
    CHECK (experience IS NULL OR length(experience) <= 2000);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_education_length_check
    CHECK (education IS NULL OR length(education) <= 500);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_phone_length_check
    CHECK (phone IS NULL OR length(phone) <= 40);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE public.program_applications
    ADD CONSTRAINT program_applications_email_format_check
    CHECK (
      email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
