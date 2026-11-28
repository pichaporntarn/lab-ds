# Prompts for generating whole flows

Use with the Generate workflow in [SKILL.md](SKILL.md). Replace `<…>` placeholders. Run the Review workflow on every result.

## 1. Map nodes before any UI

```text
I am designing <task> for <who> in <product>. Before any screens, list every node
in this flow as text. For each node give: name, entry condition, what the screen
shows, exits (success, failure, cancel), and where each exit leads.
Include failure and return paths, not only the happy path.
Then list nodes I have probably forgotten (empty, loading, permission, no results,
partial success, offline, session expiry, double submit) and add them.
```

## 2. Specify the whole experience

```text
Design the full <checkout / onboarding / search / …> experience, not one page.
Cover: happy path, inline validation errors, <payment / network / server> failure,
loading for each slow step, signed-out and permission states, abandon and resume,
partial success, and the final success state. For every error, write the exact
message: the specific cause and the 1–2 step fix. Keep user input on failure.
```

## 3. Ask for a canvas

```text
Lay this out as a canvas, not a linear prototype: one row per journey stage,
unhappy branches below each stage, arrows showing how each branch recovers
back to the happy path. Label each frame with its state name so I can
highlight a single path end to end.
```

## 4. Ask why on risky stages

```text
For <payment pending / stock running out / upload in progress>, explain the
states the system can be in and the transitions between them as a state
machine (states, events, transitions, timeouts). Say what the person sees in
each state and how they recover. Flag any state with no exit.
```

## 5. Review the result

```text
Review this flow with the ux-flow-states checklist. Name the layer (page, flow,
journey). Output the table: Layer | State / path | Status | Gap | Fix.
Then the verdict: coverage, error quality, and yes/no for the three rescue
questions.
```
