# AI Rules & Engineering Standards

This document establishes the architecture, stack conventions, and coding guidelines for the **A Square Innovations** web application. AI assistants and developers modifying this codebase must adhere strictly to these rules.

---

## 1. Tech Stack Summary

- **Framework & Build System**: React 18 with TypeScript, bundled using Vite for high-performance client-side rendering.
- **Styling & UI Utility**: Tailwind CSS with HSL-based CSS variables, dark/light theme switching, and custom glassmorphism utilities (`glass`, `laser-card`, `cta-gold`, `lux-field`).
- **Component Primitives**: Radix UI primitives with [shadcn/ui] patterns for accessible, unstyled baseline UI components.
- **Animations & FX**: Framer Motion for micro-interactions (`Reveal`, `Magnetic`), canvas-based particle backdrops, and interactive custom cursor/trail FX (`InteractionFX`).
- **Routing**: React Router v6 (`react-router-dom`) with route-level lazy loading (`React.lazy`) and idle prefetching.
- **State & Data Fetching**: TanStack React Query v5 for asynchronous state management and cached data synchronization.
- **Form Management & Validation**: Zod schema validation integrated with custom forms and Supabase integrations.
- **Backend & Database**: Supabase (`@supabase/supabase-js`) for Postgres database, authentication, and application permissions.
- **Icons**: Lucide React (`lucide-react`) for consistent icon imagery.
- **Notifications**: Sonner (`sonner`) and Radix Toast for feedback and notifications.

---

## 2. Library & Architectural Guidelines

### Routing & Page Structure
- Keep all top-level application routes configured inside `src/App.tsx`.
- All standard page views reside under `src/pages/` (e.g., `Home.tsx`, `About.tsx`, `Academy.tsx`, `Services.tsx`, `Contact.tsx`, `Careers.tsx`, `Admin.tsx`, `Auth.tsx`).
- Reusable page layouts and wrappers live inside `src/components/Layout.tsx`.

### UI Component & Styling Rules
- **Tailwind First**: Always use Tailwind CSS utilities for layout, spacing, and styling.
- **Color Variables**: Never hardcode hex codes or arbitrary inline HSL values for standard elements. Utilize theme CSS variables (`hsl(var(--primary))`, `hsl(var(--background))`, `hsl(var(--surface))`).
- **Icons**: Exclusively use `lucide-react`. Do not introduce secondary icon libraries unless explicitly required.
- **Interactive FX**: Wrap key interactive CTA elements in `<Magnetic>` or use standard CTA classes (`cta-gold`, `cta-ghost`). Use `<Reveal>` or `<LaserCard>` for card surfaces requiring hover animations or scroll reveals.

### Data Fetching & Supabase Integration
- All direct database operations use the Supabase client initialized in `@/integrations/supabase/client`.
- Wrap asynchronous queries with TanStack React Query (`useQuery`, `useMutation`) for caching and query invalidation where appropriate.
- User authentication and role-based checks (e.g., `admin` role) should be handled using Supabase Auth and checked against `user_roles`.

### Validation & Forms
- Always define input validation schemas using `zod`.
- Show contextual feedback using `sonner` (`toast.success()`, `toast.error()`).

### File Organization
- Keep component files under `src/components/`.
- UI primitives are located in `src/components/ui/`. Do not directly modify core shadcn components unless making global styling adjustments.
- Shared content, site metadata, and configuration constants belong in `src/lib/content.ts` and `src/lib/site.ts`.

---

## 3. General Principles

1. **Clean Code & Simplicity**: Prefer simple, elegant solutions over complex over-engineering.
2. **Zero Hardcoded Placeholders**: Keep real content or structured fallbacks in place.
3. **Responsive & Mobile-First**: Ensure layouts render smoothly across mobile, tablet, and desktop viewports.
4. **Accessibility & Reduced Motion**: Honor `prefers-reduced-motion` for animations and interactive FX.