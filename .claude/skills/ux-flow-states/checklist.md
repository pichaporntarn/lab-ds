# UX flow & UI states — one-page checklist

Use with [SKILL.md](SKILL.md). Mark each line `pass`, `gap`, or `n/a` (and say why for `n/a`).

## Definitions

- **Page state:** what one screen and the system behind it are at a moment in time (empty chat room, search with zero results, form after a failed submit).
- **Flow:** the in-product steps a person takes to finish one task, including the branches when a step fails and the way back.
- **Journey:** the experience across screens, channels and time (email, app, support, waiting for delivery). A journey contains several flows.
- **Happy path:** the route where everything works the first time.
- **Sad / error path:** a step fails; the person must learn why and recover.
- **Partial success:** some of the task worked and some did not, or the screen loaded in pieces.
- **Edge case:** realistic but less common input or conditions. Treat as ordinary until shown otherwise.

## Paths

- [ ] Happy path: clear entry point, clear steps, unmistakable success
- [ ] Error path for each step that can fail, with a named cause
- [ ] Return path from every error back to the happy path
- [ ] Partial success handled (what worked is kept and shown; what failed is isolated and retryable)
- [ ] 2–3 edge cases walked: long or non-Latin text, large or many items, slow or flaky network, two tabs or devices, session expiry, double submit
- [ ] Abandon and resume: leaving mid-flow does not lose work without warning

## Screen states (per primary screen)

- [ ] Idle / default: the primary action is obvious
- [ ] Empty: says what belongs here and offers a first step
- [ ] Loading: visible feedback, skeleton or progress; cancel or retry when the wait is long
- [ ] Success: confirmed with text or icon, not color alone
- [ ] Error: plain language, the specific cause, the next step
- [ ] Partial: successful parts stay visible, failed parts flagged
- [ ] Permission / no access: why, and who can grant it; does not look like a broken blank page
- [ ] No results: different from an error; suggests how to broaden or change the query
- [ ] Offline (if used on the go): states it, keeps queued work, retries when back online

## Error quality

- [ ] Names the sub-issue, not just "invalid"
- [ ] Gives a 1–2 step fix
- [ ] Prevents errors up front (required vs optional visible, formats shown, limits stated)
- [ ] Keeps what the person already entered
- [ ] Copy adapts to the known cause

## Rescue questions

- [ ] The person knows what happened
- [ ] The person knows what to do next
- [ ] The person can get back on the happy path
