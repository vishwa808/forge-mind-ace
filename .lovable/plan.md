## Quick review of the site

Strengths: clean structure (Home/Services/Academy/About/Careers/Blog/Contact), consistent design tokens via HSL CSS variables, nice command-center hero with particle field, scroll-reveal + interaction FX with a user-tunable control panel, footer with WhatsApp/Gmail/Instagram/X.

Suggestions (light-touch, separate from the recolor):
- Add real WhatsApp number + Gmail address (currently placeholders).
- Add SEO meta/OG tags per route and a favicon matching the new palette.
- Add testimonials / client logos strip on Home for trust.
- Tone down FX defaults slightly on first load so first-time visitors aren't overwhelmed (the panel still lets power users crank it up).
- Compress founder image (`founder-vishwa.jpeg`) for faster LCP.

I can do any of these in a follow-up — this plan focuses on your main ask: the recolor.

## New theme: Midnight Emerald (Balanced Premium)

A deep emerald base with champagne-ivory text and a subtle platinum/teal accent. Reads as luxury without overlapping your brother's black-and-gold site.

Palette (HSL):
- Background base: `158 38% 6%`  (near-black emerald)
- Surface: `158 32% 9%`
- Surface elevated: `158 28% 13%`
- Foreground / text: `40 30% 94%` (champagne ivory)
- Primary (emerald): `158 60% 42%` with glow `158 70% 58%`
- Accent (warm champagne): `38 55% 70%`
- Muted: `158 12% 20%` / muted-foreground `150 10% 72%`
- Border: `158 20% 18%`

Gradients:
- Hero: emerald radial top + champagne radial bottom-right over deep emerald base.
- Primary: emerald → emerald-glow.
- Border accent: emerald → champagne fade.

Shadows:
- Glow: emerald at 30% opacity.
- Elegant: champagne at 25% opacity.

## Files to change

1. `src/index.css`
   - Replace all `--background/--surface/--card/--popover/--primary/--secondary/--muted/--accent/--border/--input/--ring` HSL values (both `:root` and `.dark`) with the palette above.
   - Update `--gradient-hero`, `--gradient-primary`, `--gradient-border`, `--shadow-glow`, `--shadow-elegant`.
   - Update sidebar tokens to match.
   - Update `::selection` (already uses `--primary`, no change needed).
   - Tweak FX trail default hue variable: change `--fx-hue, 43` fallback to `158` so cursor comets glow emerald.

2. `src/components/HeroBackground.tsx`
   - Replace hard-coded `hsla(43, 80%, 60%, ...)` and `hsla(43, 80%, 55%, ...)` with emerald hues (`158, 60%, 55%`) for particles + connecting lines.

3. Quick scan + fix any other hard-coded gold/ruby HSLs:
   - Search for `hsl(43`, `hsl(357`, `hsla(43`, `hsla(357` across `src/**` and update those literals to emerald / champagne equivalents (most styling already uses tokens, so this should be a small list).

4. Optional polish:
   - Update favicon tint (if a colored SVG exists in `public/`).
   - Verify `Logo.tsx` still reads well on the new background; if it uses gold fill, switch to champagne ivory.

No component structure, layout, or copy changes. No new dependencies. The interaction FX, control panel, animations, and footer all keep working — they automatically pick up the new tokens.

## Acceptance check
- Whole site shifts from black/gold to deep emerald with champagne accents.
- Buttons, chips, hero glow, cursor trail, ripples, hover lifts all use the new palette.
- Contrast remains AA on body text and CTAs.
- No broken visuals on Home, Services, Academy, About, Careers, Blog, Contact, Auth, Admin.
