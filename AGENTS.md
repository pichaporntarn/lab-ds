# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repository.

## What this is

`@tarnpcp/lab-ds` is a public React + TypeScript design system published to npm as a **compiled package**. Components come from the `week-1-lab` Next.js app and are based on [shadcn/ui](https://ui.shadcn.com)'s `base-luma` style: **Base UI** primitives (`@base-ui/react`), **Hugeicons**, and Tailwind CSS v4 written as `@apply` in per-component CSS files. Unlike shadcn, consumers do not copy source. They install the package and import components:

```tsx
import { Button } from "@tarnpcp/lab-ds";
import "@tarnpcp/lab-ds/styles.css"; // once, e.g. in the Next.js root layout
```

The primary consumers are **Next.js App Router** apps, so every published module must work in React Server Components (see "RSC safety" below).

## Stack

- **pnpm**, version pinned by `packageManager` in `package.json` (the published library lives in `packages/ui`; the root `package.json` is a private workspace root that holds lint/format tooling and declares `workspaces` for npm; `apps/*` holds private, unpublished apps such as `apps/storybook`). Workspaces are listed in both `pnpm-workspace.yaml` (for pnpm) and the root `workspaces` field (so `npm publish -w packages/ui` works). Dependency build scripts are blocked unless listed under `allowBuilds` in `pnpm-workspace.yaml` (currently `esbuild`, `@parcel/watcher`).
- **React** as a peer (`^18 || ^19`) + **TypeScript** (strict). TS is pinned to `~6.0` because `typescript-eslint` doesn't support newer versions yet. Don't bump it past what `typescript-eslint` allows.
- **Tailwind CSS v4**, CSS-first config (`@theme` in CSS, no `tailwind.config.js`)
- **tsup** for the JS build (ESM + CJS + `.d.ts`/`.d.cts`)
- **Storybook** (`@storybook/react-vite`, with the docs, a11y, vitest and mcp addons) in `apps/storybook`, for docs, playground and browser tests of each story
- **Vitest** + React Testing Library (jsdom, globals enabled) for tests
- **ESLint + Prettier** for lint and format (`prettier-plugin-tailwindcss` sorts classes in `cn()` calls and `@apply` rules)
- **Changesets** for versions and changelogs, with **manual npm publishing**. Pushes to `develop` produce beta snapshot tarballs in CI. See `RELEASING.md`. Licensed MIT (`LICENSE`).

## Commands

Run these from the repo root. `build`, `typecheck` and `test` forward to `packages/ui` with `pnpm --filter @tarnpcp/lab-ds`.

```bash
pnpm install
pnpm storybook          # dev: Storybook (apps/storybook) on http://localhost:6006
pnpm build              # tsup (JS + types) + Tailwind CLI (dist/styles.css) + docs (dist/docs/*.md)
pnpm typecheck          # tsc --noEmit
pnpm lint               # eslint .
pnpm format             # prettier --write .
pnpm test               # vitest run
pnpm test:watch         # vitest
pnpm --filter @tarnpcp/lab-ds exec vitest run src/components/button/button.test.tsx   # single file
pnpm --filter @tarnpcp/lab-ds exec vitest run -t "applies variant and size"            # single test by name
pnpm build-storybook    # static Storybook into apps/storybook/storybook-static/
pnpm test:storybook     # run every story as a headless Chromium test (play functions, a11y)
```

Releases follow `RELEASING.md`. A PR that changes `packages/ui` adds a changeset (`pnpm changeset`). Stable releases run `pnpm changeset version` on `main`, then `npm publish -w packages/ui`. Betas publish the CI-built snapshot tarball with `--tag beta`. Never publish a prerelease without `--tag beta`, and never publish on the user's behalf.

```bash
pnpm changeset                        # add a changeset for your change
npm publish -w packages/ui --dry-run  # builds, then lists exactly which files ship (dist/, package.json, README.md, LICENSE)
```

## Architecture

Paths in the rest of this file that start with `src/`, `dist/` or a config file name (`tsup.config.ts`, `components.json`, ...) are relative to `packages/ui/`.

```
package.json               # private workspace root: lint/format tooling, workspaces, forwarding scripts
tsconfig.base.json         # shared compiler options, extended by packages/ui and apps/storybook
packages/ui/               # @tarnpcp/lab-ds, the published package
  package.json             # name, version, exports, dependencies, build scripts
  README.md, LICENSE       # shipped to npm
  tsup.config.ts, vitest.config.ts, tsconfig.json, components.json
  dist/                    # build output (gitignored)
src/                       # = packages/ui/src/
  index.ts                 # public API: the only JS entry. Every export here is a semver commitment
  lib/utils.ts             # cn() = clsx + tailwind-merge
  components/<name>/
    <name>.tsx             # markup and typed props; no Tailwind classes, no CSS import
    <name>.css             # all styling, written with @apply; imported by styles/index.css
    <name>.test.tsx
    <Name>.md              # usage guidelines (see "Component docs"); shown in Storybook and shipped as dist/docs/<Name>.md
    index.ts
  styles/
    index.css              # entry for dist/styles.css: Tailwind, shadcn variants, theme, component CSS, base layer
    theme.css              # design tokens: CSS variables + @theme mapping, light/dark
  test/setup.ts            # jest-dom matchers; excluded from the build
apps/storybook/             # private workspace app, never published
  .storybook/main.ts       # aliases @tarnpcp/lab-ds to packages/ui/src/index.ts so edits hot-reload without a build
  .storybook/storybook.css # imports packages/ui/src/styles/index.css and adds @source for the stories
  stories/<name>.stories.tsx
  stories/guidelines/<name>.mdx  # renders packages/ui/src/components/<name>/<Name>.md as a "Guidelines" docs page
```

`src/components/button/` is the reference component. Copy its file layout, data-attribute pattern, test style and story style (`apps/storybook/stories/button.stories.tsx`) for new components.

### Two build outputs

1. **JS**: tsup compiles `src/**` (minus tests, stories, `src/test/`) to `dist/` as ESM (`.js`) + CJS (`.cjs`) with type declarations. `react` and `react-dom` (and `next`, if ever used) are **peerDependencies** and must stay external. Runtime libraries (`@base-ui/react`, `@hugeicons/react`, `@hugeicons/core-free-icons`, `clsx`, `tailwind-merge`) are `dependencies`. `shadcn` is a devDependency: only its CSS is used, and it is compiled into `dist/styles.css`.
2. **CSS**: the Tailwind v4 CLI compiles `src/styles/index.css` to `dist/styles.css`. Each component's `<name>.css` reaches the output through an `@import` line in `index.css`, so **a new component needs its own `@import` line there**. TSX files import no CSS: tsup would leave a raw `.css` import in `dist/`, and consumers get every style from `styles.css`. Automatic source detection is off (`source(none)`), and only `src/components` is scanned for the few utilities used directly in TSX (such as `sr-only`), with `*.stories.tsx` and `*.test.tsx` excluded so they can't add classes to the shipped CSS. **If you add component code outside `src/components`, add an `@source` line for it in `index.css`.** A class only gets into the CSS if it appears as a **complete literal string** in scanned source.

`package.json` `exports` exposes `"."` (separate `import`/`require` conditions, each with its own types) and `"./styles.css"`. `"sideEffects": ["**/*.css"]` keeps the JS tree-shakeable.

### Component styling

- **Props become data attributes**: `variant` and `size` render as `data-variant` and `data-size`, and the CSS selects on them. Variants live in CSS, not `cva`.
- **Class names are namespaced** (`.ui-button`, `.ui-dialog-content`), because the stylesheet is global.
- **All rules sit inside `@layer components`**, so utilities passed through `className` beat component styles, including their hover and other state rules. `index.css` owns the layer order.
- **Keep selector specificity flat**: wrap attribute selectors in `:where()` and order rules as base, variants, sizes, then states that must win (such as `aria-invalid`). Source order then resolves conflicts.
- **Inside a component, style its children with component classes**, because a utility on a child beats that child's hover styles (see `.ui-dialog-close`).
- **Write shadcn's marker-class selectors as plain CSS** (`group/*`, `group-data-*`, `peer-*`): the marker classes don't exist in the TSX. For example, `group-data-[size=sm]/avatar:text-xs` becomes `.ui-avatar[data-size="sm"] .ui-avatar-fallback`.
- **Base UI state attributes**: disabled Checkbox and Switch carry `[data-disabled]`; open/checked states use the `data-open:`, `data-checked:` and similar variants from `shadcn/tailwind.css`.
- **Base UI composes with the `render` prop** (`<DialogTrigger render={<Button variant="outline" />}>`).

### RSC safety (Next.js)

- Any component that uses hooks, context, refs, event handlers, or Base UI (including `Button`, `Input` and `useRender`) must start with `"use client"`. `src/index.ts` and other barrel files must **not** have it: they re-export, and the client boundary lives in the component module.
- tsup runs with `bundle: false` (one output file per source file) because bundling strips or misplaces directives. esbuild doesn't add extensions to relative imports in that mode, so a custom `renderChunk` plugin in `tsup.config.ts` rewrites `./x` to `./x.js`/`./x.cjs`, and directory imports to `./x/index.js`. It resolves specifiers against `src/`. Only plain relative imports are supported, so keep imports static and relative.
- After changing the build config, inspect `dist/`. `"use client"` must be the first statement of client modules (in CJS it follows `"use strict"`, which is fine), and every relative specifier needs an extension.
- Pure presentational components with no client APIs stay server-compatible (ProductCard is one). Don't add `"use client"` to them by default.
- Library code uses plain elements in place of `next/*` (ProductCard renders `<img>`, not `next/image`).

### Theming

Tokens in `theme.css` are copied from `week-1-lab`'s `src/app/globals.css` and follow shadcn's semantic naming (`--background`, `--primary`, `--success`, `--product-surface`, `--radius`, ...), mapped to Tailwind with `@theme inline`. Radius utilities all derive from `--radius`. Dark mode is a `.dark` class on an ancestor. Components only use semantic utilities (`bg-primary`, `text-muted-foreground`), never raw palette colors (`bg-blue-500`), so consumers can re-theme by overriding variables.

Fonts are consumer-loaded, with defaults: **Inter** for body text (`font-sans`) and **Poppins** for headings (`font-heading`), each followed by **IBM Plex Sans Thai** (`--font-thai`) because Inter and Poppins have no Thai glyphs. The library never bundles font files. The app loads them, preferably with `next/font` setting `--font-sans` and `--font-heading` in the root layout (`--font-geist-mono` for `font-mono`). `theme.css` maps each utility to `var(--font-*, <default family>), var(--font-thai, "IBM Plex Sans Thai"), <system fallback>`, so an app variable always wins, Thai text survives an app that only loads a Latin font, and an app that sets none still names the defaults. Storybook loads all three families from Google Fonts in `apps/storybook/.storybook/preview-head.html` and leaves the variables unset.

## Component docs

Before building or reviewing UI, read the `.md` doc beside each component in `packages/ui/src/components/<name>/` (for example `packages/ui/src/components/button/Button.md`). Use only the props, variants and tokens listed there. If something you need is not documented, stop and ask.

The `.md` file is the only source of truth. Storybook shows each one as a **Guidelines** page under its component (`Components/<Name>/Guidelines`). The page is a small MDX file in `apps/storybook/stories/guidelines/<name>.mdx` that imports the `.md` with `?raw` and renders it with the docs `Markdown` block. Edit the `.md`, never the MDX. A component with a stories file attaches its page with `<Meta of={Stories} name="Guidelines" />`; one without uses `<Meta title="Components/<Name>/Guidelines" />`.

`pnpm build` also copies every `src/components/*/<Name>.md` to `dist/docs/`, so the published package carries the docs at `node_modules/@tarnpcp/lab-ds/dist/docs/<Name>.md`. They are files on disk only, not a `package.json` export.

## Conventions

- **Adding a component from shadcn:** use `pnpm dlx shadcn@latest add <name>` (run from `packages/ui`, where `components.json` points at `src/`) or copy from the shadcn source, then adapt it to the component styling rules above:
  - Rewrite `@/` path aliases to **relative imports**. tsup doesn't rewrite TS path aliases, so they break in the published output. (The `@/*` path in `packages/ui/tsconfig.json` exists only so the shadcn CLI knows where to write files. ESLint rejects `@/` imports.)
  - Move its Tailwind classes into `<name>.css` and add the `@import` line to `src/styles/index.css`.
  - Move it into `src/components/<name>/`, add `"use client"` if needed, and export it from `src/index.ts`.
  - Add a test, and a story in `apps/storybook/stories/<name>.stories.tsx`. Stories import from `@tarnpcp/lab-ds`, like a consumer, and cover every prop and state (see the Button story).
  - Write `src/components/<name>/<Name>.md` (copy the sections of `Button.md`; mark undecided team rules as `TODO`) and add its Guidelines page in `apps/storybook/stories/guidelines/<name>.mdx`.
- Add `data-slot="<name>"` on the root and spread `...props` onto it. Merge `className` with `cn("ui-<name>", className)` so consumer classes apply (the Button test checks this).
- Export each component's props, size and variant types (`ButtonProps`, `ButtonSize`, `ButtonVariant`) alongside it.
- Removing or renaming anything exported from `src/index.ts`, or changing a token name, is a **breaking change** (major version).
- **Open decision, refs:** components are plain function components that take `ref` as a prop, which works on React 19. The peer range still includes React 18, where those refs are dropped. Resolve by narrowing the peer range to `^19` or wrapping components in `React.forwardRef`.
