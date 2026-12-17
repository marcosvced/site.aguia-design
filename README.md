# Aguia — documentation site

Source of [aguia-design.netlify.app](https://aguia-design.netlify.app/), the docs for
[Aguia](https://github.com/marcosvced/aguia-design), a lightweight responsive CSS grid & utility library.

It is a single-page Nuxt 3 app. The site is styled with the published `@devler/aguia-css` package, so every
demo runs on the real release.

## Development

```bash
yarn install
yarn dev      # http://localhost:3000
yarn build    # production build (Netlify runs this)
```

## Releasing a new Aguia version

1. Bump `@devler/aguia-css` in `package.json`.
2. Copy its `aguia.min.css` to `public/downloads/aguia-<version>.min.css`.
3. Update `version`, `date` and `changelog` in `utils/release.ts`. Header, footer, download and CDN links all read from it.
