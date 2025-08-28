# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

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
