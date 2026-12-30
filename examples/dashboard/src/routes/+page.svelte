<script lang="ts">
	import { page } from '$app/state';
	import {
		Amount,
		Button,
		Card,
		Col,
		Delta,
		Dialog,
		Ledger,
		LedgerRow,
		Odometer,
		Row,
		Table,
		Tabs,
		useToast,
		type TableColumn,
		type TabsItem
	} from '@sveltier/ui';
	import {
		grow,
		pages as samplePages,
		sources as sampleSources,
		type Channel,
		type SitePage,
		type Source
	} from '#lib/site.js';

	const toast = useToast();
	const PERCENT = { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 } as const;

	let pages = $state(samplePages);
	let sources = $state(sampleSources);
	let channel = $state<Channel>('search');

	// The page whose detail shows under its row, by id. The command palette opens one through the
	// address, /?page=pricing.
	let expanded = $state(page.url.searchParams.get('page'));
	$effect(() => {
		const id = page.url.searchParams.get('page');
		if (id) expanded = id;
	});

	// The page waiting for the user to confirm its unpublishing, if any.
	let leaving = $state<SitePage | null>(null);

	// Visits come in: new counts every second and a half, as a socket would send them.
	$effect(() => {
		const timer = setInterval(() => {
			pages = pages.map(visit);
			sources = {
				search: sources.search.map(visit),
				social: sources.social.map(visit),
				links: sources.links.map(visit)
			};
		}, 1500);
		return () => clearInterval(timer);
	});

	function visit<T extends { visits: number }>(item: T): T {
		return { ...item, visits: grow(item.visits) };
	}

	const changeOf = (item: { visits: number; before: number }) => item.visits / item.before - 1;

	const visits = $derived(pages.reduce((sum, p) => sum + p.visits, 0));
	const before = $derived(pages.reduce((sum, p) => sum + p.before, 0));
	const signUps = $derived(pages.reduce((sum, p) => sum + p.signUps, 0));

	const columns: TableColumn<SitePage>[] = [
		{ key: 'title', label: 'Page', rowHeader: true },
		{ key: 'path', label: 'Address', stack: 'secondary' },
		{ key: 'signUps', label: 'Sign-ups', sort: true },
		{
			key: 'seconds',
			label: 'Time',
			sort: true,
			format: (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
		},
		{ key: 'visits', label: 'Visits', sort: true, cell: count, stack: 'primary' },
		{ id: 'change', label: 'Change', value: changeOf, sort: true, cell: change, stack: 'primary' }
	];

	const CHANNEL_TABS: TabsItem<Channel>[] = [
		{ value: 'search', label: 'Search' },
		{ value: 'social', label: 'Social' },
		{ value: 'links', label: 'Links' }
	];

	const sourceColumns: TableColumn<Source>[] = [
		{ key: 'name', label: 'From', rowHeader: true },
		{ key: 'visits', label: 'Visits', cell: count },
		{ id: 'change', label: 'Change', value: changeOf, cell: change }
	];

	function confirmUnpublish() {
		const gone = leaving;
		if (!gone) return;
		// By id: the counts moved on since the dialog opened, and each update is a new object.
		const index = pages.findIndex((p) => p.id === gone.id);
		pages = pages.filter((p) => p.id !== gone.id);
		leaving = null;
		expanded = null;
		toast.show(`${gone.title} is unpublished`, {
			action: {
				label: 'Undo',
				onclick: () => (pages = pages.toSpliced(index, 0, gone))
			}
		});
	}
</script>

{#snippet count(item: { visits: number })}
	<Amount value={item.visits} flash />
{/snippet}

{#snippet change(item: { visits: number; before: number })}
	<Delta value={changeOf(item)} format={PERCENT} />
{/snippet}

{#snippet detail(p: SitePage, close: () => void)}
	<div class="detail">
		<Ledger density="compact">
			<LedgerRow label="Visits today" value={p.visits} />
			<LedgerRow label="Yesterday, by this time" value={p.before} />
			<LedgerRow label="Difference">
				<Delta value={p.visits - p.before} />
			</LedgerRow>
			<LedgerRow label="Visitors who sign up" value={p.signUps / p.visits} format={PERCENT} />
			<LedgerRow label="Share of all visits" value={p.visits / visits} format={PERCENT} />
		</Ledger>
		<div class="detail__actions">
			<Button variant="text" color="neutral" onclick={close}>Hide</Button>
			<Button variant="tonal" color="error" onclick={() => (leaving = p)}>Unpublish</Button>
		</div>
	</div>
{/snippet}

<svelte:head><title>Overview · Studio</title></svelte:head>

<div class="page">
	<h1>Overview</h1>

	<Row>
		<Col cols={6} lg={3}>
			<Card title="Visits today" level={2} variant="outlined">
				<p class="figure"><Odometer value={visits} /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Since yesterday" level={2} variant="outlined">
				<p class="figure"><Delta value={visits - before} arrow /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Sign-ups" level={2} variant="outlined">
				<p class="figure"><Amount value={signUps} /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Visitors who sign up" level={2} variant="outlined">
				<p class="figure"><Amount value={signUps / visits} format={PERCENT} /></p>
			</Card>
		</Col>
	</Row>

	<Row>
		<Col cols={12} lg={8}>
			<section aria-labelledby="pages">
				<h2 id="pages">Pages</h2>
				<!-- Below 600px of its box, each row shows as a block: the page, visits and change. -->
				<Table
					aria-labelledby="pages"
					{columns}
					items={pages}
					itemKey="id"
					stack="sm"
					{detail}
					bind:expanded
				/>
			</section>
		</Col>
		<Col cols={12} lg={4}>
			<section aria-labelledby="sources">
				<h2 id="sources">Sources</h2>
				<Tabs aria-label="Channels" items={CHANNEL_TABS} mark="background" bind:value={channel}>
					{#snippet panel(tab)}
						<Table
							aria-label="Visits from {tab.label.toLowerCase()}"
							columns={sourceColumns}
							items={sources[tab.value]}
							itemKey="name"
							size="sm"
							density="compact"
						/>
					{/snippet}
				</Tabs>
			</section>
		</Col>
	</Row>
</div>

<Dialog
	title="Unpublish {leaving?.title}?"
	open={leaving !== null}
	onclose={() => (leaving = null)}
>
	{#if leaving}
		<p>
			{leaving.path} stops working at once. It was opened <Amount value={leaving.visits} /> times today.
		</p>
	{/if}
	{#snippet actions({ close })}
		<Button variant="text" onclick={close}>Keep it</Button>
		<Button color="error" onclick={confirmUnpublish}>Unpublish</Button>
	{/snippet}
</Dialog>

<style>
	.page {
		display: grid;
		gap: var(--sv-space-21);
		padding: var(--sv-space-21);
	}
	h1,
	h2 {
		margin: 0;
	}
	h2 {
		margin-block-end: var(--sv-space-8);
		font-size: var(--sv-text-lg);
	}
	.figure {
		margin: 0;
		font-size: var(--sv-text-xl);
	}
	.detail {
		display: grid;
		gap: var(--sv-space-13);
		max-inline-size: 28rem;
	}
	.detail__actions {
		display: flex;
		gap: var(--sv-space-8);
		justify-content: end;
	}
</style>
