<script lang="ts">
	import { mdiCalendarPlus } from '@mdi/js';
	import { Button, Card, Icon, List, ListItem, useToast } from '@sveltier/ui';
	import { dayName } from '#lib/dates.js';
	import { getStudio, type Booking } from '#lib/studio.svelte.js';

	const studio = getStudio();
	const toast = useToast();

	const next = $derived(studio.upcoming[0]);
	const later = $derived(studio.upcoming.slice(1));

	function cancel(booking: Booking) {
		studio.cancel(booking);
		toast.show(`${booking.name} is cancelled`, {
			action: { label: 'Undo', onclick: () => studio.restore(booking) }
		});
	}
</script>

{#snippet entry(booking: Booking)}
	<ListItem title={booking.name} subtitle="{dayName(booking.date)} · {booking.teacher}">
		{#snippet detail()}<span class="time">{booking.time}</span>{/snippet}
	</ListItem>
{/snippet}

<svelte:head><title>Home · Daybreak</title></svelte:head>

<h1 class="visually-hidden">Home</h1>

<Card variant="tonal" color="primary" title="Next class" level={2}>
	{#if next}
		<p class="next">{next.name}</p>
		<p class="when">{dayName(next.date)}, {next.time} · {next.teacher}</p>
	{:else}
		<p class="when">Nothing booked yet.</p>
	{/if}
	{#snippet actions()}
		<Button href="/book">
			{#snippet prepend()}<Icon path={mdiCalendarPlus} />{/snippet}
			Book a class
		</Button>
		{#if next}
			<Button variant="text" onclick={() => cancel(next)}>Cancel this one</Button>
		{/if}
	{/snippet}
</Card>

{#if later.length}
	<section aria-labelledby="later">
		<h2 id="later">Coming up</h2>
		<List aria-label="Classes coming up">
			{#each later as booking (booking.id)}{@render entry(booking)}{/each}
		</List>
	</section>
{/if}

<section aria-labelledby="past">
	<h2 id="past">Classes you took</h2>
	<List aria-label="Classes you took">
		{#each studio.past as booking (booking.id)}{@render entry(booking)}{/each}
	</List>
</section>

<style>
	.next {
		margin: 0;
		font-family: var(--sv-font-display);
		font-size: var(--sv-text-headline);
		font-weight: var(--sv-weight-display);
		line-height: var(--sv-leading-tight);
	}
	.when {
		margin: var(--sv-space-8) 0 0;
	}
	section {
		margin-block-start: var(--sv-space-34);
	}
	h2 {
		margin: 0 0 var(--sv-space-8);
		font-size: var(--sv-text-lg);
	}
	.time {
		font-family: var(--sv-font-data);
		font-size: var(--sv-text-sm);
	}
	.visually-hidden {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
