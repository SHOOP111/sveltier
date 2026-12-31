<script lang="ts">
	// Two icons in one place, such as copy and done: one fades into the other through a slight
	// blur, so it reads as one icon changing and not as two swapped.
	import { Icon, type IconProps } from '@sveltier/ui';

	let {
		path,
		done,
		on,
		size
	}: { path: string; done: string; on: boolean; size?: IconProps['size'] } = $props();
</script>

<span class="swap-icon">
	<Icon {path} {size} class={{ 'swap-icon__away': on }} />
	<Icon path={done} {size} class={{ 'swap-icon__away': !on }} />
</span>

<style>
	.swap-icon {
		display: inline-grid;
		place-items: center;
	}

	.swap-icon > :global(.sv-icon) {
		grid-area: 1 / 1;
		transition:
			opacity var(--sv-duration-normal) var(--sv-ease),
			transform var(--sv-duration-normal) var(--sv-ease),
			filter var(--sv-duration-normal) var(--sv-ease);
	}

	.swap-icon > :global(.swap-icon__away) {
		opacity: 0;
		transform: scale(0.618);
		filter: blur(2px);
	}
</style>
