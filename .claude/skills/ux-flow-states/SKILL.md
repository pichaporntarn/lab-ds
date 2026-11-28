---
name: ux-flow-states
description: >-
  Checks and generates user flows, user journeys, and UI states beyond the happy
  path. Use when reviewing or designing a flow, journey, checkout, onboarding,
  chat, search, or any multi-step UX — including empty, loading, error,
  recovery, partial success, permission, no-results, offline, and edge cases.
---

# UX flow & UI states

Do not design or review a single happy-path screen. Work in three layers, then
walk **paths** and **screen states** until recovery is explicit.

Source: Designil Plus checklist
([user flow & UI states](https://designilplus.com/ux-ui-practice/user-flow-ui-states-checklist),
[design the whole UX flow with AI](https://designilplus.com/ai-for-design/ai-design-ux-flow-not-just-ui)).

## Three layers (do not mix)

| Layer          | What it is                                       | Example                                               |
| -------------- | ------------------------------------------------ | ----------------------------------------------------- |
| **Page state** | What this screen is _right now_                  | Chat room with no messages yet                        |
| **Flow**       | The in-product path to finish one task           | Type → send → sending → sent                          |
| **Journey**    | Cross-screen, cross-channel experience over time | Find product → compare → pay → wait → contact support |

State = what the screen and system _are_ at that moment, not the path you imagined.

Full definitions and the one-page checklist: [checklist.md](checklist.md).
Copy-paste prompts for generation: [prompts.md](prompts.md).

## When to use which mode

1. **Review** an existing flow, prototype, Figma file, or set of screens → Review workflow.
2. **Generate** a new flow with AI → Generate workflow, then run Review on the result.
3. Never skip Review after Generate.

## Review workflow

Name the layer first: page, flow, or journey.

Then walk in this order. Mark each item `pass`, `gap`, or `n/a`.

### A. Paths — how the person reaches the goal

- **Happy path:** start is obvious, steps are clear, success is unmistakable.
- **Error / sad path:** failure is named, recovery exists, person can return to the happy path.
- **Partial success:** the task can succeed halfway (message sent, attachment failed) _or_ the UI can load in pieces.
- **Edge cases:** at least 2–3 realistic ones (long names, large files, flaky network, two tabs). Do not dismiss these as rare; many so-called edge cases are ordinary Tuesdays ([NN/g](https://www.nngroup.com/articles/edge-cases/)).

### B. Screen states — what the key screens show

For every primary screen in the flow:

- Idle / default (primary action obvious)
- Empty (explain what belongs here + first-step CTA)
- Loading (feedback; not an endless spinner; cancel/retry if wait is long)
- Success (not color-only)
- Error + recovery (plain language + next step)
- Partial (show what worked, isolate what failed)
- Permission (say why, who can grant access — never look like a blank bug)
- No results (not the same visual language as a system error)
- Offline, if the product is used on the go

### C. Error quality (Baymard)

A state list is coverage. These checks are quality:

1. Name the **sub-issue**, not just “invalid”.
2. Give a 1–2 step fix.
3. Prevent errors (required vs optional is visible _before_ failure).
4. Do not wipe what the person already typed.
5. Adaptive copy: if the system knows the cause, say that cause (missing `@` ≠ generic invalid email).

### D. Three rescue questions (must all be yes)

1. Does the person know **what happened**?
2. Do they know **what to do next**?
3. Can they **get back on the happy path**?

If any answer is no, the flow is not done.

## Generate workflow

Do not ask the model for a single screen.

1. **Map nodes in text first.** List every node with entry and exit, including failure and return paths. Ask the model to find _forgotten_ nodes before any UI. See [prompts.md](prompts.md).
2. **Specify the whole experience**, not “design the checkout page”: happy path, validation errors, payment failure, loading, auth, abandon, success.
3. **Ask for a canvas**, not a linear prototype: one row per journey, unhappy branches per stage, recovery arrows, a way to highlight one path.
4. **Ask why** on risky stages (payment pending, stock running out). Request an interaction model or state machine, then attach it to the canvas.
5. **Run the Review workflow** on whatever comes back. Generating screens is not the same as covering states.

## Output format

Use this table. Do not write a vague essay.

| Layer | State / path | Status           | Gap             | Fix                                 |
| ----- | ------------ | ---------------- | --------------- | ----------------------------------- |
| Flow  | Happy path   | pass / gap / n/a | What is missing | Concrete next screen, copy, or rule |
| Page  | Empty        | …                | …               | …                                   |

Add a short **verdict** after the table:

- Coverage: which states exist
- Quality: whether errors are adaptive and recoverable
- Rescue questions: yes/no for each of the three

When proposing new UI, list states to design _before_ listing visual polish.

## Rules

- Happy path first, never happy path only.
- “Something went wrong” is a fail unless a specific cause is impossible to know.
- Empty, permission, and no-results are different states. Do not reuse one blank layout for all three.
- Success must be readable without color.
- If a state cannot occur, say why. Do not silently skip it.
