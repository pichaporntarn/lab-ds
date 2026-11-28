# Releasing @tarnpcp/lab-ds

Versions and changelogs are managed with [Changesets](https://changesets.dev). Publishing to npm is always manual.

- `main` holds stable releases (npm dist-tag `latest`, currently `1.0.0`).
- `develop` collects work for the next release. Each push that passes CI and has pending changesets produces a beta snapshot build.

## Adding a changeset

Every PR that changes the published package adds a changeset:

```bash
pnpm changeset
```

Pick `@tarnpcp/lab-ds`, choose the bump (`patch`, `minor`, `major`) and write a one-line summary for the changelog. Commit the generated `.changeset/*.md` file with the PR. Private workspaces (`apps/storybook`) are never versioned.

## Beta snapshots (develop)

The `Beta snapshot` workflow (`.github/workflows/beta-snapshot.yml`) runs after `CI` succeeds on a push to `develop`:

1. Checks out the exact commit CI tested.
2. Skips if `.changeset/` has no pending changesets.
3. Sets `snapshot.useCalculatedVersion: true` and `snapshot.prereleaseTemplate: "{tag}.<GITHUB_RUN_NUMBER>"` in `.changeset/config.json`, in the runner only.
4. Runs `npx changeset version --snapshot beta`, so `1.0.0` plus a `minor` changeset becomes `1.1.0-beta.<run number>`.
5. Fails unless the version matches `x.y.z-beta.<run number>`.
6. Builds and packs the package, then uploads the `.tgz` as the `lab-ds-<version>` artifact (kept for 30 days).

None of these edits are committed or pushed. The checkout has no write credentials, and the job only has `contents: read`. `develop` keeps its changesets until a stable release consumes them.

The workflow is triggered by `workflow_run`, which GitHub only reads from the default branch. It starts working once this file is on `main`.

### Publishing a beta

Download the artifact from the workflow run (the run summary shows the version), then publish that exact tarball with the `beta` dist-tag:

```bash
gh run download <run-id> --name lab-ds-1.1.0-beta.42
```

```bash
npm publish ./tarnpcp-lab-ds-1.1.0-beta.42.tgz --tag beta
```

Always pass `--tag beta`. Without it npm would move `latest` to the prerelease. Publishing the tarball skips `prepublishOnly`. That's fine because CI already ran lint, typecheck, test and build on this commit.

Check that `latest` still points to the stable release and `beta` points to the snapshot:

```bash
npm view @tarnpcp/lab-ds dist-tags
```

Expected: `{ latest: '1.0.0', beta: '1.1.0-beta.42' }`. If `latest` moved by mistake, put it back:

```bash
npm dist-tag add @tarnpcp/lab-ds@1.0.0 latest
```

### Installing a beta

```bash
pnpm add @tarnpcp/lab-ds@beta
```

or `npm install @tarnpcp/lab-ds@beta`. Pin an exact snapshot with `@tarnpcp/lab-ds@1.1.0-beta.42`. A plain `pnpm add @tarnpcp/lab-ds` keeps installing `latest`.

## Stable release (main)

From a clean `main` that contains the changesets to release:

```bash
pnpm changeset version   # bumps packages/ui/package.json, writes CHANGELOG.md, deletes the consumed changesets
pnpm install             # refresh the lockfile if anything changed
git commit -am "Release @tarnpcp/lab-ds@<version>"
git tag @tarnpcp/lab-ds@<version>
```

```bash
npm publish -w packages/ui --dry-run   # builds, then lists exactly which files ship
```

```bash
npm publish -w packages/ui             # prepublishOnly runs lint, typecheck, test and build
```

```bash
git push --follow-tags
```

Then merge `main` back into `develop` so it drops the consumed changesets.
