# Mythili Kumar — Portfolio & Digital Resume

All portfolio sections, the **View Resume** modal, the **Digital Resume** page (`#/resume`), and the downloadable PDF resume (`Mythili_Kumar_Resume.pdf`) read directly from one file:

`src/data/portfolioData.ts`

## Automatic Updates (GitHub + Live Portfolio)

1. Update your resume details in `src/data/portfolioData.ts` (either directly on GitHub or here and sync to GitHub).
2. Every push to `main` automatically triggers `.github/workflows/deploy.yml` to rebuild the site and publish the latest version to GitHub Pages.
3. In your GitHub repository under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

## Local Development

```bash
npm install
npm run dev
npm run build
```
