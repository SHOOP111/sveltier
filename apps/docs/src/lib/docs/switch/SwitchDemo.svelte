<script lang="ts">
	// Settings that apply at once: two switches, and one that waits until it has something to send.
	import { Switch } from '@sveltier/ui';

	let notifications = $state(true);
	let biometrics = $state(false);
	let digest = $state(false);
</script>

<div class="docs-demo">
	<div class="docs-choices">
		<Switch
			label="Comment notifications"
			hint="When someone replies to you or mentions you"
			bind:checked={notifications}
		/>
		<Switch label="Sign in with biometrics" bind:checked={biometrics} />
		<Switch
			label="Weekly summary"
			hint="Available once your team has two people"
			disabled
			bind:checked={digest}
		/>
	</div>
	<p class="docs-dim">
		Bound values: <code>notifications = {JSON.stringify(notifications)}</code>,
		<code>biometrics = {JSON.stringify(biometrics)}</code>
	</p>
</div>
