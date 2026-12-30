<script lang="ts">
	// A confirmation before a destructive action, and a field in a dialog that focuses it first.
	import { Button, Dialog, TextField } from '@sveltier/ui';

	let name = $state('Website redesign');
	let deleted = $state(false);
</script>

<div class="docs-demo">
	<div class="docs-actions">
		<Dialog title="Delete this project?" size="sm">
			{#snippet trigger(attributes)}
				<Button {...attributes} color="error" variant="tonal">Delete project</Button>
			{/snippet}
			Its tasks and files go with it. You can bring it back for 30 days.
			{#snippet actions({ close })}
				<Button variant="text" onclick={close}>Keep it</Button>
				<Button
					color="error"
					onclick={() => {
						deleted = true;
						close();
					}}>Delete</Button
				>
			{/snippet}
		</Dialog>
		<Dialog title="Rename the project" closable>
			{#snippet trigger(attributes)}<Button {...attributes} variant="outlined">Rename</Button
				>{/snippet}
			<TextField label="Project name" autofocus bind:value={name} />
			{#snippet actions({ close })}<Button onclick={close}>Done</Button>{/snippet}
		</Dialog>
	</div>
	<p class="docs-dim">
		Bound values: <code>name = {JSON.stringify(name)}</code>,
		<code>deleted = {JSON.stringify(deleted)}</code>
	</p>
</div>
