<script lang="ts">
	// Loading keeps the button where it was, focused, and ignores presses until it is done.
	import { Button } from '@sveltier/ui';

	let sending = $state(false);
	let sent = $state(0);

	function send() {
		sending = true;
		setTimeout(() => {
			sending = false;
			sent += 1;
		}, 1597);
	}
</script>

<div class="docs-demo">
	<div class="docs-actions">
		<Button loading={sending} onclick={send}>Send invitation</Button>
		<Button variant="outlined" disabled>Disabled</Button>
		<Button variant="text" href="#links">A link</Button>
		<Button variant="text" href="#links" disabled>A disabled link</Button>
	</div>
	<p class="docs-dim" aria-live="polite">
		{sent === 0 ? 'Nothing sent yet.' : `Sent ${sent} ${sent === 1 ? 'time' : 'times'}.`} Press Send invitation
		twice quickly: the second press is ignored while it loads.
	</p>
</div>
