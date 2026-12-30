<script lang="ts">
	import {
		Card,
		Chip,
		Guilloche,
		ProgressLinear,
		SecureMask,
		Slider,
		Switch,
		useToast
	} from '@sveltier/ui';
	import { today } from '#lib/dates.js';
	import { getStudio, MEMBER } from '#lib/studio.svelte.js';

	const studio = getStudio();
	const toast = useToast();

	const month = today().slice(0, 7);
	const classesThisMonth = $derived(
		studio.bookings.filter((booking) => booking.date.startsWith(month)).length
	);
</script>

<svelte:head><title>Pass · Daybreak</title></svelte:head>

<h1>Your pass</h1>

<div class="stack">
	<!-- The pass itself: shown at the desk, its number whole only on request. -->
	<div class="face" class:paused={studio.paused}>
		<Guilloche class="face__art" color="on-primary" pattern="waves" lines={10} />
		<div class="face__row">
			<span class="face__brand">Daybreak</span>
			{#if studio.paused}<Chip size="sm" variant="tonal">Paused</Chip>{/if}
		</div>
		<SecureMask
			class="face__number"
			label="Member number"
			value={MEMBER.number}
			color="on-primary"
			toggle
			hideAfter={30_000}
		/>
		<div class="face__row face__small">
			<span>{MEMBER.name}</span>
			<span>Since {MEMBER.since}</span>
		</div>
	</div>

	<Card title="This month" level={2}>
		<p class="count">
			{classesThisMonth} <span class="muted">of {studio.goal} classes, booked ones included</span>
		</p>
		<ProgressLinear
			value={Math.min(100, (classesThisMonth / studio.goal) * 100)}
			label="Classes of this month's goal"
		/>
	</Card>

	<Card title="Manage" level={2}>
		<div class="controls">
			<Slider
				label="Monthly goal"
				min={2}
				max={20}
				step={1}
				format={(value) => `${value} classes`}
				bind:value={studio.goal}
			/>
			<Switch
				label="Pause pass"
				hint="Stops new bookings. The classes you booked stay."
				bind:checked={studio.paused}
				onchange={(paused) => toast.show(paused ? 'Your pass is paused' : 'Your pass is back on')}
			/>
		</div>
	</Card>
</div>

<style>
	.stack {
		display: grid;
		gap: var(--sv-space-21);
	}
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.face {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: grid;
		align-content: space-between;
		gap: var(--sv-space-21);
		aspect-ratio: 1.618; /* φ */
		max-inline-size: 24rem;
		padding: var(--sv-space-21);
		border-radius: var(--sv-radius-lg);
		background: linear-gradient(
			135deg,
			var(--sv-color-primary),
			oklch(from var(--sv-color-primary) calc(l - 0.08) c calc(h - 20))
		);
		color: var(--sv-color-on-primary);
		box-shadow: var(--sv-shadow);
		transition: filter var(--sv-duration-normal) var(--sv-ease);
	}
	.face.paused {
		filter: grayscale(1);
	}
	.face :global(.face__art) {
		position: absolute;
		inset: 0;
		z-index: -1;
	}
	.face__row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sv-space-8);
	}
	.face__brand {
		font-family: var(--sv-font-display);
		font-size: var(--sv-text-xl);
		font-weight: var(--sv-weight-display);
	}
	.face :global(.face__number) {
		font-family: var(--sv-font-data);
		font-size: var(--sv-text-lg);
	}
	.face__small {
		font-size: var(--sv-text-sm);
	}
	.count {
		margin: 0 0 var(--sv-space-13);
		font-size: var(--sv-text-xl);
	}
	.muted {
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
	.controls {
		display: grid;
		gap: var(--sv-space-21);
	}
</style>
