# Sveltier dashboard

A website's dashboard on [Sveltier](https://sveltier.com), ready for you and your coding agent: an
app frame with a navigation drawer and a command palette (Ctrl+K), counts that grow as visits come
in, pages in a table that sorts, opens a row's detail and turns into blocks on a phone, sources in
tabs, a confirmation dialog with an Undo toast, messages filtered by chips and dates across pages,
and light, dark and system modes.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/sveltier/sveltier/tree/main/examples/dashboard?file=src/routes/%2Bpage.svelte)

## Start locally

```sh
npx degit sveltier/sveltier/examples/dashboard my-dashboard
cd my-dashboard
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

- "Add a Goals page where I can set a number of visits per page."
- "Show a form in a sheet to edit a page's title and address from its detail."
- "Let me export the messages shown on the Messages page as CSV."
- "Open a message in a dialog, with a reply field and a way to close it."

A wrong prop value shows in the console as a `[sveltier SVxxxx]` warning that says how to fix it,
and the agent can act on it. `npm test` tells it whether the pages still work.

## What is where

| File                               | What it holds                                               |
| ---------------------------------- | ----------------------------------------------------------- |
| `src/routes/+layout.svelte`        | `UIProvider`, the theme pack and the app frame              |
| `src/routes/Search.svelte`         | The command palette, over the app and the site's pages      |
| `src/routes/ModeMenu.svelte`       | Light, dark or system, through `useTheme()`                 |
| `src/routes/+page.svelte`          | Overview: figures, pages with their detail, sources         |
| `src/routes/messages/+page.svelte` | Messages: a list with filters, sorting and pages            |
| `src/lib/site.ts`                  | Sample data with visits that grow, to replace with your own |
| `e2e/dashboard.spec.ts`            | The checks `npm test` runs                                  |

Docs: [sveltier.com](https://sveltier.com) · Feedback:
[GitHub Discussions](https://github.com/sveltier/sveltier/discussions/71)
