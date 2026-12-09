# CLAUDE.md

Portfolio site for Khushal Singh (bioinformatics + data engineering). Astro 7 + React islands + TypeScript + Tailwind v4, static, deployed to GitHub Pages under base `/portfolio-site`.

Read @PRODUCT.md and @DESIGN.md before editing any UI file or copy.

## Frontend craft and anti-slop directive
You tend to converge toward generic "AI slop" output. Reject that.
- Point of view first: state which DESIGN.md direction and tokens a change uses before writing markup.
- Banned: Inter, Roboto, Arial, Space Grotesk; purple-to-indigo gradients; identical 3-card SaaS grids; all-caps eyebrows on every heading; colored single-word headline gimmicks; "passionate", "leveraging", "cutting-edge".
- Composition: framed layouts, generous whitespace, hairline depth. Not flat boxes, not glows.
- Copy: active, concise, technical, from the reviewer's side. Every number must come from PRODUCT.md or a linked repo. Never invent metrics, testimonials or logos.
- Quality floor: AA contrast, visible keyboard focus, working mobile layout, `prefers-reduced-motion` respected.
- Colours only via CSS variables / Tailwind theme tokens from `src/styles/tokens.css`. No raw hex in components.

## Workflow rules
- Clustered prompting: one page section per change, with all its states (loading, empty, error, mobile). Don't touch files outside that section.
- Heavy libraries (React Flow, DuckDB-WASM, IGV.js) are `client:visible` or `client:only` islands inside fixed-height containers, behind a load button.
- Sample data for sandboxes lives in `public/data/`, kept small (< 2 MB each).
- If the same mistake happens twice, add a rule here.

## Commands
- `npm run dev` · `npm run build` · `npm run preview`
- QA before launch: `npx impeccable detect src/`, Lighthouse (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≈ 0), keyboard pass.
