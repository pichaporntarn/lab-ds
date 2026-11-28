---
name: review-ui
description: Review UI changes against the component docs and AGENTS.md, as a pass/fail checklist report.
disable-model-invocation: true
argument-hint: "[base ref or paths; default: changes since main]"
---

# Review UI

Review UI changes against the checklist below and report a verdict per item. This is a read-only audit: your output is the report, and the working tree ends exactly as you found it. Read files and run read-only commands only; never edit, write, format or stage files, even to fix a failure you find.

## 1. Collect the change set

- With no argument, the change set is `git diff main...HEAD` plus uncommitted and untracked files (`git status --porcelain`).
- An argument is either a base ref (diff against it) or paths (review those files whole).
- Keep the UI files: `*.tsx`, `*.css`, and stories. List each one with the components it touches.

**Done when** you have a list of changed UI files, each mapped to the components it uses or defines.

## 2. Load the rules

- Read `AGENTS.md`, sections "Component styling", "Theming" and "Conventions".
- For each component from step 1, read `packages/ui/src/components/<name>/<Name>.md` in full. Its "Props and variants", "When to use", "When not to use" and "Tokens used" sections are the rules.

**Done when** every component in the change set has its doc read, or is noted as having no doc.

## 3. Run the checklist

Check every item against every changed file. Cite **evidence** as `path:line` for each verdict: the offending line for a fail, the lines you checked for a pass.

### Tokens only

Colors, radii and fonts come from semantic tokens (`bg-primary`, `text-muted-foreground`, `var(--border)`, `--radius`). A fail is any raw palette utility (`bg-blue-500`), hex/rgb/hsl/oklch literal, or arbitrary color value (`bg-[#fff]`) in a `.css` or `.tsx` file. Inside a component's own `.css`, also check that the tokens it uses match its doc's "Tokens used" table.

### Only documented props

Every prop, `variant`, `size` and state passed to a library component appears in that component's doc. A fail is a value the doc does not list (`variant="danger"` when the doc lists `destructive`), or a prop the doc never mentions. Standard HTML attributes spread onto the root (`aria-*`, `id`, `onClick`, `className`) pass.

### Follows our do/don't

Each use matches the doc's "When to use" and avoids every "When not to use" case (Button for an on/off setting, Badge with a click handler). For component source, also check AGENTS.md's conventions: `data-slot`, `cn("ui-<name>", className)`, namespaced `.ui-*` classes, rules inside `@layer components`, `"use client"` placement, relative imports, and an `@import` line in `packages/ui/src/styles/index.css` for new component CSS.

### Verdicts

- **pass**: checked, no violation; cite what you checked.
- **fail**: at least one violation; cite every one.
- **can't check**: the rule cannot be applied; say why (no doc for the component, the doc marks the rule `TODO`, a prop value is computed at runtime, no files in scope for this item).

**Done when** every checklist item has a verdict with evidence, for every component in the change set.

## 4. Report

```
## UI review: <scope>

| Item                 | Verdict      | Evidence                                   |
| -------------------- | ------------ | ------------------------------------------ |
| Tokens only          | fail         | packages/ui/src/components/x/x.css:12 `bg-blue-500`    |
| Only documented props| pass         | apps/storybook/stories/x.stories.tsx:8–40  |
| Follows our do/don't | can't check  | Select.md marks the rule TODO              |

### Details
<one short paragraph per fail or can't check: what the rule says (quote the doc or AGENTS.md line), what the code does, where>
```

Finish when all three items have a verdict. End with the report; leave fixing to the user.
