<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Project = { id: string; name: string; client: string; tasks: number; done: number };

	let { projects }: { projects: Project[] } = $props();

	const columns: TableColumn<Project>[] = [
		{ key: 'name', label: 'Project', rowHeader: true },
		{ key: 'client', label: 'Client', stack: 'secondary' },
		{ key: 'tasks', label: 'Tasks', stack: 'primary' },
		{ key: 'done', label: 'Done', stack: 'primary', format: (done) => `${done}%` }
	];
</script>

<!-- The name is the link; a press anywhere on the row, or on the block on a phone, follows it. -->
<Table
	caption="Projects"
	{columns}
	items={projects}
	itemKey="id"
	stack="sm"
	rowHref={(project) => `/projects/${project.id}`}
/>
