<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Project = { name: string; owner: string; tasks: number; done: number };
	let { projects }: { projects: Project[] } = $props();

	// A key is a property of the items: a typo is a type error that lists the real ones.
	const columns: TableColumn<Project>[] = [
		{ key: 'name', label: 'Project', rowHeader: true, sort: true },
		{ key: 'owner', label: 'Owner', sort: true },
		{ key: 'tasks', label: 'Tasks', sort: true },
		{ key: 'done', label: 'Done', sort: true, format: (done) => `${done}%` }
	];
</script>

<Table caption="Projects" {columns} items={projects} />
