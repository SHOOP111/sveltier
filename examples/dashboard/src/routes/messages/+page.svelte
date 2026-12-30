<script lang="ts">
	import {
		Chip,
		DateRangePicker,
		Pagination,
		Table,
		sortItems,
		type TableColumn,
		type TableSort
	} from '@sveltier/ui';
	import { messages, STATUSES, TOPICS, type Message, type Status, type Topic } from '#lib/site.js';

	const PER_PAGE = 10;

	// The filters: a chip per topic and status, on when its messages show, and a date range.
	let topics = $state<Topic[]>([...TOPICS]);
	let statuses = $state<Status[]>([...STATUSES]);
	let start = $state<string | null>(null);
	let end = $state<string | null>(null);
	let current = $state(1);
	// The table sorts the rows it is given, so with pages the whole list is sorted here first with
	// sortItems, in the order the table would show it, and each page is cut from the sorted list.
	let sortBy = $state<TableSort | undefined>();

	const shown = $derived(
		messages.filter(
			(m) =>
				topics.includes(m.topic) &&
				statuses.includes(m.status) &&
				(!start || m.date >= start) &&
				(!end || m.date <= end)
		)
	);

	// A filter that changes the list starts it over at its first page.
	function toggle<T>(list: T[], item: T, on: boolean): T[] {
		current = 1;
		return on ? [...list, item] : list.filter((x) => x !== item);
	}

	const STATUS_COLOR = { New: 'info', Answered: 'success', Closed: 'neutral' } as const;

	const columns: TableColumn<Message>[] = [
		{ key: 'from', label: 'From', rowHeader: true, sort: true },
		{ key: 'date', label: 'Date', sort: true, align: 'start', stack: 'secondary' },
		{ key: 'topic', label: 'Topic' },
		{ key: 'page', label: 'Page', sort: true },
		{ key: 'wait', label: 'Wait', sort: true, format: (hours) => `${hours} h` },
		{ key: 'status', label: 'Status', cell: status, stack: 'primary' }
	];

	const sorted = $derived(sortItems(shown, columns, sortBy));
	const pages = $derived(Math.max(1, Math.ceil(sorted.length / PER_PAGE)));
	const rows = $derived(sorted.slice((current - 1) * PER_PAGE, current * PER_PAGE));
</script>

{#snippet status(m: Message)}
	<Chip size="sm" variant="tonal" color={STATUS_COLOR[m.status]}>{m.status}</Chip>
{/snippet}

<svelte:head><title>Messages · Studio</title></svelte:head>

<div class="page">
	<h1>Messages</h1>

	<div class="filters" role="group" aria-label="Filters">
		<div class="chips">
			{#each TOPICS as t (t)}
				<Chip selected={topics.includes(t)} onchange={(on) => (topics = toggle(topics, t, on))}
					>{t}</Chip
				>
			{/each}
			{#each STATUSES as s (s)}
				<Chip
					selected={statuses.includes(s)}
					onchange={(on) => (statuses = toggle(statuses, s, on))}>{s}</Chip
				>
			{/each}
		</div>
		<DateRangePicker label="Dates" bind:start bind:end onchange={() => (current = 1)} />
	</div>

	<Table aria-label="Messages" {columns} items={rows} itemKey="id" stack="md" bind:sortBy />

	{#if pages > 1}
		<Pagination count={pages} bind:page={current} />
	{/if}
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--sv-space-21);
		padding: var(--sv-space-21);
	}
	h1 {
		margin: 0;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: var(--sv-space-13);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8);
	}
</style>
