<script>
	import { Switch } from '@sveltier/ui';
	let notifications = $state(true);
</script>

<Switch
	label="Comment notifications"
	hint="When someone replies to you or mentions you"
	bind:checked={notifications}
/>
