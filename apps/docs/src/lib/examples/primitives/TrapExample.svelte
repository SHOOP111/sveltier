<script>
	import { focusTrap } from '@sveltier/ui';
	let open = $state(false);
	let opener = $state();
</script>

<button type="button" bind:this={opener} onclick={() => (open = true)}>New task</button>

{#if open}
	<!-- Pass the trigger: Safari does not focus a button when it is clicked. -->
	<div
		role="dialog"
		aria-modal="true"
		aria-labelledby="task-title"
		{@attach focusTrap({ returnFocus: opener })}
	>
		<h2 id="task-title">New task</h2>
		<input aria-label="Title" />
		<button type="button" onclick={() => (open = false)}>Close</button>
	</div>
{/if}
