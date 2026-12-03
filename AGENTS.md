<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Commands

- Package manager: **npm** (`package-lock.json` present; do not switch).
- `npm run dev` — Turbopack dev server. Also regenerates route type helpers and rewrites the managed `AGENTS.md` blocks above.
- `npm run lint` — `eslint` (flat config). **Currently fails with 2 pre-existing errors** in shadcn-generated files (`src/components/ui/carousel.tsx`, `src/hooks/use-mobile.ts`, rule `react-hooks/set-state-in-effect`). Do not treat those as regressions you caused; fix only if asked.
- Typecheck: `npx tsc --noEmit` (no `typecheck` script). Must pass; no test suite exists.
- Order before finishing: typecheck → lint (ignore the two known errors).

## Stack facts (Next.js 16.5.0)

- App Router under `src/`; path alias `@/*` → `./src/*`.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. Data fetching follows the **Cache Components** model (`"use cache"`, Suspense around runtime data) — read `node_modules/next/dist/docs/app/getting-started/caching.md` before adding data access. React Compiler is on: avoid manual `memo`/`useMemo` noise.
- Route props use globally generated helpers with no import: `PageProps<'/'>`, `LayoutProps<'/'>` (see `src/app/layout.tsx`). Available after `next dev` / `next build` / `next typegen`.
- Tailwind CSS **v4**, CSS-first (no `tailwind.config`); loaders wired via Turbopack in `next.config.ts`. Theme tokens live in `src/app/globals.css`.

## UI / shadcn conventions

- `components.json` style is **`base-nova`** with **Base UI** primitives (`@base-ui/react`) — **not Radix**. Import e.g. `import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"`.
- Class merging uses the **`cn` package** directly (`import { cn } from "cn"`), not `clsx`+`tailwind-merge`. `src/lib/utils.ts` only re-exports it for shadcn aliases.
- Add components with `npx shadcn add <name>` (CLI is a dependency); generated code lands in `src/components/ui/`.
- `src/lib/highlighter.tsx` is a curated Shiki setup — new languages must be added to its `languages` map (lazy imports).

## Managed file

Do not delete or edit the `<!-- BEGIN:nextjs-agent-* -->` blocks; `next dev` restores them. Keep the rest of `AGENTS.md` outside those markers.
