<script>
	import { rise } from '@sveltier/ui';
	let shown = $state(false);
</script>

<button type="button" aria-expanded={shown} onclick={() => (shown = !shown)}>Invitation</button>

{#if shown}
	<!-- Or in:pop out:fade, or rise with { distance: 13 }. -->
	<div transition:rise>Design review, Tuesday at 14:00</div>
{/if}
