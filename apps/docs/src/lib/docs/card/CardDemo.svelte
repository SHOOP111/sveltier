<script lang="ts">
	// A full card, and the same summary in other variants and colours.
	import { Avatar, Button, Card, Chip, Icon, type Color, type Variant } from '@sveltier/ui';

	const DOTS =
		'M5 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z';
	const OTHERS: Array<{ variant: Variant; color: Color; title: string }> = [
		{ variant: 'outlined', color: 'neutral', title: 'Outlined' },
		{ variant: 'tonal', color: 'neutral', title: 'Tonal' },
		{ variant: 'flat', color: 'primary', title: 'Flat' }
	];
</script>

<div class="docs-demo">
	<div class="docs-card-grid">
		<Card title="Website redesign" subtitle="Six people · due in May" level={3}>
			{#snippet prepend()}<Avatar color="success">WR</Avatar>{/snippet}
			{#snippet append()}
				<Button icon variant="text" aria-label="Project options"><Icon path={DOTS} /></Button>
			{/snippet}
			<p class="docs-card-amount">12 of 18 tasks</p>
			<div class="docs-actions">
				<Chip color="success">5 done this week</Chip>
			</div>
			{#snippet actions()}
				<Button variant="tonal">Open board</Button>
				<Button variant="text">Share</Button>
			{/snippet}
		</Card>
		<div class="docs-card-stack">
			{#each OTHERS as card (card.title)}
				<Card
					variant={card.variant}
					color={card.color}
					title={card.title}
					subtitle="In review · 3 comments"
					level={3}
				/>
			{/each}
		</div>
	</div>
</div>
