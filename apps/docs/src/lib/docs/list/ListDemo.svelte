<script lang="ts">
	// The people of a team with their open tasks, and a navigation list that marks the current page.
	import { Avatar, Icon, List, ListItem } from '@sveltier/ui';

	const HOME = 'M4 21V9l8-6 8 6v12h-6v-6h-4v6zm2-2h2v-6h8v6h2V10l-6-4.5L6 10z';
	const FOLDER = 'M3 5h7l2 2h9v12H3z';
	const CHART = 'M4 20V4h2v14h14v2zm4-4v-5h2v5zm4 0V8h2v8zm4 0v-3h2v3z';
	const PAGES = [
		{ title: 'Overview', path: HOME },
		{ title: 'Projects', path: FOLDER },
		{ title: 'Insights', path: CHART }
	];
	let current = $state('Overview');
</script>

<div class="docs-demo">
	<div class="docs-list-grid">
		<div class="docs-list-panel">
			<List>
				<ListItem title="Alex Morgan" subtitle="Design">
					{#snippet prepend()}<Avatar size="sm" color="primary">AM</Avatar>{/snippet}
					{#snippet append()}<span class="docs-num">5 open</span>{/snippet}
				</ListItem>
				<ListItem title="Jamie Kerr" subtitle="Engineering">
					{#snippet prepend()}<Avatar size="sm" color="success">JK</Avatar>{/snippet}
					{#snippet append()}<span class="docs-num">12 open</span>{/snippet}
				</ListItem>
				<ListItem title="Tomás Vega" subtitle="Research, away until June">
					{#snippet prepend()}<Avatar size="sm" color="info">TV</Avatar>{/snippet}
					{#snippet append()}<span class="docs-num">3 open</span>{/snippet}
				</ListItem>
			</List>
		</div>
		<nav class="docs-list-panel" aria-label="Workspace">
			<List nav>
				{#each PAGES as page (page.title)}
					<ListItem
						title={page.title}
						active={current === page.title}
						onclick={() => (current = page.title)}
					>
						{#snippet prepend()}<Icon path={page.path} />{/snippet}
					</ListItem>
				{/each}
				<ListItem title="Archive" disabled onclick={() => {}}>
					{#snippet prepend()}<Icon path={CHART} />{/snippet}
				</ListItem>
			</List>
		</nav>
	</div>
	<p class="docs-dim" aria-live="polite">Showing {current}.</p>
</div>
