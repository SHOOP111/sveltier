<script lang="ts">
	// Setting up a workspace in a column, the logo step flagged: an error shows on its step
	// whether it is done or not.
	import { Stepper, type StepperItem } from '@sveltier/ui';

	const steps: StepperItem[] = [
		{ value: 'email', label: 'Email', description: 'Confirmed' },
		{ value: 'logo', label: 'Logo', description: 'The file is too large', error: true },
		{ value: 'team', label: 'Invite your team', description: 'Up to 20 people' },
		{ value: 'done', label: 'Ready to go' }
	];
	let step = $state('team');
</script>

<div class="docs-demo">
	<Stepper aria-label="Workspace setup" orientation="vertical" items={steps} bind:value={step} />
</div>
