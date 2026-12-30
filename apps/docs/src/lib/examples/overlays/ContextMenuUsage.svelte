<script lang="ts">
	import { ContextMenu, Table, type TableColumn } from '@sveltier/ui';

	type FileRow = { id: string; name: string; size: string };
	let {
		files,
		remove,
		copy
	}: {
		files: FileRow[];
		remove: (id: string) => void;
		copy: (id: string) => void;
	} = $props();

	const columns: TableColumn<FileRow>[] = [
		{ key: 'name', label: 'Name', rowHeader: true },
		{ key: 'size', label: 'Size' }
	];
	// The file the menu opened on, from the row's data-id.
	let file = $state('');
</script>

<ContextMenu
	label="File actions"
	items={[
		{ label: 'Copy link', value: 'copy' },
		{ separator: true },
		{ label: 'Delete file', value: 'delete', danger: true }
	]}
	onopen={(row) => (file = row.dataset.id ?? '')}
	onselect={(item) => (item.value === 'delete' ? remove(file) : copy(file))}
>
	{#snippet target(attributes)}
		<Table
			caption="Files"
			{columns}
			items={files}
			itemKey="id"
			rowAttributes={(f) => ({ ...attributes, 'data-id': f.id })}
		/>
	{/snippet}
</ContextMenu>
