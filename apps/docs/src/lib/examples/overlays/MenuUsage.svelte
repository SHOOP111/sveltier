<script lang="ts">
	import { Button, Menu } from '@sveltier/ui';
	import { mdiDelete, mdiDownload, mdiPencil } from '@mdi/js';

	// The page decides what each item does.
	let { run }: { run: (value?: string) => void } = $props();
</script>

<Menu
	items={[
		{ label: 'Rename', value: 'rename', icon: mdiPencil, shortcut: 'F2' },
		{ label: 'Move to archive', value: 'move', disabled: true },
		{ heading: 'Export' },
		{ label: 'Summary as PDF', value: 'pdf', icon: mdiDownload },
		{ separator: true },
		{ label: 'Delete project', value: 'delete', icon: mdiDelete, danger: true }
	]}
	onselect={(item) => run(item.value)}
>
	{#snippet trigger(attributes)}
		<Button {...attributes} variant="outlined">Project actions</Button>
	{/snippet}
</Menu>
