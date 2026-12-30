<script>
	import { Button } from '@sveltier/ui';
	let { invitation } = $props();
	let sending = $state(false);

	async function send() {
		sending = true;
		try {
			await fetch(`/api/invitations/${invitation.id}/send`, { method: 'POST' });
		} finally {
			sending = false;
		}
	}
</script>

<!-- Ignores presses while loading, so the invitation is sent once. -->
<Button loading={sending} onclick={send}>Send invitation</Button>
