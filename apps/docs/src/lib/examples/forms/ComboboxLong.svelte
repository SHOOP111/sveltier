<script lang="ts">
	import { Combobox, type SelectOption } from '@sveltier/ui';

	let { airports }: { airports: SelectOption[] } = $props();
	let airport = $state<string | null>(null);
</script>

<!-- Hundreds of airports: the list opens up to 60% of the window's height. -->
<Combobox label="Airport" options={airports} bind:value={airport} listHeight="60dvh" />
