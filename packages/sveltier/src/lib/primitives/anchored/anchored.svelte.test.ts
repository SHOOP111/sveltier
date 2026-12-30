import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, server } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import AnchoredHarness from '../../../tests/fixtures/AnchoredHarness.svelte';

const box = (id: 'anchor' | 'floating') => page.getByTestId(id).element().getBoundingClientRect();

/** Waits until the floating element sits where `check` wants it. */
async function settles(check: (anchor: DOMRect, floating: DOMRect) => void) {
	await expect
		.poll(() => {
			try {
				check(box('anchor'), box('floating'));
				return true;
			} catch {
				return false;
			}
		})
		.toBe(true);
	check(box('anchor'), box('floating'));
}

const near = (actual: number, expected: number) => expect(actual).toBeCloseTo(expected, 0);

// Room on every side of the anchor, so only the flip test flips.
const original = { width: 0, height: 0 };
beforeAll(async () => {
	original.width = window.innerWidth;
	original.height = window.innerHeight;
	await page.viewport(1280, 800);
});
afterAll(async () => {
	await page.viewport(original.width, original.height);
});

// Both paths must place the element the same way.
describe.each([
	['natively', false],
	['with the fallback script', true]
])('anchored %s', (_, fallback) => {
	it('sits below the anchor, from its start edge, 5px away', async () => {
		await render(AnchoredHarness, { fallback });
		await settles((anchor, floating) => {
			near(floating.top, anchor.bottom + 5);
			near(floating.left, anchor.left);
		});
	});

	it('aligns to the end and to the centre', async () => {
		const screen = await render(AnchoredHarness, { fallback, placement: { align: 'end' } });
		await settles((anchor, floating) => near(floating.right, anchor.right));
		await screen.rerender({ fallback, placement: { align: 'center' } });
		await settles((anchor, floating) =>
			near(floating.left + floating.width / 2, anchor.left + anchor.width / 2)
		);
	});

	it('places above and at the end side', async () => {
		const screen = await render(AnchoredHarness, { fallback, placement: { side: 'top' } });
		await settles((anchor, floating) => near(floating.bottom, anchor.top - 5));
		await screen.rerender({ fallback, placement: { side: 'end' } });
		await settles((anchor, floating) => {
			near(floating.left, anchor.right + 5);
			near(floating.top, anchor.top);
		});
	});

	it('flips above when there is no room below', async () => {
		await render(AnchoredHarness, { fallback, low: true });
		await settles((anchor, floating) => near(floating.bottom, anchor.top - 5));
	});

	it('follows the writing direction', async () => {
		await render(AnchoredHarness, { fallback, dir: 'rtl' });
		await settles((anchor, floating) => near(floating.right, anchor.right));
	});

	// A list of twelve rows, 336px at most, in a window 360px high: it fits on neither side.
	describe('in a short window', () => {
		const list = { fallback, scrolled: true, rows: 12 };
		const layer = () => page.getByTestId('floating').element() as HTMLElement;
		/** Scrolls the page until the anchor's top is `top` px down the window. */
		const anchorAt = (top: number) => window.scrollTo(0, 1380 - top);
		const below = (anchor: DOMRect, floating: DOMRect) => near(floating.top, anchor.bottom + 5);
		const above = (anchor: DOMRect, floating: DOMRect) => near(floating.bottom, anchor.top - 5);

		beforeEach(async () => {
			await page.viewport(740, 360);
		});
		afterEach(async () => {
			window.scrollTo(0, 0);
			await page.viewport(1280, 800);
		});

		it('shrinks to the room on its side, 8px from the edge, and scrolls inside', async () => {
			await render(AnchoredHarness, list);
			anchorAt(160);
			await settles((anchor, floating) => {
				near(anchor.top, 160);
				below(anchor, floating);
				near(floating.bottom, 352);
			});
			expect(layer().scrollHeight).toBeGreaterThan(layer().clientHeight);
		});

		it('takes the side with more room', async () => {
			await render(AnchoredHarness, list);
			anchorAt(220);
			await settles((anchor, floating) => {
				above(anchor, floating);
				near(floating.top, 8);
				near(floating.left, anchor.left);
			});
			anchorAt(60);
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.bottom, 352);
			});
		});

		it('stays on its side until the other has 21px more room', async () => {
			await render(AnchoredHarness, list);
			anchorAt(170);
			await settles((anchor, floating) => {
				near(anchor.top, 170);
				below(anchor, floating);
				near(floating.bottom, 352);
			});
			anchorAt(190);
			await settles((anchor, floating) => {
				above(anchor, floating);
				near(floating.top, 8);
			});
		});

		it('shrinks above an anchor it was asked to sit above', async () => {
			await render(AnchoredHarness, { ...list, placement: { side: 'top', align: 'end' } });
			anchorAt(160);
			await settles((anchor, floating) => {
				above(anchor, floating);
				near(floating.top, 8);
				near(floating.right, anchor.right);
			});
			anchorAt(100);
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.bottom, 352);
				near(floating.right, anchor.right);
			});
		});

		const acrossTheWindow = (floating: DOMRect) => {
			expect(floating.left).toBeGreaterThanOrEqual(0);
			expect(floating.right).toBeLessThanOrEqual(document.documentElement.clientWidth);
		};

		// 140px from the anchor's left edge to the window's right one, for 160px of list.
		it('shrinks beside an anchor with no room for it at the side', async () => {
			await render(AnchoredHarness, { ...list, end: true });
			anchorAt(160);
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				below(anchor, floating);
				near(floating.bottom, 352);
			});
			anchorAt(240);
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				above(anchor, floating);
				near(floating.top, 8);
			});
		});

		// 432px of list on an anchor at 320..440 of 740: it fits from neither of its edges.
		it('shrinks when it is too wide to start or end at the anchor', async () => {
			const wide = { ...list, wide: true, left: '320px' };
			const screen = await render(AnchoredHarness, wide);
			anchorAt(160);
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				below(anchor, floating);
				near(floating.bottom, 352);
			});
			anchorAt(240);
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				above(anchor, floating);
				near(floating.top, 8);
			});
			await screen.rerender({ ...wide, placement: { side: 'top', offset: 13 } });
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				near(floating.bottom, anchor.top - 13);
				near(floating.top, 8);
			});
			anchorAt(80);
			await settles((anchor, floating) => {
				acrossTheWindow(floating);
				near(floating.top, anchor.bottom + 13);
				near(floating.bottom, 352);
			});
		});

		it('leaves an element that does not scroll its size', async () => {
			await render(AnchoredHarness, { ...list, spill: true });
			anchorAt(160);
			// Placed for where the anchor now is: the script path places on the next frame.
			await settles((anchor, floating) => {
				near(anchor.top, 160);
				near(floating.left, anchor.left);
			});
			await new Promise(requestAnimationFrame);
			await new Promise(requestAnimationFrame);
			near(box('floating').height, 336);
			expect(layer().style.maxHeight).toBe('');
		});

		// With CSS anchor positioning such an element fits no option, and is placed as before.
		it.runIf(fallback)('ends at the anchor when it cannot be as short as the room', async () => {
			await render(AnchoredHarness, { ...list, minHeight: '250px' });
			anchorAt(220);
			await settles((anchor, floating) => {
				above(anchor, floating);
				near(floating.height, 250);
			});
		});

		it('is its own height again, and no more, once there is room', async () => {
			await render(AnchoredHarness, list);
			anchorAt(160);
			await settles((anchor, floating) => near(floating.bottom, 352));
			await page.viewport(740, 900);
			anchorAt(20);
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.height, 336);
			});
			anchorAt(800);
			await settles((anchor, floating) => {
				above(anchor, floating);
				near(floating.height, 336);
			});
		});

		it('keeps to a max height set on the element itself', async () => {
			await render(AnchoredHarness, { ...list, maxHeight: '200px' });
			anchorAt(160);
			await settles((anchor, floating) => near(floating.bottom, 352));
			await page.viewport(740, 900);
			anchorAt(20);
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.height, 200);
			});
			expect(layer().style.maxHeight).toBe('200px');
		});

		it('follows its content while it is short of room', async () => {
			const screen = await render(AnchoredHarness, list);
			anchorAt(160);
			await settles((anchor, floating) => near(floating.bottom, 352));
			await screen.rerender({ ...list, rows: 2 });
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.height, 80);
			});
			await screen.rerender(list);
			await settles((anchor, floating) => {
				below(anchor, floating);
				near(floating.bottom, 352);
			});
		});

		// Eight rows fit the list's own height, so it scrolls only while it is short of room.
		// WebKit (27) lays the element out at its own height each time the page scrolls, before
		// it settles on the shrinking option again, and the list goes back to its top.
		it.skipIf(!fallback && server.browser === 'webkit')(
			'keeps how far the list is scrolled while the page scrolls',
			async () => {
				await render(AnchoredHarness, { ...list, rows: 8 });
				anchorAt(160);
				await settles((anchor, floating) => near(floating.bottom, 352));
				layer().scrollTop = 120;
				anchorAt(150);
				await settles((anchor, floating) => {
					near(anchor.top, 150);
					below(anchor, floating);
				});
				expect(layer().scrollTop).toBe(120);
			}
		);

		// Putting the list's scroll back scrolls it, which must not place it again, and again.
		it.runIf(fallback)('is not placed again when the list itself scrolls', async () => {
			await render(AnchoredHarness, list);
			anchorAt(160);
			await settles((anchor, floating) => near(floating.bottom, 352));
			const frames = vi.spyOn(window, 'requestAnimationFrame');
			try {
				layer().scrollTop = 120;
				await new Promise((resolve) => setTimeout(resolve, 100));
				expect(frames).not.toHaveBeenCalled();
			} finally {
				frames.mockRestore();
			}
		});
	});
});

