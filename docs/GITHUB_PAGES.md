# GitHub Pages setup (one-time)

The catalog deploy workflow (`.github/workflows/pages.yml`) publishes to:

**https://sergiotanakai.github.io/tanaka-skills-catalog/**

GitHub Actions cannot create the Pages site automatically on first run (the `GITHUB_TOKEN` lacks permission). A repository **admin** must enable Pages once.

## Steps

1. Open **Settings → Pages** for this repository:  
   [github.com/SergioTanakAI/tanaka-skills-catalog/settings/pages](https://github.com/SergioTanakAI/tanaka-skills-catalog/settings/pages)
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. Re-run the deploy workflow:
   - **Actions** → **Deploy GitHub Pages** → **Run workflow** (branch `main`),  
   - or push any commit to `main`.

When the workflow succeeds, the live catalog URL above should load the Vite build (assets under `/tanaka-skills-catalog/`).

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Get Pages site failed` / Not Found | Complete steps 1–2 above. |
| `Create Pages site failed` / Resource not accessible | Same — enable Pages in Settings; do not rely on workflow auto-enablement. |
| 404 on CSS/JS | Confirm `portal/vite.config.ts` uses `base: "/tanaka-skills-catalog/"`. |