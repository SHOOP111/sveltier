<script>
	import { Stepper } from '@sveltier/ui';

	const steps = [
		{ value: 'logo', label: 'Logo', description: 'A square picture' },
		{ value: 'team', label: 'Invite your team' },
		{ value: 'review', label: 'Review' }
	];
	let step = $state('logo');
</script>

<Stepper aria-label="Workspace setup" orientation="vertical" items={steps} bind:value={step} />
