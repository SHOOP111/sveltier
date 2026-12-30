<script>
	import { Button, Icon, Tooltip } from '@sveltier/ui';
	import { mdiContentCopy } from '@mdi/js';
</script>

<!-- The tooltip describes the button; aria-label still names it. -->
<Tooltip text="Copy the link">
	{#snippet trigger(attributes)}
		<Button {...attributes} icon variant="text" aria-label="Copy"
			><Icon path={mdiContentCopy} /></Button
		>
	{/snippet}
</Tooltip>

<Tooltip text="Stops every reminder until you turn them back on." side="bottom">
	{#snippet trigger(attributes)}
		<Button {...attributes} variant="outlined">Pause reminders</Button>
	{/snippet}
</Tooltip>
