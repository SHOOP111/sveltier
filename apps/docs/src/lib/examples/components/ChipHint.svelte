<script>
	import { Chip, Tooltip } from '@sveltier/ui';
</script>

<!-- A tag that explains itself: focusable, so the keyboard reaches the hint too. -->
<Tooltip text="Still changing: tell us what does not work">
	{#snippet trigger(attributes)}
		<Chip {...attributes} tabindex={0} size="sm" color="warning">Beta</Chip>
	{/snippet}
</Tooltip>
