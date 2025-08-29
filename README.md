# JSONForms Cards Renderers

Custom array renderer for JSON Forms that displays array items as cards instead of tables.

## Local development

- Run the demo app:

```bash
pnpm dev
```

This runs the Vite app using `src/App.tsx`, where the renderer is registered and a sample form is shown.

## Build the library

- Build types and bundles to `dist/`:

```bash
pnpm build
```

Outputs:
- ESM: `dist/index.es.js`
- UMD: `dist/index.umd.js`
- Types: `dist/index.d.ts`

Keep the demo app build separate if needed:

```bash
pnpm build:app
```

## Using locally in another project

From this repo root:

```bash
pnpm build
pnpm pack
```

This will create a tarball like `jsonforms-cards-renderers-0.1.0.tgz`.
In your consumer project:

```bash
pnpm add /absolute/path/to/jsonforms-cards-renderers-0.1.0.tgz
```

Then register the renderer:

```ts
import { cardArrayRendererTester, CardArrayRenderer } from 'jsonforms-cards-renderers';

const renderers = [
  ...vanillaRenderers,
  { tester: cardArrayRendererTester, renderer: CardArrayRenderer },
];
```

Alternatively, use a workspace link:

```bash
pnpm add ../jsonforms-cards-renderers
```

## Publish to npm

1. Ensure version is bumped in `package.json`.
2. Login once: `npm login`.
3. Publish:

```bash
pnpm build
npm publish --access public
```

## Peer dependencies

This package marks React and JSON Forms packages as externals/peers. Install them in the consumer app:

- react, react-dom
- @jsonforms/core, @jsonforms/react, @jsonforms/vanilla-renderers
