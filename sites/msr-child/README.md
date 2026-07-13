# msr-child

A spec site documenting the [Montessori School of Rochester](https://msrchild.org)
(msrchild.org), built with [Vite](https://vitejs.dev/) + TypeScript. The content
lives in [`src/spec.ts`](src/spec.ts); the rest renders it.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
```

## Editing the content

Open `src/spec.ts` and edit the `spec` object — title, tagline, contact
details, and the `sections` array. Each section's `body` is an array of
strings, one paragraph per entry. The page and its navigation update
automatically from that data.

## Layout

```
msr-child/
├── index.html        # entry HTML
├── src/
│   ├── main.ts       # renders the content into the page
│   ├── spec.ts       # the site content (edit this)
│   └── style.css     # styles
├── tsconfig.json
├── vite.config.ts
└── package.json
```
