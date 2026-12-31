<script lang="ts">
	import { resolve } from '$app/paths';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import Shots, { type Shot } from '#lib/docs/Shots.svelte';
	import { LANGUAGES, SKILLS_INSTALL, SKILLS_REPO } from '#lib/docs/skills.js';

	const DESIGN: Shot[] = [
		{
			image: 'skills/design-without.webp',
			alt: 'A library loans page: one narrow column of outlined cards on cream, one card per book.',
			caption: 'Without the skills'
		},
		{
			image: 'skills/design-with.webp',
			alt: 'The same page in the Heritage language: a serif heading, loans listed by their due date on ruled lines, and the holds in a second column.',
			caption: 'With the skills'
		}
	];
	const SHOWCASE: Shot[] = [
		{
			image: 'skills/showcase-without.webp',
			alt: 'The landing page of a rota app: a large green heading on pale green, a sign-up form, and a week of shifts below.',
			caption: 'Without the skills'
		},
		{
			image: 'skills/showcase-with.webp',
			alt: 'The same landing page on a field of deep rust: a large serif heading, half of it in gold italics, beside a card with the shifts of the week.',
			caption: 'With the skills'
		}
	];
	const EFFECTS: Shot[] = [
		{
			image: 'skills/effects-1.webp',
			alt: 'Step one, choose your concerts, beside a grid of 42 numbered concerts with eight of them picked.',
			caption: 'Step one: the picture shows the season'
		},
		{
			image: 'skills/effects-2.webp',
			alt: 'Step two, pick your seats, beside the same frame, which now shows a seating plan with two seats picked.',
			caption: 'Step two: it has become the seating plan'
		}
	];
	const PACKS: Shot[] = LANGUAGES.map(({ id, name, image }) => ({
		image,
		alt: `A settings page in the ${name} language.`,
		caption: name,
		href: resolve(`theme-packs/${id}`)
	}));

	const SCAN = `svelte-ui-review: 42 files, 9 findings (3 errors, 4 warnings, 2 notes)

error  color-literal (2)
  A colour typed by hand does not follow the theme or dark mode. Read it from the app's colour token, such as var(--color-…), or currentColor in an icon.
  src/routes/+page.svelte:42  color: #6366f1;
  src/lib/Card.svelte:18  background: white;
…`;
</script>

<DocPage
	title="Agent skills"
	lede="Five skills that teach a coding agent to design, review and animate the interface of a Svelte 5 app. They work in any Svelte 5 app, with Sveltier or without it."
>
	<p>
		An agent left to itself picks every colour, size and gap on the spot, so its pages come out
		looking alike. These skills make the design decisions once, write them down as tokens, and give
		the agent a way to check its own work. They are open source, at
		<a href={SKILLS_REPO} rel="external">github.com/sveltier/skills</a>.
	</p>

	<h2 id="install">Install</h2>
	<Code title="Terminal" lang="sh" code={SKILLS_INSTALL} />
	<p>
		It copies the five skills into the project, in the folder your agent reads (Claude Code, Codex,
		Cursor, OpenCode and others). Add <code>--skill svelte-design</code> for one of them, and run
		<code>npx skills update</code> for a newer version. Each skill is Markdown plus a few files, and nothing
		runs on install. The motion recipes need Svelte 5.20 or later, the showcase and effects recipes 5.29.
	</p>

	<h2 id="svelte-design">svelte-design</h2>
	<p>
		For a new page, or one that looks generic. The agent decides before it writes: who the screen is
		for, what leads, and which of five design languages it is in. In an app with no design system
		yet it installs the tokens of that language, light and dark, and builds the page from them.
	</p>
	<Code title="Prompt" lang="text" code="Build the settings page. Use the svelte-design skill." />
	<Shots shots={DESIGN} />

	<h2 id="svelte-ui-review">svelte-ui-review</h2>
	<p>
		For an interface that exists. It scans the source, then checks hierarchy, spacing, states and
		accessibility on the page, and reports each finding with its file, line and fix before it
		changes anything. The scan needs Node 18 or later and nothing else.
	</p>
	<Code
		title="Prompt"
		lang="text"
		code="Review the UI of the billing pages and tell me what to fix."
	/>
	<Code title="Output of the scan" lang="text" code={SCAN} />

	<h2 id="svelte-motion">svelte-motion</h2>
	<p>
		For menus, dialogs, lists and anything else that opens, closes or reorders. It says when motion
		earns its place, how long and how far things move, and which Svelte tool fits, with reduced
		motion handled every time.
	</p>
	<Code title="Prompt" lang="text" code="The menu and the dialog feel abrupt. Use svelte-motion." />

	<h2 id="svelte-showcase">svelte-showcase</h2>
	<p>
		For a page that has to win someone over: a landing page, a hero, a pricing page. It opens on a
		field of deep colour, sets the heading at poster size and puts the product on a stage, within a
		budget, so that striking does not become loud.
	</p>
	<Code
		title="Prompt"
		lang="text"
		code="Build the landing page, and make it one people remember. Use svelte-showcase."
	/>
	<Shots shots={SHOWCASE} />

	<h2 id="svelte-effects">svelte-effects</h2>
	<p>
		For those same pages, when they feel static: steps that scroll beside a picture that changes
		with them, a heading whose words rise in, a button that answers the pointer. One effect leads.
		With reduced motion nothing moves, and without JavaScript nothing is hidden.
	</p>
	<Code
		title="Prompt"
		lang="text"
		code="The landing page feels static. Add a few effects with svelte-effects."
	/>
	<Shots shots={EFFECTS} />

	<h2 id="languages">Five design languages</h2>
	<p>
		The skills carry the same five languages as Sveltier's theme packs, each as one CSS file of
		custom properties with a dark value for every colour. This is one settings page built from the
		tokens, in the typefaces of each language. The files also work without an agent: copy one into
		the app and import it in the root layout. The typefaces are packages of their own; without them
		the text falls back to the system's.
	</p>
	<Shots shots={PACKS} />

	<h2 id="your-app">In the app you have</h2>
	<ul>
		<li>
			<strong>A design system of your own:</strong> the skills follow it, and set one up only when there
			is none.
		</li>
		<li>
			<strong>Sveltier:</strong> they use its components and theme packs in place of the token
			files.
			<a href={resolve('getting-started/ai-agents')}>AI coding agents</a> has the setup for Sveltier itself.
		</li>
		<li>
			<strong>shadcn-svelte, on Tailwind CSS 4:</strong> <code>svelte-design</code> builds from the components
			the app has. In an app with no pages yet it sets the language through their theme; an app that has
			pages keeps the theme it has.
		</li>
		<li>
			<strong>Tailwind CSS 4:</strong> the tokens become the Tailwind theme, in an app that has none yet.
		</li>
	</ul>

	<h2 id="trials">What the trials showed</h2>
	<p>
		The same agent built each page twice from one brief, with the skills and without, and judges who
		were not told which was which picked the better one. In the last round of each trial, the pages
		built with <code>svelte-design</code> won 7 of 8 votes, and those built with
		<code>svelte-showcase</code> 8 of 8. The pages built with <code>svelte-effects</code> moved better
		in 8 of 8, by a small margin, and were the better page to ship in 4 of 8.
	</p>
	<p>
		Read that narrowly. Each page was built once, by one model, the judges are models too, and the
		briefs are few; three of the four for <code>svelte-design</code> had also been used to improve
		it. The
		<a href="{SKILLS_REPO}#does-it-make-a-difference" rel="external">README of the skills</a> has the
		briefs, the rounds that were lost, what was fixed since, and what the judges still faulted.
	</p>
</DocPage>
