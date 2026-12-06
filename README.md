# Portfolio

React + Vite static site, deployed to GitHub Pages via GitHub Actions.

## Edit content (no component changes needed)
- `src/data/profile.js`: name, about, GitHub username (empty hides the GitHub link and repo list), links, impact items, skills, education
- `src/data/work.js`: Lead items and recognition
- `src/data/projects.js`: projects (features, tech stack, optional screenshots in `public/projects/`)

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
The resume lives in `public/` and is linked via `resume` in `src/data/profile.js`.
To update it, replace the file (or change the name in `profile.js`).
Remove personal details like a phone number from the PDF first, since it will be public.
