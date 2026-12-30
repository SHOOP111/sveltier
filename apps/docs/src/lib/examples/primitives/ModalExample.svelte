<script>
	import { Portal, dismissable, focusTrap, inertOthers, scrollLock } from '@sveltier/ui';
	let open = $state(false);
	let opener = $state();
</script>

<button type="button" bind:this={opener} onclick={() => (open = true)}>Review booking</button>

{#if open}
	<Portal>
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="sheet-title"
			{@attach focusTrap({ returnFocus: opener })}
			{@attach inertOthers()}
			{@attach scrollLock()}
			{@attach dismissable({ ondismiss: () => (open = false) })}
		>
			<h2 id="sheet-title">Confirm booking</h2>
			…
		</div>
	</Portal>
{/if}
