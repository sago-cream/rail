# CLI Advanced Usage

- `[dir]`: scaffold into a new directory instead of the current one
- `--vite`: scaffold a Vite app without showing the framework prompt
- `--next`: scaffold a Next.js App Router static export into `dist/`
- `--next-server`: scaffold a full-stack Next.js App Router app with `next start`
- `--bun`: use Bun for the scaffolded app and write `bunfig.toml`
- `--npm`: use npm for the scaffolded app and write `.npmrc`
- `--pnpm`: use pnpm for the scaffolded app and write `pnpm-workspace.yaml`
- `--yarn`: use Yarn for the scaffolded app and write `.yarnrc.yml`
- `--styled`: include the styled starter and design tokens without showing the
  styling prompt
- `--minimal`: include only a minimal global CSS reset (default) without showing the
  styling prompt
- `--lucide`: include Lucide React without showing the icon prompt (default)
- `--noLucide`: omit Lucide React without showing the icon prompt
- `--query`: include TanStack Query and its provider without showing the query
  prompt
- `--noQuery`: omit TanStack Query without showing the query prompt (default)
- `--open`: open the browser when a Vite dev server starts
- `--noOpen`: do not open the browser when a Vite dev server starts (default)
- `--noInstall`: skip the default dependency installation step
- `--noRepo`: skip the interactive repository prompt and leave git
  uninitialized

Interactive runs prompt for the framework, package manager, starter styling,
Lucide React, TanStack Query, and Vite browser opening. Non-interactive runs
default to Vite, Bun, minimal CSS, Lucide enabled, TanStack Query disabled, and
browser opening disabled unless overridden by the flags above.

When the CLI creates a git repository, it keeps the Husky pre-commit hook and
runs lint-staged with the selected package manager. Repo-less scaffolds omit
that git-only tooling.

Both Next.js modes start with a server component at `src/app/page.tsx`.
Add routes under `src/app/`. Only the optional Query provider needs a client boundary.
Use `--next-server` for APIs that handle requests at runtime.

## Dependency versions

Stable dependencies use compatible version ranges. Optional dependencies are
maintained in `packages/create-rail/bin/dependency-versions.mjs`; major upgrades
are reviewed separately.

New apps resolve dependencies during installation and generate their own lockfile.
Commit that lockfile to keep subsequent installs reproducible. Rail keeps a
seven-day release-age gate in the selected package manager's configuration.

The generated `packageManager` field records the selected package manager's
installed version. If it is unavailable when using `--noInstall`, the field is
omitted until you install and configure your package manager.

## Smoke Test

Run `bun run test:build` to install and check all three starters in temporary directories with Bun.

Run the local CLI end-to-end with a temporary target directory:

```bash
bun run smoke
```

That runs the full interactive flow, including git/GitHub setup when available.

Skip repo setup or pass through other CLI flags when needed:

```bash
bun run smoke -- --noRepo
bun run smoke -- --npm --noInstall
bun run smoke -- --next --noInstall --noRepo
bun run smoke -- --vite --npm --minimal --noLucide --query --noInstall --noRepo
```
