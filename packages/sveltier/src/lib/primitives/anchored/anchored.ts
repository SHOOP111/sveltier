import type { Attachment } from 'svelte/attachments';
import './anchored.css';

export const SIDES = ['top', 'bottom', 'start', 'end'] as const;
export const ALIGNS = ['start', 'center', 'end'] as const;
export const PHYSICAL_SIDES = ['top', 'bottom', 'left', 'right'] as const;

/** Side of the anchor. `start` and `end` follow the writing direction. */
export type Side = (typeof SIDES)[number];
/** Alignment along that side, following the writing direction. */
export type Align = (typeof ALIGNS)[number];
export type PhysicalSide = (typeof PHYSICAL_SIDES)[number];

export interface AnchoredOptions {
	/** The element to place against. Nothing happens until it exists. */
	anchor: Element | null | undefined;
	/** Defaults to `'bottom'`. */
	side?: Side;
	/** Defaults to `'start'`. */
	align?: Align;
	/** Gap between the anchor and the floating element, in px. Defaults to 5. */
	offset?: number;
	/**
	 * Move to the opposite side when there is not enough room. An element that scrolls
	 * (`overflow: auto` or `scroll`) and fits neither above nor below is placed on the side
	 * with more room, its own when the two are within 21px, no taller than the room there.
	 * Defaults to `true`.
	 */
	flip?: boolean;
}

/**
 * The physical side, and the alignment in physical terms (start is left or top), of a
 * logical placement in the element's direction. Both placement paths use it, so they agree.
 */
export function physical(side: Side, align: Align, rtl: boolean): [PhysicalSide, Align] {
	if (side === 'top' || side === 'bottom') {
		const mirrored: Align = align === 'start' ? 'end' : align === 'end' ? 'start' : align;
		return [side, rtl ? mirrored : align];
	}
	return [(side === 'end') !== rtl ? 'right' : 'left', align];
}

/** `position-area` in physical keywords: `bottom span-right` is below, from the left edge. */
export function positionArea(side: PhysicalSide, align: Align): string {
	if (align === 'center') return side;
	const vertical = side === 'top' || side === 'bottom';
	const span = vertical
		? align === 'start'
			? 'right'
			: 'left'
		: align === 'start'
			? 'bottom'
			: 'top';
	return `${side} span-${span}`;
}

// The margin that faces the anchor; flipping mirrors it to the other side.
const MARGIN: Record<PhysicalSide, string> = {
	top: 'margin-bottom',
	bottom: 'margin-top',
	left: 'margin-right',
	right: 'margin-left'
};

// The options in anchored.css that fit the element into the room on its side: where it is
// aligned, and across the window below the anchor.
const SHRINK = '--sv-anchored-shrink';
const WIDE = '--sv-anchored-wide';

let names = 0;

/**
 * Whether the element sits in a part of the page whose direction differs from the root's.
 * Firefox (157) misplaces anchored elements there, so the script places them instead.
 */
function mixedDirection(element: HTMLElement): boolean {
	const root = getComputedStyle(document.documentElement).direction;
	return [element, element.parentElement].some(
		(node) => node && getComputedStyle(node).direction !== root
	);
}

/**
 * Places the element next to `anchor` and keeps it there on scroll and resize, flipping to
 * the opposite side when there is not enough room. An element that scrolls (`overflow: auto`
 * or `scroll`, with `box-sizing: border-box`) and fits neither above nor below is placed on
 * the side with more room, no taller than the room there, instead of over the anchor or past
 * the window's edge. Uses CSS anchor positioning where the browser has it, otherwise loads a
 * small script. The element must be positioned against the viewport: a popover in the top
 * layer, or `position: fixed`.
 *
 * @example
 * <button bind:this={trigger}>Account</button>
 * <div popover="manual" {@attach anchored({ anchor: trigger, side: 'bottom', align: 'end' })}>…</div>
 */
export function anchored({
	anchor,
	side = 'bottom',
	align = 'start',
	offset = 5,
	flip = true
}: AnchoredOptions): Attachment<HTMLElement> {
	return (floating) => {
		if (!anchor) return;

		const computed = getComputedStyle(floating);
		const [physicalSide, physicalAlign] = physical(side, align, computed.direction === 'rtl');

		if (!CSS.supports('position-try-fallbacks: flip-block') || mixedDirection(floating)) {
			let stop: (() => void) | undefined;
			let cancelled = false;
			const placement = { side: physicalSide, align: physicalAlign, offset, flip };
			void import('./fallback.js').then(({ follow }) => {
				if (!cancelled) stop = follow(anchor, floating, placement);
			});
			return () => {
				cancelled = true;
				stop?.();
			};
		}

		const name = `--sv-anchor-${++names}`;
		const anchorStyle = (anchor as HTMLElement | SVGElement).style;
		const existing = getComputedStyle(anchor).getPropertyValue('anchor-name');
		anchorStyle.setProperty(
			'anchor-name',
			existing && existing !== 'none' ? `${existing}, ${name}` : name
		);
		const vertical = physicalSide === 'top' || physicalSide === 'bottom';
		const style = floating.style;
		const properties: Record<string, string> = {
			'position-anchor': name,
			'position-area': positionArea(physicalSide, physicalAlign),
			// Chromium (156) tries five options and no more. Aligned as asked: the other side,
			// then the shrinking option on each. Then, for an element too wide for the room
			// beside the anchor, the option across the window on each side, its own side first.
			// One whose content would spill out of it, or be cut off, only flips.
			'position-try-fallbacks': !flip
				? 'none'
				: !vertical
					? 'flip-inline'
					: !/auto|scroll/.test(computed.overflowY)
						? 'flip-block'
						: `flip-block, ${SHRINK}, ${SHRINK} flip-block, ${
								physicalSide === 'bottom'
									? `${WIDE}, ${WIDE} flip-block`
									: `${WIDE} flip-block, ${WIDE}`
							}`,
			inset: 'auto',
			margin: '0',
			[MARGIN[physicalSide]]: `${offset}px`,
			// Read by the shrinking option, which replaces the element's own max height: the gap,
			// and that max height as it is now, so the option never makes the element taller. It
			// is read once: a max height in viewport units does not follow a window resized
			// while the element shows.
			'--sv-anchored-offset': `${offset}px`,
			'--sv-anchored-max': computed.maxHeight === 'none' ? '100dvh' : computed.maxHeight
		};
		for (const [property, value] of Object.entries(properties)) style.setProperty(property, value);

		return () => {
			for (const property of Object.keys(properties)) style.removeProperty(property);
			// Other floating elements may share this anchor: remove only this name.
			const rest = anchorStyle
				.getPropertyValue('anchor-name')
				.split(',')
				.map((entry) => entry.trim())
				.filter((entry) => entry && entry !== name);
			if (rest.length) anchorStyle.setProperty('anchor-name', rest.join(', '));
			else anchorStyle.removeProperty('anchor-name');
		};
	};
}
