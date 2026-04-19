
# A Square Innovations — Corporate Website

A dark-themed, high-tech "command center" website with subtle motion, built around the brand: Deep Navy (#001F3F), Electric Cyan (#00D2FF), white. Geometric sans (Poppins/Montserrat). Tagline: *Forge the Mind. Rule the Machine.*

## Pages & structure

1. **Home (The Nexus)** — animated hero (particle/grid command-center bg), tagline, dual CTAs (Hire Us / Join Academy), service pillars, **Ambassador Program highlight card**, featured projects, vision strip, contact CTA.
2. **About Us** — story, vision, mission, core values (4 animated cards), founder bio (Vishwa M).
3. **Services** — Enterprise Tech Architecture, Strategic Innovation, Ecosystem Development. Each with sub-services + tech stack chips.
4. **Academy** — Internships, Courses, **A Square Ambassador Program (dedicated section)**. Each program card has an **Apply** button → opens a per-program application form (saved to DB).
5. **Careers / Placement** — placement philosophy, partner companies (mock/coming soon), open roles list (DB-driven, empty state ok).
6. **Blog / Insights** — article list page + article detail (DB-driven, simple admin via Supabase for now).
7. **Contact Us** — full form (Name, Email, Phone, Inquiry Type [Corporate/Student], Message) → saves to DB, sends email notification, plus WhatsApp deep-link button. Office info hidden until provided.

Global: sticky dark nav with cyan accent underline, mobile hamburger, footer with social (LinkedIn, GitHub), legal, scroll-to-top.

## Backend (Lovable Cloud)

- Tables: `contact_submissions`, `program_applications` (with program_type), `blog_posts`, `careers_open_roles`.
- RLS: public insert on submission/application tables; public read on published blog posts and active roles.
- Admin viewer page (`/admin`) gated by user role (`admin` in `user_roles` table) to view submissions, applications, and manage blog posts / roles.
- Edge function `send-inquiry-notification` to email each new contact submission and application to your official email (Lovable Email infra; you'll set domain after approval).
- WhatsApp deep link generated from your number (hidden until you provide it).

## Design system

- HSL tokens in `index.css`: deep navy bg, cyan primary, soft navy surfaces, white text, muted gray.
- Components: hero with animated grid + floating particles (CSS/Canvas, lightweight), gradient borders on cards, hover glow on CTAs, cyan underline link animation, fade-in/slide-up on scroll for sections.
- Cards for services, projects (3 portfolio items provided), academy programs, ambassador feature.
- Fully responsive, mobile-first, accessible (semantic HTML, focus rings, alt text).

## Content handling

- Office address, phone, WhatsApp, email, Maps link, domain → fields **left hidden** until you supply values; placeholder-free UI.
- Founder bio + 3 portfolio items + services + values → seeded from your brief.

## Out of scope (v1)

- Student portal with login/dashboard (we'll do static + apply forms only).
- Real testimonials (kept as "Strategic Partners — coming soon").
- Hosting setup (recommendation: deploy via Lovable + custom domain when ready).

After approval I'll scaffold the design system, build the pages, set up Cloud (DB, RLS, admin role, email function), and wire the apply/contact flows.
