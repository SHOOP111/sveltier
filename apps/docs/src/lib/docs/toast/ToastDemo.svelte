<script lang="ts">
	// Toasts about what just happened: a message archived with Undo, a saved draft, an upload that
	// failed with Retry, and an export that stays until it is ready.
	import { Button, useToast } from '@sveltier/ui';

	const toast = useToast();
	let archived = $state(0);

	function archive() {
		archived++;
		toast.show('Message archived', {
			action: {
				label: 'Undo',
				onclick: () => {
					archived--;
					toast.show('Message back in the inbox');
				}
			}
		});
	}

	function upload() {
		toast.show('The photo did not upload', {
			color: 'error',
			action: {
				label: 'Retry',
				onclick: () => toast.show('Photo uploaded', { color: 'success' })
			}
		});
	}

	async function exportContacts() {
		const id = toast.show('Preparing your export…', { duration: 0 });
		await new Promise((done) => setTimeout(done, 3000));
		toast.dismiss(id);
		toast.show('Export ready', { color: 'success' });
	}
</script>

<div class="docs-demo">
	<div class="docs-actions">
		<Button onclick={archive}>Archive message</Button>
		<Button variant="outlined" onclick={() => toast.show('Draft saved', { color: 'success' })}>
			Save draft
		</Button>
		<Button variant="outlined" color="error" onclick={upload}>Upload photo</Button>
		<Button variant="text" onclick={exportContacts}>Export contacts</Button>
	</div>
	<p class="docs-dim">Messages archived: <code>{archived}</code></p>
</div>
