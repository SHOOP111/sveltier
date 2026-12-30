import { describe, expect, it } from 'vitest';
import { physical, positionArea } from './anchored.js';
import { place } from './fallback.js';

const viewport = { width: 1000, height: 800 };
const rect = (left: number, top: number, width: number, height: number) => ({
	left,
	top,
	width,
	height,
	right: left + width,
	bottom: top + height
});
const anchor = rect(200, 100, 120, 40);
const floating = { width: 160, height: 80 };

describe('place', () => {
	it('puts the element below the anchor, from its start edge', () => {
		expect(place(anchor, floating, viewport, 'bottom', 'start', 5)).toEqual({
			x: 200,
			y: 145,
			side: 'bottom'
		});
	});

	it('aligns to the end or the centre', () => {
		expect(place(anchor, floating, viewport, 'bottom', 'end', 5).x).toBe(160);
		expect(place(anchor, floating, viewport, 'bottom', 'center', 5).x).toBe(180);
	});

	it('places on the other sides', () => {
		expect(place(anchor, floating, viewport, 'top', 'start', 5)).toMatchObject({ y: 15 });
		expect(place(anchor, floating, viewport, 'right', 'start', 5)).toMatchObject({
			x: 325,
			y: 100
		});
	});

	it('flips to the opposite side when that has more room', () => {
		const low = rect(200, 720, 120, 40);
		expect(place(low, floating, viewport, 'bottom', 'start', 5)).toMatchObject({
			y: 635,
			side: 'top'
		});
		expect(place(low, floating, viewport, 'bottom', 'start', 5, false).side).toBe('bottom');
	});

	it('stays inside the viewport', () => {
		const edge = rect(950, 100, 40, 40);
		expect(place(edge, floating, viewport, 'bottom', 'start', 5).x).toBe(832);
	});

	describe('an element that fits on neither side', () => {
		const short = { width: 740, height: 360 };
		const list = { width: 160, height: 336 };

		it('shrinks to the room on its side, 8px from the edge', () => {
			expect(place(rect(200, 160, 120, 40), list, short, 'bottom', 'start', 5)).toEqual({
				x: 200,
				y: 205,
				side: 'bottom',
				height: 147
			});
		});

		it('takes the side with more room, and ends 5px from the anchor', () => {
			expect(place(rect(200, 220, 120, 40), list, short, 'bottom', 'start', 5)).toEqual({
				x: 200,
				y: 8,
				side: 'top',
				height: 207
			});
		});

		it('stays on its side until the other has 21px more', () => {
			expect(place(rect(200, 170, 120, 40), list, short, 'bottom', 'start', 5)).toMatchObject({
				side: 'bottom',
				height: 137
			});
			expect(place(rect(200, 182, 120, 40), list, short, 'bottom', 'start', 5)).toMatchObject({
				side: 'top',
				height: 169
			});
			expect(place(rect(200, 150, 120, 40), list, short, 'top', 'start', 5)).toMatchObject({
				side: 'top',
				height: 137
			});
		});

		it('keeps the size of an element that does not scroll, on the roomier side', () => {
			const placed = place(rect(200, 220, 120, 40), list, short, 'bottom', 'start', 5, true, false);
			expect(placed).toEqual({ x: 200, y: -121, side: 'top' });
		});

		it('has no height to give when it fits', () => {
			const tall = { width: 740, height: 900 };
			expect(
				place(rect(200, 20, 120, 40), list, tall, 'bottom', 'start', 5).height
			).toBeUndefined();
			expect(place(rect(200, 800, 120, 40), list, tall, 'bottom', 'start', 5)).toEqual({
				x: 200,
				y: 459,
				side: 'top'
			});
		});

		it('keeps its size without flip, and beside the anchor', () => {
			const placed = place(rect(200, 160, 120, 40), list, short, 'bottom', 'start', 5, false);
			expect(placed).toEqual({ x: 200, y: 205, side: 'bottom' });
		});

		it('never has less than no height', () => {
			const sliver = { width: 740, height: 60 };
			expect(place(rect(200, 10, 120, 40), list, sliver, 'bottom', 'start', 5).height).toBe(0);
		});
	});
});

describe('physical', () => {
	it('maps start and end to the writing direction', () => {
		expect(physical('bottom', 'start', false)).toEqual(['bottom', 'start']);
		expect(physical('bottom', 'start', true)).toEqual(['bottom', 'end']);
		expect(physical('end', 'start', false)).toEqual(['right', 'start']);
		expect(physical('end', 'start', true)).toEqual(['left', 'start']);
		expect(physical('start', 'center', true)).toEqual(['right', 'center']);
	});
});

describe('positionArea', () => {
	it('spans from the aligned edge, or centres', () => {
		expect(positionArea('bottom', 'start')).toBe('bottom span-right');
		expect(positionArea('bottom', 'end')).toBe('bottom span-left');
		expect(positionArea('top', 'center')).toBe('top');
		expect(positionArea('right', 'start')).toBe('right span-bottom');
	});
});
