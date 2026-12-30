# Sveltier booking

A phone-first app for a small studio's classes on [Sveltier](https://sveltier.com), ready for you
and your coding agent: the next class with an Undo for a cancelled one, booking in three steps
(class → day and time → review), a membership pass with a masked number, a monthly goal and a pause
switch, and settings with light and dark mode. On a phone the pages sit along the bottom; on a wide
screen they move into the top bar.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/sveltier/sveltier/tree/main/examples/booking?file=src/routes/book/%2Bpage.svelte)

## Start locally

```sh
npx degit sveltier/sveltier/examples/booking my-booking
cd my-booking
npm install
npm run dev
```

`npm test` builds the app and runs its Playwright checks, accessibility included. The first time,
install a browser with `npx playwright install chromium`.

## With a coding agent

`AGENTS.md` already points agents at the docs inside `node_modules/@sveltier/ui`, for the version
installed. After an upgrade, run `npx sveltier init` to refresh it; in an app with a `.claude`
folder it also installs the Sveltier skill.

Things to ask your agent, to see how far it gets on its own:

- "Let me join a waiting list when a class is full."
- "Add a page per teacher, with their classes."
- "Let me move a booked class to another day from the Home page."
- "Show my classes of the month in a calendar."

A wrong prop value shows in the console as a `[sveltier SVxxxx]` warning that says how to fix it,
and the agent can act on it.

## What is where

| File                               | What it holds                                                      |
| ---------------------------------- | ------------------------------------------------------------------ |
| `src/routes/+layout.svelte`        | `UIProvider`, the Milano theme pack, the bar and bottom navigation |
| `src/routes/+page.svelte`          | Home: the next class, the ones after it and the ones taken         |
| `src/routes/book/+page.svelte`     | The booking steps: Stepper, DatePicker, RadioGroup, NumberField    |
| `src/routes/pass/+page.svelte`     | The pass: SecureMask, Guilloche, a goal slider and a pause switch  |
| `src/routes/settings/+page.svelte` | Appearance and reminders                                           |
| `src/lib/studio.svelte.ts`         | The state and sample data, to replace with your own                |
| `e2e/booking.spec.ts`              | Playwright checks of the flows, with axe, run by `npm test`        |

Docs: [sveltier.com](https://sveltier.com) · Feedback:
[GitHub Discussions](https://github.com/sveltier/sveltier/discussions/71)
