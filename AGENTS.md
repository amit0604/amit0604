# Agent instructions

## Design system (required before UI work)

Before changing any UI, layout, styling, or visual components:

1. Read `DESIGN.md` in the project root if it exists.
2. If a design pack is present, find the included stylesheet (`system.css` or `tailwind.css`, usually under `css/`), import it once, and preserve companion stylesheets (such as `variables.css`), fonts, and assets. Use `html/preview.html` as a reference when available.
3. If `DESIGN.md` is not present, preserve the quiet Tigran-like visual language in `src/index.css`: Instrument Sans, ~680px reading column, black / white / beige only, text-first hero, calm work list, avatar only in About. Dark by default. Avoid loud marketing CTAs, oversized display type, and saturated accents.
4. Explain any conflicts with existing styles before making broad changes.
5. Prefer editing tokens and section components under `src/components/` rather than inventing parallel CSS systems.
