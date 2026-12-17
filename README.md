# Our Homepage

An Astro site and shared blog, based on [Cassidy Williams' Blahg template](https://github.com/cassidoo/blahg), with TinaCMS for editing.

## GitHub Pages setup

The site is configured for the project URL `https://deadclubcity.github.io/homepage/`.

1. Make this repository public to use GitHub Pages on GitHub Free. The published site is public either way. GitHub Pro is needed to publish Pages from a private repository.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. In **Settings → Secrets and variables → Actions**, add the TinaCMS credentials as repository secrets named `TINACLIENTID`, `TINATOKEN`, and `TINASEARCH`. Do not commit these values to the repository.
4. Ensure the TinaCMS project is connected to this repository's `main` branch.
5. Push to `main` or run the **Deploy to GitHub Pages** workflow manually.

The workflow builds the static site and deploys it to Pages. Posts are published when their changes reach `main`.

## Editing

Use the TinaCMS editor at `https://deadclubcity.github.io/homepage/admin/` to create posts and edit the site title and subtitle. The homepage introduction is in `src/pages/about.md`. Posts are stored as Markdown under `posts/`; uploaded media is stored under `public/assets/`.

To add an image in a post, upload it to `public/assets/` and use a Markdown link such as:

```md
![A description of the image](/assets/example.jpg)
```

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

For TinaCMS editing locally, put the same three credentials in a `.env.development` file (ignored by Git). The local preview is available at `http://localhost:4321/homepage/`, and the editor at `http://localhost:4321/homepage/admin/`.

To build and preview the production site:

```sh
npm run build
npm run preview
```

If you later use a custom domain, set `siteUrl` and `siteBasePath` in `site.config.mjs` (`siteBasePath` should be an empty string for a root-domain deployment), then update the sitemap URL in `public/robots.txt`. Astro, TinaCMS, and the media path rewrite all use this shared configuration.
