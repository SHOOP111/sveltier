<script lang="ts">
	import { Button } from '@sveltier/ui';

	let { name, projects, onopen }: { name: string; projects: number; onopen: () => void } = $props();
</script>

<!-- A table cell on a phone: the name opens the person, its label in line with the text under it. -->
<div class="person">
	<Button variant="text" size="xs" density="dense" flush onclick={onopen}>{name}</Button>
	<span>{projects} projects</span>
</div>

<style>
	.person {
		display: grid;
		gap: var(--sv-space-2);
	}
</style>