describe('anchored path choice', () => {
	const floating = () => page.getByTestId('floating').element() as HTMLElement;

	it('stays native on a fully right-to-left page', async () => {
		document.documentElement.dir = 'rtl';
		try {
			await render(AnchoredHarness, { dir: 'rtl' });
			await settles((anchor, box) => near(box.right, anchor.right));
			expect(floating().style.getPropertyValue('position-area')).not.toBe('');
			expect(floating().style.getPropertyValue('translate')).toBe('');
		} finally {
			document.documentElement.removeAttribute('dir');
		}
	});

	it('uses the script where the direction differs from the page, which Firefox misplaces', async () => {
		await render(AnchoredHarness, { dir: 'rtl' });
		await settles((anchor, box) => near(box.right, anchor.right));
		expect(floating().style.getPropertyValue('position-area')).toBe('');
		expect(floating().style.getPropertyValue('translate')).not.toBe('');
	});
});

describe('anchored cleanup', () => {
	it('removes its anchor name when the floating element goes away', async () => {
		const screen = await render(AnchoredHarness);
		const anchor = page.getByTestId('anchor').element() as HTMLElement;
		await expect.poll(() => anchor.style.getPropertyValue('anchor-name')).toMatch(/--sv-anchor-/);
		screen.unmount();
		expect(anchor.style.getPropertyValue('anchor-name')).toBe('');
	});
});
