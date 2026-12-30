<script lang="ts">
	import {
		Alert,
		Button,
		Card,
		Chip,
		DatePicker,
		Form,
		Ledger,
		LedgerRow,
		List,
		ListItem,
		NumberField,
		RadioGroup,
		Stepper,
		type StepperItem
	} from '@sveltier/ui';
	import { addDays, dayName, isClosed, nextOpenDay, today } from '#lib/dates.js';
	import {
		classes,
		DAYS_AHEAD,
		getStudio,
		KINDS,
		MAX_PLACES,
		type Booking,
		type Kind,
		type StudioClass
	} from '#lib/studio.svelte.js';

	type Step = 'class' | 'time' | 'review';

	const STEPS: StepperItem<Step>[] = [
		{ value: 'class', label: 'Class' },
		{ value: 'time', label: 'Day and time' },
		{ value: 'review', label: 'Review' }
	];
	const start = today();

	const studio = getStudio();

	let step = $state<Step>('class');
	let kinds = $state<Kind[]>([...KINDS]);
	let chosen = $state<StudioClass>();
	let date = $state<string | null>(nextOpenDay(addDays(start, 1)));
	let time = $state<string | null>(null);
	let places = $state<number | null>(1);
	/** The booking once it is made: its ticket replaces the steps. */
	let booked = $state<Booking>();

	const shown = $derived(classes.filter((c) => kinds.includes(c.kind)));
	const left = $derived(chosen?.times.find((t) => t.time === time)?.left ?? MAX_PLACES);

	function choose(next: StudioClass) {
		// The times of another class are not this one's.
		if (next !== chosen) time = null;
		chosen = next;
		step = 'time';
	}

	function confirm() {
		if (!chosen || !date || !time || !places) return;
		booked = studio.book(chosen, date, time, places);
	}

	function restart() {
		step = 'class';
		chosen = undefined;
		time = null;
		places = 1;
		booked = undefined;
	}

	const placesLeft = (n: number) =>
		n === 0 ? 'Full' : n === 1 ? '1 place left' : `${n} places left`;
</script>

{#snippet summary(name: string, teacher: string, day: string, at: string, people: number)}
	<Ledger>
		<LedgerRow label="Class">{name}</LedgerRow>
		<LedgerRow label="With">{teacher}</LedgerRow>
		<LedgerRow label="Day">{dayName(day)}</LedgerRow>
		<LedgerRow label="Time">{at}</LedgerRow>
		<LedgerRow label="Places">{people}</LedgerRow>
	</Ledger>
{/snippet}

<svelte:head><title>Book · Daybreak</title></svelte:head>

<h1>Book a class</h1>

{#if studio.paused}
	<Alert type="info" title="Your pass is paused">
		Turn it back on to book a class.
		{#snippet actions()}<Button variant="tonal" href="/pass">Go to your pass</Button>{/snippet}
	</Alert>
{:else if booked}
	<Card title="You are booked" subtitle="We keep your place until five minutes in." level={2}>
		{@render summary(booked.name, booked.teacher, booked.date, booked.time, booked.places)}
		{#snippet actions()}
			<Button href="/">Done</Button>
			<Button variant="text" onclick={restart}>Book another</Button>
		{/snippet}
	</Card>
{:else}
	<Stepper aria-label="Book a class" items={STEPS} bind:value={step} />

	<div class="step">
		{#if step === 'class'}
			<div class="chips" role="group" aria-label="Kinds of class">
				{#each KINDS as kind (kind)}
					<Chip
						selected={kinds.includes(kind)}
						onchange={(on) =>
							(kinds = on ? [...kinds, kind] : kinds.filter((other) => other !== kind))}
					>
						{kind}
					</Chip>
				{/each}
			</div>
			{#if shown.length}
				<List aria-label="Classes">
					{#each shown as item (item.id)}
						<ListItem
							title={item.name}
							subtitle="{item.teacher} · {item.minutes} min"
							active={item.id === chosen?.id}
							onclick={() => choose(item)}
						/>
					{/each}
				</List>
			{:else}
				<p class="muted">Choose a kind of class to see what is on.</p>
			{/if}
		{:else if step === 'time' && chosen}
			<Form
				onsubmit={(event) => {
					event.preventDefault();
					step = 'review';
				}}
			>
				<p class="muted"><strong>{chosen.name}</strong> with {chosen.teacher}</p>
				<DatePicker
					label="Day"
					hint="Closed on Sundays"
					min={start}
					max={addDays(start, DAYS_AHEAD)}
					isDateDisabled={isClosed}
					required
					bind:value={date}
				/>
				<RadioGroup
					label="Time"
					required
					options={chosen.times.map((t) => ({
						value: t.time,
						label: t.time,
						hint: placesLeft(t.left),
						disabled: t.left === 0
					}))}
					bind:value={time}
				/>
				<NumberField
					label="Places"
					hint="For you and the people you bring"
					min={1}
					max={Math.min(left, MAX_PLACES)}
					step={1}
					required
					bind:value={places}
				/>
				<div class="actions">
					<Button type="submit">Review</Button>
					<Button variant="text" onclick={() => (step = 'class')}>Back</Button>
				</div>
			</Form>
		{:else if step === 'review' && chosen && date && time && places}
			<Card variant="outlined" title="Check your booking" level={2}>
				{@render summary(chosen.name, chosen.teacher, date, time, places)}
				{#snippet actions()}
					<Button onclick={confirm}>Book it</Button>
					<Button variant="text" onclick={() => (step = 'time')}>Change</Button>
				{/snippet}
			</Card>
		{/if}
	</div>
{/if}

<style>
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.step {
		display: grid;
		gap: var(--sv-space-13);
		margin-block-start: var(--sv-space-34);
	}
	.step :global(form) {
		display: grid;
		gap: var(--sv-space-21);
	}
	.chips,
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8);
	}
	.muted {
		margin: 0;
		color: var(--sv-color-text-muted);
	}
	.muted strong {
		color: var(--sv-color-text);
	}
</style>
