<script lang="ts">
	// A toolbar of icon buttons, each named by aria-label and described by a tooltip, and a
	// longer description below a button.
	import { Button, Tooltip } from '@sveltier/ui';
	import Glyph, { type GlyphName } from '../button/Glyph.svelte';

	const TOOLS: { name: string; text: string; glyph: GlyphName }[] = [
		{ name: 'Copy', text: 'Copy the link', glyph: 'copy' },
		{ name: 'Download', text: 'Download the report as a PDF', glyph: 'download' },
		{ name: 'Share', text: 'Share a read-only copy', glyph: 'share' }
	];
</script>

<div class="docs-demo">
	<div class="docs-actions">
		{#each TOOLS as tool (tool.glyph)}
			<Tooltip text={tool.text}>
				{#snippet trigger(attributes)}
					<Button {...attributes} icon variant="text" aria-label={tool.name}>
						<Glyph name={tool.glyph} />
					</Button>
				{/snippet}
			</Tooltip>
		{/each}
	</div>
	<div class="docs-actions">
		<Tooltip
			text="Stops every reminder until you turn them back on. Messages and mentions still arrive."
			side="bottom"
		>
			{#snippet trigger(attributes)}
				<Button {...attributes} variant="outlined">Pause reminders</Button>
			{/snippet}
		</Tooltip>
	</div>
</div>
