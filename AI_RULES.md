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

<!-- nitro:start -->

## Nitro Server Layer

This project has a Nitro server layer for backend API routes. A `nitro.config.ts` at the app root sets `serverDir: "./server"` — do not move or remove it.

### vite.config.ts

`vite.config.ts` already imports `nitro` from `"nitro/vite"` and registers `nitro()` as the LAST entry in the `plugins` array. Do not move it earlier — it must run after Vite's module-transform middleware, otherwise Nitro's SPA fallback intercepts Vite internal URLs (`/src/*.tsx`, `/@vite/client`, `/@react-refresh`, `/@fs/*`) and returns `index.html`, breaking the preview.

### API Route Conventions

- Write routes in `server/routes/api/` (NEVER top-level `/api/`).
- Dynamic routes: `[param].ts`. Method-specific: `hello.get.ts`, `hello.post.ts`.
- Runtime config: `useRuntimeConfig()` (env vars prefixed with `NITRO_`).

### Imports — read carefully

Imports come from two different sources:

- `defineHandler` and `useRuntimeConfig` are imported from **`"nitro"`**.
- **Every request/response helper comes from `"nitro/h3"`** — Nitro v3 re-exports h3 utilities through that subpath. Common ones: `readBody`, `readValidatedBody`, `getQuery`, `getRouterParam`, `getRouterParams`, `createError`, `sendError`, `setResponseStatus`, `getRequestHeaders`, `getRequestURL`, `setCookie`, `getCookie`, `deleteCookie`.

Worked example — `server/routes/api/todos.post.ts`:

```ts
import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";

export default defineHandler(async (event) => {
  const body = await readBody<{ title?: string }>(event);
  if (!body?.title) {
    throw createError({ statusCode: 400, statusMessage: "title is required" });
  }
  return { ok: true, title: body.title };
});
```

### Server-side packages

Any package used inside `server/` (database drivers like `@neondatabase/serverless`, auth SDKs, third-party API clients) must be in `package.json`. Add it before writing the first server file that imports it. NEVER import these from `src/` — code under `src/` ships to the browser, so importing server packages there leaks them and usually breaks the build.

### Common mistakes

- `import { readBody } from "nitro"` → wrong. h3 utilities are not exported from `"nitro"`. Use `"nitro/h3"`.
- `import { readBody } from "h3"` → wrong. Even though Nitro is built on h3, you import through `"nitro/h3"` (the version Nitro re-exports), not `"h3"` directly.
- `nitro()` placed before `react()` in `plugins` → wrong. Must be the LAST entry, otherwise the SPA fallback intercepts Vite internals.
- Omitting `nitro()` from `vite.config.ts` entirely → `/api/*` returns `index.html` instead of JSON.
- Importing server-only packages or referencing server-only env vars (`process.env.DATABASE_URL`, secrets) from `src/` → wrong. The Vite client bundle is public; this leaks them. Server code lives in `server/` only.

<!-- nitro:end -->
