<script lang="ts">
	// The pages of a website: visits sortable by their headers, a computed sign-up rate and change,
	// the selected page's row marked, and controls for the density and the loading state.
	import {
		Delta,
		SegmentedControl,
		Switch,
		Table,
		type Density,
		type TableColumn,
		type TableSort
	} from '@sveltier/ui';

	type PageStats = {
		page: string;
		visits: number;
		lastWeek: number;
		signUps: number | null;
	};

	const PAGES: PageStats[] = [
		{ page: 'Home', visits: 12_480, lastWeek: 11_920, signUps: 412 },
		{ page: 'Pricing', visits: 4_310, lastWeek: 3_870, signUps: 298 },
		{ page: 'Guides', visits: 8_045, lastWeek: 8_390, signUps: 121 },
		{ page: 'Templates', visits: 3_162, lastWeek: 2_540, signUps: 187 },
		{ page: 'Blog', visits: 6_728, lastWeek: 6_801, signUps: 54 },
		{ page: 'Changelog', visits: 1_204, lastWeek: 980, signUps: 9 },
		{ page: 'Careers', visits: 655, lastWeek: 702, signUps: null }
	];

	const whole = new Intl.NumberFormat('en-US');
	const percent = new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 1 });
	const changeOf = (p: PageStats) => p.visits - p.lastWeek;

	let selected = $state('Home');
	let sortBy = $state<TableSort | undefined>({ column: 'visits', direction: 'descending' });
	let density = $state<Density>('default');
	let loading = $state(false);

	const columns: TableColumn<PageStats>[] = [
		{ key: 'page', label: 'Page', rowHeader: true, sort: true, cell: name },
		{ key: 'visits', label: 'Visits', sort: true, format: (visits) => whole.format(visits) },
		{ key: 'signUps', label: 'Sign-ups', sort: true },
		{
			id: 'rate',
			label: 'Rate',
			value: (p) => (p.signUps === null ? null : p.signUps / p.visits),
			sort: true,
			format: (rate: number) => percent.format(rate)
		},
		{ id: 'change', label: 'Change', value: changeOf, sort: true, cell: change }
	];
</script>

{#snippet name(p: PageStats)}
	<button
		type="button"
		class="docs-cell-button"
		aria-pressed={p.page === selected}
		onclick={() => (selected = p.page)}
	>
		{p.page}
	</button>
{/snippet}

{#snippet change(p: PageStats)}
	<Delta value={changeOf(p)} decimals={0} />
{/snippet}

<div class="docs-demo">
	<div class="docs-table-controls">
		<SegmentedControl
			aria-label="Density"
			size="sm"
			wrap
			options={[
				{ value: 'dense', label: 'Dense' },
				{ value: 'compact', label: 'Compact' },
				{ value: 'default', label: 'Default' },
				{ value: 'comfortable', label: 'Comfortable' }
			]}
			bind:value={density}
		/>
		<Switch label="Loading" bind:checked={loading} />
	</div>
	<Table
		caption="Visits this week"
		{columns}
		items={loading ? [] : PAGES}
		itemKey="page"
		bind:sortBy
		{density}
		{loading}
		hover
		rowAttributes={(p) => ({ 'aria-current': p.page === selected })}
		style="max-block-size: 18rem"
	/>
	<p class="docs-dim">
		Selected: {selected}. Sorted by {sortBy ? `${sortBy.column}, ${sortBy.direction}` : 'nothing'}.
	</p>
</div>
