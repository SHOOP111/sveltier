<script lang="ts">
	// An invitation that mounts and unmounts with the theme's timing, with a choice of transition.
	import { fade, grow, pop, rise, SegmentedControl, type TransitionOptions } from '@sveltier/ui';

	const TRANSITIONS = { fade, rise, pop, grow };
	type Kind = keyof typeof TRANSITIONS;
	const KINDS = Object.keys(TRANSITIONS) as Kind[];

	let kind = $state<Kind>('rise');
	let shown = $state(true);

	// The directive takes one function, so this one runs whichever transition is chosen. grow comes
	// out of the Invitation button.
	let button = $state<HTMLButtonElement>();
	const chosen = (node: Element, options?: TransitionOptions) =>
		kind === 'grow'
			? grow(node, { ...options, from: () => button })
			: TRANSITIONS[kind](node, options);
</script>

<div class="docs-demo">
	<div class="docs-demo__controls">
		<SegmentedControl
			aria-label="Transition"
			size="sm"
			options={KINDS.map((value) => ({ value, label: value }))}
			bind:value={kind}
		/>
		<button
			bind:this={button}
			type="button"
			class="docs-button"
			aria-expanded={shown}
			onclick={() => (shown = !shown)}>Invitation</button
		>
	</div>
	<div class="docs-motion-stage">
		{#if shown}
			<div class="docs-receipt" role="group" aria-label="Meeting invitation" transition:chosen>
				<span class="docs-dim">Design review</span>
				<strong class="docs-receipt__amount">Tuesday, 14:00</strong>
				<span class="docs-dim">With Alex Morgan, in the Birch room</span>
			</div>
		{/if}
	</div>
	<p class="docs-dim">
		Hide and show the invitation with each transition. Switch theme packs to feel their timing, or
		turn on reduced motion in your system settings to see it become instant.
	</p>
</div>
