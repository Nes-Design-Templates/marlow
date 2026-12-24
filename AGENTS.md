# Marlow template: rules for AI coding agents (Codex, Claude Code, Cursor…) and humans

Marlow is an open-source portfolio template for independent designers, by Nes Design. Every change must keep it
professional, consistent and reusable.

## Hard rules
1. **English only, international.** No language switcher, sample data is US/UK/EU (USD/GBP/EUR, GDPR/CCPA).
2. **Tokens only.** Colours come only from the first `:root` block in `src/styles/global.css`
   (`--bg --bg-2 --fg --muted --accent --accent-ink --glow --glow-2 --paper --paper-ink --scrim --surface --line`) and must work in every
   preset (`paper`, `ink`, `clay`). Fonts (`--display --text --label`) and corners (`--r --r-sm --r-xs`) are
   tokens too. No one-off hex values, shadows, fonts or widths.
3. **Everything is a component.** `src/components/ui/*` (Button, Card, Title, Eyebrow), `src/components/sections/*`
   (one per section), `src/components/layout/*` (Header, Footer). Pages only list sections.
4. **Sections are self-contained:** a one-line frontmatter comment saying what it is, no required props, one root element
   that receives `style` (`const { style } = Astro.props`). Animate inner elements, never the section root.
5. **Words and facts live in `src/content`**: `site.ts` (facts), `copy.ts` (every sentence). Write values out as
   literals; read them while rendering, never in module-level derived constants.
6. **Icons from libraries:** Lucide (`@lucide/astro`) through `Icon.astro`; brands from Simple Icons through
   `BrandIcon.astro`, monochrome in the current text colour. Buttons that open an outside service carry its brand icon.
7. **Motion uses the `motion` package through `src/scripts/motion.ts`** (spring presets, `reveal`, `depth`, `lift`,
   `tilt`). Mark parts of a section with `data-m` (or `data-m="words"` on a heading) and they rise in, staggered, when
   the section scrolls into view. Only transform, opacity and filter move. Nothing moves on its own forever;
   `prefers-reduced-motion` gets still pages.
8. **Nothing overflows its card; buttons in sibling cards line up. Curate, never dump.** Neighbouring sections never
   look alike.

## Checks before calling anything done
- `pnpm build` (runs `astro check`): 0 errors.
- Screenshot every page at 1440, 1100, 1000, 390 and 320 px: nothing overflows, nothing overlaps.
