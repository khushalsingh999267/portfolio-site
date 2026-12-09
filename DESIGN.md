# DESIGN.md — Design system (canonical, keep under 200 lines)

Status: **DRAFT.** Three candidate directions live in `/lab/directions`. When Khushal picks one, delete the other two blocks below, copy the winner into `src/styles/tokens.css` as the only theme, and change Status to LOCKED.

All components read CSS variables from `src/styles/tokens.css` (exposed to Tailwind via `@theme`). Never hardcode a hex value in a component.

## Token names (shared by every direction)
| Token | Role |
|---|---|
| `--canvas` | Page background |
| `--surface` | Cards, sandbox frames, framed hero |
| `--hairline` | 1px dividers and borders |
| `--ink` | Headlines, primary prose |
| `--ink-muted` | Metadata, axis labels, captions |
| `--accent` | Primary CTA, active pipeline node, focus ring. One accent only |
| `--signal` | Data-quality warnings and failed checks ONLY |
| `--font-display` / `--font-body` / `--font-mono` | Type roles |

## Candidate A — Precision Telemetry Workbench (dark)
canvas #0B1014 · surface #131B22 · hairline #22303C · ink #EDF2F7 · ink-muted #8B9DAE · accent #14B8A6 · signal #F59E0B
Display: Bricolage Grotesque 600 · Body: IBM Plex Sans · Mono: JetBrains Mono

## Candidate B — Printed Scientific Field Notebook (light, warm)
canvas #F7F6F2 · surface #FFFFFF · hairline #DDD8CC · ink #14171A · ink-muted #5E6369 · accent #0F766E · signal #B45309
Display: Instrument Serif 400 · Body: Public Sans · Mono: IBM Plex Mono · dot-grid texture on canvas

## Candidate C — Swiss Clinical Data Index (light, stark)
canvas #FFFFFF · surface #F3F4F6 · hairline #111827 (1px, full strength) · ink #0A0A0A · ink-muted #52525B · accent #1D4ED8 · signal #C2410C
Display: Fraunces 600 (tight) · Body: IBM Plex Sans · Mono: JetBrains Mono · asymmetric 12-col grid, monospace index numbers

## Typography scale
- Display: clamp(2.5rem, 5vw, 4rem) / 1.05, tracking -0.02em
- Section heading: 1.75rem / 1.2, weight 600
- Body: 1rem / 1.65, max-width 65ch
- Mono (code, metrics, labels): 0.8125rem / 1.5, `font-variant-numeric: tabular-nums`
- Banned: Inter, Roboto, Arial, Space Grotesk, system-ui as a visible face.

## Spacing and geometry
- Base unit 4px. Card padding 24px. Component gap 24px. Section rhythm 96px (64px on mobile).
- Radius: badge 4px · button 8px · card 12px · framed outer container 20px.
- Shadows: none on resting cards (hairlines only). `0 12px 32px rgb(0 0 0 / .35)` only on popovers, drawers, modals.
- Max content width 1200px; framed hero inset 16px from viewport on mobile, 24px on desktop.

## Components
- Buttons: primary = accent fill, ink-on-accent text; secondary = hairline outline. Height 40px. Visible 2px focus ring in `--accent`, offset 2px.
- Tags: mono, 12px, hairline border, radius 4px, no fill.
- Metric: mono tabular-nums number + muted label underneath. Always cite the dataset next to the number.
- Case-study card: 60/40 split, alternates side per row, stacks on mobile (visual first).
- Sandboxes (React Flow, DuckDB-WASM, IGV.js): fixed-height container with skeleton, explicit "Load" gate, error state, mobile layout.

## Motion (motion/react)
- Animate transform and opacity only. 3–5 purposeful interactions per page.
- UI springs: damping 25, stiffness 250. Button feedback: damping 15, stiffness 400.
- Scroll reveals: ease [0.16, 1, 0.3, 1], 0.35s, stagger 60ms, once.
- Every animated component calls `useReducedMotion()` and renders statically when true.

## Prohibitions
- No purple/indigo gradients, no neon glows, no uniform 3-card grids with identical shadows.
- No all-caps eyebrow above every heading. No single colored/italic word gimmick in headlines.
- No skill percentage bars. No stock illustrations.
