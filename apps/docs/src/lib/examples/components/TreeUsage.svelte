<script lang="ts">
	import { Tree, type TreeItem } from '@sveltier/ui';
	import { mdiFileDocument, mdiFolder } from '@mdi/js';

	const documents: TreeItem[] = [
		{
			value: 'design',
			label: 'Design',
			icon: mdiFolder,
			children: [
				{ value: 'brand', label: 'Brand guide', icon: mdiFileDocument },
				{ value: 'icons', label: 'Icons', icon: mdiFileDocument }
			]
		},
		{
			value: 'research',
			label: 'Research',
			icon: mdiFolder,
			children: [{ value: 'survey', label: 'Survey', icon: mdiFileDocument }]
		},
		{ value: 'notes', label: 'Meeting notes', icon: mdiFileDocument }
	];
	let selected = $state<string | null>('brand');
	let open = $state(['design']);
</script>

<Tree aria-label="Documents" items={documents} bind:value={selected} bind:expanded={open} />
