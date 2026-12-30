<script lang="ts">
	// A popover anchored to a fixed button, placed natively or by the fallback script.
	import {
		anchored,
		physical,
		type AnchoredOptions
	} from '../../lib/primitives/anchored/anchored.js';
	import { follow } from '../../lib/primitives/anchored/fallback.js';

	let {
		low = false,
		scrolled = false,
		rows = 0,
		maxHeight,
		minHeight,
		wide = false,
		left,
		end = false,
		spill = false,
		dir = 'ltr',
		placement = {},
		fallback = false
	}: {
		low?: boolean;
		/** The anchor 1380px down a long page, so scrolling the window moves it. */
		scrolled?: boolean;
		/** Rows of 40px in a floating element that grows with them up to 336px, then scrolls. */
		rows?: number;
		/** A max height set on the floating element itself, in its style attribute. */
		maxHeight?: string;
		/** A min height set on the floating element, which it cannot be shorter than. */
		minHeight?: string;
		/** A floating element 432px wide, in place of 160px. */
		wide?: boolean;
		/** Where the anchor starts from the left, in place of 200px. */
		left?: string;
		/** The anchor 20px from the window's right edge: no room for the element beside it. */
		end?: boolean;
		/** A floating element that does not scroll: its content spills out of it. */
		spill?: boolean;
		dir?: 'ltr' | 'rtl';
		placement?: Omit<AnchoredOptions, 'anchor'>;
		fallback?: boolean;
	} = $props();

	let anchor = $state<HTMLButtonElement>();

	function open(element: HTMLElement) {
		element.showPopover();
	}

	// The script path on its own, resolved the way anchored() resolves it.
	function byScript(element: HTMLElement) {
		const [side, align] = physical(
			placement.side ?? 'bottom',
			placement.align ?? 'start',
			dir === 'rtl'
		);
		return follow(anchor!, element, {
			side,
			align,
			offset: placement.offset ?? 5,
			flip: placement.flip ?? true
		});
	}
</script>

<div {dir}>
	<button
		type="button"
		class="anchor"
		class:low
		class:scrolled
		class:end
		style:left
		data-testid="anchor"
		bind:this={anchor}>Anchor</button
	>
	{#if scrolled}<div class="page"></div>{/if}
	{#if anchor}
		<div
			popover="manual"
			class="floating"
			class:list={rows > 0}
			class:spill
			class:wide
			style:min-height={minHeight}
			style:max-height={maxHeight}
			data-testid="floating"
			{@attach open}
			{@attach fallback ? byScript : anchored({ anchor, ...placement })}
		>
			{#each { length: rows }, row (row)}<div class="row">Row {row + 1}</div>{:else}Floating{/each}
		</div>
	{/if}
</div>

<style>
	.anchor {
		position: fixed;
		inset-block-start: 100px;
		left: 200px;
		inline-size: 120px;
		block-size: 40px;
		margin: 0;
	}

	.low {
		inset-block-start: auto;
		bottom: 20px;
	}

	.scrolled {
		position: absolute;
		inset-block-start: 1380px;
	}

	.page {
		block-size: 3000px;
	}

	.floating {
		inline-size: 160px;
		block-size: 80px;
		padding: 0;
		border: 0;
	}

	.list {
		block-size: auto;
		max-block-size: 336px;
		overflow: auto;
	}

	.row {
		block-size: 40px;
	}

	.end {
		left: auto;
		right: 20px;
	}

	.spill {
		overflow: visible;
	}

	.wide {
		inline-size: 432px;
	}
</style>
