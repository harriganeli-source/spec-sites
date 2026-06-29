# new-spec-site

A spec site built with [Vite](https://vitejs.dev/) + TypeScript. The
specification content lives in [`src/spec.ts`](src/spec.ts); the rest renders it.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
```

## Editing the spec

Open `src/spec.ts` and edit the `spec` object — title, tagline, version, and
the `sections` array. The page and its navigation update automatically from
that data.

## Layout

```
new-spec-site/
├── index.html        # entry HTML
├── src/
│   ├── main.ts       # renders the spec into the page
│   ├── spec.ts       # the spec content (edit this)
│   └── style.css     # styles
├── tsconfig.json
├── vite.config.ts
└── package.json
```
