# Achref Segni — Portfolio

Personal portfolio built with Next.js, React, and TypeScript. It is configured for static export and GitHub Pages.

## Run locally

Install Node.js 22 or newer, then run from this folder:

```sh
npm install
npm run dev
```

Open `http://localhost:3000` to preview the site. `npm run build` creates the deployable static site in `out/`.

## Publish on GitHub Pages

1. Push this folder's contents to the `main` branch of the `achrefsegni.github.io` repository.
2. In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes `out/` after each push to `main`.

The site uses local images in `public/images/`; replace those files to update the portrait or project artwork.