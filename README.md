# Friendship School Studio

Class 8 coding showcase about Friendship School by Samiha Jannatul Akter, featuring bilingual (Bangla & English) campus photography, daily study methods, and an interactive workshop feedback and quiz builder with live visual breakdowns.

## Run Locally in Browser

Because this project uses React, TypeScript, and Vite, run the dev server (or build) rather than opening the source `index.html` directly over `file://`:

```bash
npm install
npm run dev
```

To build the production static site into `dist/`:

```bash
npm run build
npm run preview
```

## Deploy Live on GitHub Pages

This repository includes an automatic GitHub Pages workflow at `.github/workflows/deploy.yml` and relative asset paths (`base: './'` + ES-imported images), so it works on any repository subpath (`https://<username>.github.io/<repo>/`).

1. Push this project to GitHub on the `main` (or `master`) branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. GitHub will automatically run `npm run build` and publish `dist/index.html` as your live site.
