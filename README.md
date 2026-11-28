# lab-ds

Monorepo for the **[@tarnpcp/lab-ds](./packages/ui)** design system: React + TypeScript components based on shadcn/ui, Base UI and Tailwind CSS v4.

| Path                                 | What it is                                             |
| ------------------------------------ | ------------------------------------------------------ |
| [`packages/ui`](./packages/ui)       | `@tarnpcp/lab-ds`, the package published to npm        |
| [`apps/storybook`](./apps/storybook) | Storybook docs and playground (private, not published) |

Install and usage docs for the package are in [packages/ui/README.md](./packages/ui/README.md).

## Development

```bash
pnpm install
pnpm storybook   # http://localhost:6006
pnpm build       # builds packages/ui
pnpm test
```

Add a changeset with `pnpm changeset` for any change to the package. Stable and beta releases are described in [RELEASING.md](./RELEASING.md). Beta builds install with `pnpm add @tarnpcp/lab-ds@beta`.

See [AGENTS.md](./AGENTS.md) for all commands, architecture and conventions.

## License

MIT
