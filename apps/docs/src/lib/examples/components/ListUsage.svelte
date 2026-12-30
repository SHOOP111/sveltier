<script>
	import { List, ListItem } from '@sveltier/ui';
</script>

<nav aria-label="Workspace">
	<List nav>
		<ListItem title="Overview" href="/" active />
		<ListItem title="Projects" href="/projects" />
	</List>
</nav>

<List>
	<ListItem title="Alex Morgan" subtitle="Design">
		{#snippet append()}5 open{/snippet}
	</ListItem>
</List>
