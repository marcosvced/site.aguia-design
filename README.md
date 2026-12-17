# Aguia — documentation site

Source of [aguia-design.netlify.app](https://aguia-design.netlify.app/), the docs for
[Aguia](https://github.com/marcosvced/aguia-design), a lightweight responsive CSS grid & utility library.

It is a single-page Nuxt 3 app. The site is styled with the published `@devler/aguia-css` package, so every
demo runs on the real release.

## Development

```bash
yarn install
yarn dev      # http://localhost:3000
yarn generate # static build in dist/ (Netlify runs this)
```

## How the code examples work

- Every live demo lives in `examples/*.html` and is rendered with `<DemoBlock :code="…">`. The same HTML is shown
  as the snippet, minus the classes that only style the docs (`a-*`, `m-*`, `-bordered`, `-radius`; see
  `utils/snippet.ts`), so the code on the page is always the code that runs.
- Code-only snippets use `<CodeBlock :code lang>`; installation options use `<CodeTabs>`.
- Highlighting is done by [Shiki](https://shiki.style/) at build time with a theme based on the site palette
  (`utils/shiki-theme.ts`). The highlighted HTML is inlined in the page, so no highlighter ships to the browser.

## Releasing a new Aguia version

1. Bump `@devler/aguia-css` in `package.json`.
2. Copy its `aguia.min.css` to `public/downloads/aguia-<version>.min.css`.
3. Update `version`, `date` and `changelog` in `utils/release.ts`. Header, footer, download and CDN links all read from it.
