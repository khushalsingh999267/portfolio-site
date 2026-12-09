# portfolio-site

Portfolio of Khushal Singh, bioinformatics & data engineer. Live at <https://khushalsingh999267.github.io/portfolio-site/>.

Astro 7 + React islands + Tailwind v4, fully static, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main` (and weekly, to refresh GitHub activity).

```bash
npm ci
npm run dev      # http://localhost:4321/portfolio-site/
npm run build
```

- `PRODUCT.md`: positioning, personas, flagship projects, section flow, non-goals.
- `DESIGN.md`: the locked design system (Scientific Field Notebook).
- `CLAUDE.md`: rules for AI coding agents working in this repo.
- Project content lives in `src/content/`. Every number there comes from a linked repo or the paper.
- Drop the final resume at `public/resume.pdf` and the nav shows a download button automatically.
