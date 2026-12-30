<script lang="ts">
	// Files in a Table, with one ContextMenu on every row: right-click a row to act on that file. The
	// menu's heading names the file it opened on.
	import { ContextMenu, Table, type MenuItem, type TableColumn } from '@sveltier/ui';

	type FileRow = { name: string; kind: string; owner: string; size: number };

	// Simple geometric shapes on a 24-unit grid, drawn for these docs.
	const COPY = 'M8 8h12v12H8zm2 2v8h8v-8zM4 4h12v2H6v10H4z';
	const DOWNLOAD = 'M11 4h2v9l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4L11 13zM5 18h14v2H5z';
	const DELETE = 'M9 3h6v2h5v2H4V5h5zM6 8h12l-1 13H7z';

	let files = $state<FileRow[]>([
		{ name: 'Brief.pdf', kind: 'Document', owner: 'Alex Morgan', size: 1.2 },
		{ name: 'Moodboard.png', kind: 'Image', owner: 'Jamie Kerr', size: 18.4 },
		{ name: 'Walkthrough.mp4', kind: 'Video', owner: 'Alex Morgan', size: 96 }
	]);
	const columns: TableColumn<FileRow>[] = [
		{ key: 'name', label: 'Name', rowHeader: true },
		{ key: 'kind', label: 'Kind' },
		{ key: 'owner', label: 'Owner' },
		{ key: 'size', label: 'Size', format: (size) => `${size.toFixed(1)} MB` }
	];

	let file = $state('');
	let done = $state('');
	const items: MenuItem[] = $derived([
		{ heading: file },
		{ label: 'Copy link', value: 'copy', icon: COPY, shortcut: 'Ctrl+C' },
		{ label: 'Download', value: 'download', icon: DOWNLOAD },
		{ separator: true },
		{ label: 'Delete file', value: 'delete', icon: DELETE, danger: true }
	]);

	function run(value: string | undefined) {
		if (value === 'delete') files = files.filter((f) => f.name !== file);
		done = `${value} ${file}`;
	}
</script>

<div class="docs-demo">
	<ContextMenu
		label="File actions"
		{items}
		onopen={(row) => (file = row.dataset.name ?? '')}
		onselect={(item) => run(item.value)}
	>
		{#snippet target(attributes)}
			<Table
				caption="Files"
				{columns}
				items={files}
				itemKey="name"
				rowAttributes={(f) => ({ ...attributes, 'data-name': f.name })}
			/>
		{/snippet}
	</ContextMenu>
	<p class="docs-dim">Last action: <code>{JSON.stringify(done)}</code></p>
</div>
