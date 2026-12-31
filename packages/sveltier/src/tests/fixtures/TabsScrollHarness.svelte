<script lang="ts">
	// More tabs than fit in a narrow box, or two that do, in either direction.
	import Tabs from '../../lib/components/Tabs/Tabs.svelte';
	import ThemeProvider from '../../lib/core/theme/ThemeProvider.svelte';
	import { monolith } from '../../lib/themes/monolith.js';

	let {
		count = 9,
		dir = 'ltr',
		value
	}: { count?: number; dir?: 'ltr' | 'rtl'; value?: number } = $props();
	const items = $derived(
		Array.from({ length: count }, (_, i) => ({ value: i, label: `Section ${i + 1}` }))
	);
</script>

<ThemeProvider themes={monolith} theme="monolith-light" storageKey={false}>
	<div {dir} style="inline-size: 300px">
		<Tabs aria-label="Sections" {items} {value} />
	</div>
</ThemeProvider>
