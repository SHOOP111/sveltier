// Placement for browsers without CSS anchor positioning. Loaded on demand by anchored(), so
// browsers with native support never download it. The floating element is positioned against
// the viewport (a popover in the top layer, or position: fixed) and moved with translate.
import type { Align, PhysicalSide as Physical } from './anchored.js';

interface Size {
	width: number;
	height: number;
}

interface Rect extends Size {
	top: number;
	left: number;
	bottom: number;
	right: number;
}

const OPPOSITE: Record<Physical, Physical> = {
	top: 'bottom',
	bottom: 'top',
	left: 'right',
	right: 'left'
};

// Distance kept from the viewport edges, in px.
const PADDING = 8;

// How much more room the opposite side needs before an element that fits on neither moves to
// it, in px: as in anchored.css.
const SLACK = 21;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

/**
 * Where the floating element goes: on `side` of the anchor, aligned along it, on the opposite
 * side when that has more room (with `flip`), and kept inside the viewport. `height` is the
 * most it may be tall, given when it fits neither above nor below and `scrolls`: the room on
 * the side it took, the opposite one only when that has 21px more.
 */
export function place(
	anchor: Rect,
	floating: Size,
	viewport: Size,
	side: Physical,
	align: Align,
	offset: number,
	flip = true,
	scrolls = true
): { x: number; y: number; side: Physical; height?: number } {
	const room: Record<Physical, number> = {
		top: anchor.top - PADDING,
		bottom: viewport.height - anchor.bottom - PADDING,
		left: anchor.left - PADDING,
		right: viewport.width - anchor.right - PADDING
	};
	const vertical = side === 'top' || side === 'bottom';
	const need = (vertical ? floating.height : floating.width) + offset;
	const shrinks = flip && vertical && scrolls;
	const other = OPPOSITE[side];
	if (
		flip &&
		room[side] < need &&
		(room[other] >= need || room[other] > room[side] + (shrinks ? SLACK : 0))
	)
		side = other;
	const height = shrinks && room[side] < need ? Math.max(0, room[side] - offset) : undefined;

	const [start, length, size, axis] = vertical
		? [anchor.left, anchor.width, floating.width, viewport.width]
		: [anchor.top, anchor.height, floating.height, viewport.height];
	const cross = clamp(
		align === 'start'
			? start
			: align === 'end'
				? start + length - size
				: start + (length - size) / 2,
		PADDING,
		axis - size - PADDING
	);
	const main =
		side === 'top'
			? anchor.top - offset - (height ?? floating.height)
			: side === 'bottom'
				? anchor.bottom + offset
				: side === 'left'
					? anchor.left - offset - floating.width
					: anchor.right + offset;
	return vertical ? { x: cross, y: main, side, height } : { x: main, y: cross, side };
}

export interface Placement {
	/** Physical side, as anchored() resolves it from the writing direction. */
	side: Physical;
	/** Physical alignment: start is left or top. */
	align: Align;
	offset: number;
	flip: boolean;
}

/** Keeps `floating` placed against `anchor` until the returned function is called. */
export function follow(
	anchor: Element,
	floating: HTMLElement,
	{ side, align, offset, flip }: Placement
): () => void {
	const style = floating.style;
	style.setProperty('inset', '0 auto auto 0');
	style.setProperty('margin', '0');
	// A max height set on the element itself, which the limit set here stands in for.
	const own = style.maxHeight;
	// An element whose content would spill out of it, or be cut off, is left its size.
	const scrolls = /auto|scroll/.test(getComputedStyle(floating).overflowY);
	let frame = 0;
	let shrunk = false;

	function update() {
		frame = 0;
		const root = document.documentElement;
		// The size to place is the element's own: a limit set here before is lifted to measure
		// it, which loses how far the element was scrolled, so that is put back.
		const scrolled = floating.scrollTop;
		if (shrunk) style.maxHeight = own;
		const result = place(
			anchor.getBoundingClientRect(),
			// Its size as laid out: a transform it enters with does not make it smaller.
			{ width: floating.offsetWidth, height: floating.offsetHeight },
			{ width: root.clientWidth, height: root.clientHeight },
			side,
			align,
			offset,
			flip,
			scrolls
		);
		shrunk = result.height !== undefined;
		let y = result.y;
		if (shrunk) {
			style.setProperty('max-height', `${result.height}px`);
			floating.scrollTop = scrolled;
			// One that cannot be that short, for its min height or its padding, ends at the
			// anchor all the same, and starts past the window's edge.
			if (result.side === 'top') y += result.height! - floating.offsetHeight;
		}
		style.setProperty('translate', `${result.x}px ${y}px`);
		floating.dataset.side = result.side;
	}

	const schedule = () => {
		frame ||= requestAnimationFrame(update);
	};
	// Scrolling inside the element moves nothing, and putting its scroll back above scrolls it.
	const scroll = (event: Event) => {
		if (!floating.contains(event.target as Node)) schedule();
	};
	const observer = new ResizeObserver(schedule);
	observer.observe(anchor);
	observer.observe(floating);
	addEventListener('scroll', scroll, { capture: true, passive: true });
	addEventListener('resize', schedule, { passive: true });
	update();

	return () => {
		cancelAnimationFrame(frame);
		observer.disconnect();
		removeEventListener('scroll', scroll, { capture: true });
		removeEventListener('resize', schedule);
		for (const property of ['inset', 'margin', 'translate']) style.removeProperty(property);
		style.maxHeight = own;
		delete floating.dataset.side;
	};
}
