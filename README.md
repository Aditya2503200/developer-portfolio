# Developer portfolio

A static developer portfolio with a CareerPilot case study. Node builds plain HTML and CSS with no package dependencies.

## Preview

Use Node.js 20 or newer. From the project directory:

```powershell
npm run build
npm run preview
```

Open http://127.0.0.1:3100/. The preview listens only on loopback and exits if the port is already in use.

## Personalize

Edit `portfolio.mjs` with your public display name, email, GitHub, LinkedIn and optional public CareerPilot repository link. Leave fields blank to hide them. The case study copy lives in `site/index.html`. Use synthetic screenshots if you add images of CareerPilot.

## Publish from GitHub

Create a GitHub repository and select **Settings → Pages → Source → GitHub Actions**. Once the profile and selected public links are ready, connect the repository and push `main`:

```powershell
git add .
git commit -m "Build developer portfolio"
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

Open the publishing workflow on GitHub Actions to find the deployed Pages URL. Relative asset links also work for repo sites under `/REPOSITORY/`. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
