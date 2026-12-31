<script lang="ts">
	// A terminal command on one line with a button that copies it.
	import SwapIcon from '#lib/docs/SwapIcon.svelte';

	let {
		command,
		label
	}: {
		command: string;
		/** What the button does, for screen readers: "Copy the install command". */
		label: string;
	} = $props();

	const COPY =
		'M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z';
	const CHECK = 'M21 7 9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59z';

	let copied = $state(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(command);
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			// Clipboard blocked; the command stays selectable.
		}
	}
</script>

<div class="command">
	<span class="command__prompt" aria-hidden="true">$</span>
	<code>{command}</code>
	<button type="button" class="command__copy" aria-label={copied ? 'Copied' : label} onclick={copy}>
		<SwapIcon path={COPY} done={CHECK} on={copied} size="xs" />
	</button>
</div>

<style>
	.command {
		display: inline-flex;
		align-items: center;
		gap: var(--sv-space-8);
		padding: var(--sv-space-3) var(--sv-space-3) var(--sv-space-3) var(--sv-space-13);
		border: var(--sv-hairline) solid var(--sv-color-border-soft);
		border-radius: var(--sv-radius-md);
		background-color: color-mix(in oklch, var(--sv-color-surface-raised) 85%, transparent);
		box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.06);
		font: var(--sv-text-sm) / 1.4 var(--sv-font-data);
	}

	.command__prompt {
		color: var(--brand-orange);
		user-select: none;
	}

	.command__copy {
		display: grid;
		place-items: center;
		inline-size: 2rem;
		block-size: 2rem;
		border: 0;
		border-radius: calc(var(--sv-radius-md) - 2px);
		background: none;
		color: var(--sv-color-text-muted);
		cursor: pointer;
		transition:
			color var(--sv-duration-fast) var(--sv-ease),
			background-color var(--sv-duration-fast) var(--sv-ease),
			transform var(--sv-duration-fast) var(--sv-ease);
	}

	.command__copy:hover {
		background-color: color-mix(in oklch, var(--sv-color-text) 8%, transparent);
		color: var(--sv-color-text);
	}

	.command__copy:active {
		transform: scale(var(--sv-press-scale));
	}

	.command__copy:focus-visible {
		outline: var(--sv-focus-width) solid var(--sv-color-primary);
		outline-offset: var(--sv-focus-offset);
	}
</style>
