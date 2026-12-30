<script lang="ts">
	import { Button, Card, SegmentedControl, Switch, useTheme, useToast } from '@sveltier/ui';
	import { getStudio } from '#lib/studio.svelte.js';

	const studio = getStudio();
	const theme = useTheme();
	const toast = useToast();

	const appearance = $derived([
		{ value: theme.light, label: 'Light' },
		{ value: theme.dark, label: 'Dark' },
		{ value: 'system', label: 'System' }
	]);
</script>

<svelte:head><title>Settings · Daybreak</title></svelte:head>

<h1>Settings</h1>

<div class="stack">
	<Card title="Appearance" level={2}>
		<SegmentedControl
			aria-label="Appearance"
			options={appearance}
			bind:value={() => theme.choice, (choice) => theme.set(choice)}
		/>
	</Card>

	<Card title="Reminders" level={2}>
		<div class="rows">
			<Switch
				label="The day before"
				hint="In the evening, with what to bring."
				bind:checked={studio.remindDayBefore}
			/>
			<Switch label="An hour before" bind:checked={studio.remindHourBefore} />
		</div>
	</Card>

	<Card title="Email" level={2}>
		<Switch
			label="News from the studio"
			hint="New classes and teachers, once a month."
			bind:checked={studio.newsletter}
		/>
	</Card>

	<div>
		<Button
			variant="outlined"
			color="error"
			onclick={() => toast.show('Signing out is not part of this demo')}
		>
			Sign out
		</Button>
	</div>
</div>

<style>
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.stack {
		display: grid;
		gap: var(--sv-space-21);
	}
	.rows {
		display: grid;
		gap: var(--sv-space-13);
	}
</style>
