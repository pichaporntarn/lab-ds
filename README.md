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

Publish (from a clean `main`):

```bash
npm publish -w packages/ui
```

See [AGENTS.md](./AGENTS.md) for all commands, architecture and conventions.

## License

MIT
