<script lang="ts">
	// One page of the example app: the same projects and changes under each page's title.
	import { Card, Col, Container, List, ListItem, Row } from '@sveltier/ui';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const CHANGES = [
		['Brief approved', 'Alex Morgan', '09:41'],
		['Moodboard.png added', 'Jamie Kerr', '09:12'],
		['Homepage copy, second draft', 'Ana Ruiz', '08:55'],
		['Review booked for Tuesday', 'Alex Morgan', '08:30'],
		['Icons exported', 'Mei Tan', 'Mon'],
		['Interview notes shared', 'Tomás Vega', 'Mon'],
		['Three tasks moved to May', 'Jamie Kerr', 'Mon'],
		['Colours checked for contrast', 'Mei Tan', 'Fri'],
		['Welcome tour planned', 'Ana Ruiz', 'Fri'],
		['Project started', 'Alex Morgan', 'Thu']
	];
</script>

<svelte:head>
	<title>{data.title} · App layout example · Sveltier</title>
</svelte:head>

<Container size="md" class="example-page">
	<h1>{data.title}</h1>
	<Row gap={13}>
		<Col cols={12} sm={6}>
			<Card title="Website redesign" subtitle="Due in May" level={2}>
				<p class="example-figure">12 of 18</p>
			</Card>
		</Col>
		<Col cols={12} sm={6}>
			<Card title="Mobile app" subtitle="In beta" level={2}>
				<p class="example-figure">30 of 42</p>
			</Card>
		</Col>
	</Row>
	<h2>Latest changes</h2>
	<List>
		{#each CHANGES as [title, author, when], index (index)}
			<ListItem {title} subtitle={author}>
				{#snippet append()}<span class="example-when">{when}</span>{/snippet}
			</ListItem>
		{/each}
	</List>
</Container>

<style>
	/* The page's blocks a φ step apart, inside the container's width. */
	:global(.example-page) {
		display: grid;
		gap: var(--sv-space-21);
	}

	h1 {
		font: var(--sv-weight-display) var(--sv-text-title) / var(--sv-leading-snug)
			var(--sv-font-display);
		letter-spacing: var(--sv-tracking-display);
	}

	h2 {
		font: var(--sv-weight-display) var(--sv-text-lg) / var(--sv-leading-snug) var(--sv-font-display);
	}

	.example-when,
	.example-figure {
		font-family: var(--sv-font-data);
		font-variant-numeric: tabular-nums;
	}

	.example-figure {
		font-size: var(--sv-text-xl);
	}
</style>
