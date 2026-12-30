<script lang="ts">
	import { goto } from '$app/navigation';
	import { Tree, type TreeItem } from '@sveltier/ui';

	// Nodes carry their own fields: onselect and the item snippet receive them typed.
	type Folder = TreeItem & { href: string; files: number; children?: Folder[] };
	let { folders }: { folders: Folder[] } = $props();
</script>

<Tree aria-label="Folders" items={folders} onselect={(folder) => goto(folder.href)}>
	{#snippet item(folder)}
		<span class="name">{folder.label}</span>
		<span class="count">{folder.files}</span>
	{/snippet}
</Tree>

<style>
	.name {
		flex: 1;
	}
	.count {
		font-variant-numeric: tabular-nums;
	}
</style>
