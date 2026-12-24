# Rail

Start building your app and keep your agent on the rails.

Rail creates a ready-to-code Vite or Next.js React app with strict TypeScript,
linting, formatting, pre-commit checks, and dependency age gates. This lets your agents iterate with forced clean code, best practices, and stay safe from supply-chain attacks.

## What Rail sets up

- Vite or Next.js App Router (static export or server)
- React 19 and TypeScript 6
- ESLint with `eslint-config-complete`
- Prettier with sorted imports
- Husky and lint-staged checks for generated Git repositories
- Package-age gating for supply-chain security
- VS Code linting and formatting settings
- Minimal CSS by default with an optional styled starter
- Optional Lucide React and TanStack React Query

## Create an App

### npm

```bash
npm create rail@latest
```

### yarn

```bash
yarn create rail
```

### pnpm

```bash
pnpm create rail@latest
```

### bun

```bash
bun create rail@latest
```

Use `--vite` (default), `--next` for static export, or `--next-server` for full-stack Next.js. Pass `--styled` to include the design tokens.

Full CLI usage, flags, and repository behavior are documented in
[`docs/CLI.md`](./docs/CLI.md).
