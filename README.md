# Portfolio

React + Vite + Framer Motion static site, deployed to GitHub Pages via GitHub Actions.

## Edit content (no component changes needed)
- `src/data/profile.js`: name, GitHub username, links, impact stats, focus areas, education
- `src/data/work.js`: selected work items (each tagged with a focus area) and recognition

## Run
```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Publish
1. Create a public GitHub repo (`<username>.github.io` for the root URL).
2. Push this folder to `main`.
3. Repo Settings → Pages → Source: **GitHub Actions**.

## Resume PDF
Compile your `.tex` with XeLaTeX and save it as `public/resume.pdf`.
Remove the phone number from that PDF too, since it will be public.
