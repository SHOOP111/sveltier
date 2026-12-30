<script lang="ts">
	// Projects and pages in one palette, opened with its trigger or Ctrl+K (⌘K). The last command
	// run shows below.
	import { Button, CommandPalette, type CommandItem } from '@sveltier/ui';

	type Command = CommandItem & { href: string };

	// Simple geometric shapes on a 24-unit grid, drawn for these docs.
	const FOLDER = 'M3 5h7l2 2h9v12H3z';
	const COG =
		'M10 2h4l.6 3 2.4 1.4 2.9-1 2 3.4-2.3 2.1v2.2l2.3 2.1-2 3.4-2.9-1-2.4 1.4-.6 3h-4l-.6-3L7 17.6l-2.9 1-2-3.4 2.3-2.1v-2.2L2.1 8.8l2-3.4 2.9 1L9.4 5zm2 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6';
	const MAIL = 'M3 6h18v12H3zm2 2v.5l7 4.5 7-4.5V8zm0 2.9V16h14v-5.1l-7 4.5z';

	const commands: Command[] = [
		{
			label: 'Website redesign',
			description: 'Design · Due in May',
			icon: FOLDER,
			group: 'Projects',
			href: '/projects/website'
		},
		{
			label: 'Mobile app',
			description: 'Engineering · Beta',
			icon: FOLDER,
			group: 'Projects',
			href: '/projects/mobile-app'
		},
		{
			label: 'Brand guide',
			description: 'Design · Draft',
			icon: FOLDER,
			group: 'Projects',
			href: '/projects/brand-guide'
		},
		{
			label: 'Welcome tour',
			description: 'Research · Planned',
			icon: FOLDER,
			group: 'Projects',
			href: '/projects/welcome-tour'
		},
		{
			label: 'Inbox',
			icon: MAIL,
			keywords: ['messages', 'comments'],
			group: 'Pages',
			href: '/inbox'
		},
		{
			label: 'Settings',
			icon: COG,
			shortcut: 'Ctrl+,',
			keywords: ['preferences'],
			group: 'Pages',
			href: '/settings'
		}
	];

	let ran = $state('');
</script>

<div class="docs-demo">
	<CommandPalette
		label="Go to"
		placeholder="Projects and pages"
		items={commands}
		onselect={(command) => (ran = command.href)}
	>
		{#snippet trigger(attributes)}
			<Button {...attributes} variant="outlined">Search <kbd>Ctrl K</kbd></Button>
		{/snippet}
	</CommandPalette>
	<p class="docs-dim">Last command: <code>{JSON.stringify(ran)}</code></p>
</div>
