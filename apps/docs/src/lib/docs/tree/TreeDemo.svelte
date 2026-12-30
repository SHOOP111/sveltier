<script lang="ts">
	// Documents in folders: open them with the chevrons or the arrow keys, select one with a
	// click or Enter. What is selected and open shows below.
	import { Tree, type TreeItem } from '@sveltier/ui';

	// Simple geometric shapes on a 24-unit grid, drawn for these docs.
	const FOLDER = 'M3 5h7l2 2h9v12H3z';
	const LIST = 'M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z';

	const documents: TreeItem[] = [
		{
			value: 'design',
			label: 'Design',
			icon: FOLDER,
			children: [
				{ value: 'brand', label: 'Brand guide', icon: LIST },
				{ value: 'icons', label: 'Icons', icon: LIST },
				{
					value: 'screens',
					label: 'Screens',
					icon: FOLDER,
					children: [
						{ value: 'phone', label: 'Phone', icon: LIST },
						{ value: 'desktop', label: 'Desktop', icon: LIST }
					]
				}
			]
		},
		{
			value: 'research',
			label: 'Research',
			icon: FOLDER,
			children: [
				{ value: 'interviews', label: 'Interviews', icon: LIST },
				{ value: 'survey', label: 'Survey', icon: LIST }
			]
		},
		{ value: 'notes', label: 'Meeting notes', icon: LIST },
		{ value: 'archive', label: 'Archive', icon: FOLDER, disabled: true, children: [] }
	];

	let selected = $state<string | null>('brand');
	let open = $state(['design']);
</script>

<div class="docs-demo">
	<Tree aria-label="Documents" items={documents} bind:value={selected} bind:expanded={open} />
	<p class="docs-dim">
		Selected: <code>{JSON.stringify(selected)}</code> · open: <code>{JSON.stringify(open)}</code>
	</p>
</div>
