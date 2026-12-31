import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ComboboxHarness from './fixtures/ComboboxHarness.svelte';
import ContextMenuHarness from './fixtures/ContextMenuHarness.svelte';
import MenuHarness from './fixtures/MenuHarness.svelte';
import SelectHarness from './fixtures/SelectHarness.svelte';

// Someone at the keyboard opens the same menu many times a day and already knows where it comes
// from, so it shows and goes at once; under the pointer it grows out of what was pressed.

const animate = vi.spyOn(Element.prototype, 'animate');
/** How many animations the element was given since the last look. */
const animated = (element: Element) => {
	const count = animate.mock.contexts.filter((target) => target === element).length;
	animate.mockClear();
	return count;
};

beforeEach(() => void animate.mockClear());
afterEach(() => void animate.mockClear());

describe('from the keyboard, a list shows and goes at once', () => {
	const trigger = () => page.getByRole('button', { name: 'Actions' });
	const menu = () => page.getByRole('menu');

	it.each(['{Enter}', ' ', '{ArrowDown}'])('Menu, opened with "%s"', async (key) => {
		await render(MenuHarness);
		(trigger().element() as HTMLElement).focus();
		await userEvent.keyboard(key);
		await expect.element(menu()).toBeVisible();
		const panel = menu().element();
		await userEvent.keyboard('{Escape}');
		await expect.element(menu()).not.toBeInTheDocument();
		expect(animated(panel)).toBe(0);
	});

	it('Menu, only for that opening: the next one, by a press or by the app, grows', async () => {
		const screen = await render(MenuHarness);
		const opened = async (open: () => Promise<unknown>) => {
			await open();
			await expect.element(menu()).toBeVisible();
			const panel = menu().element();
			await expect.poll(() => panel.getAnimations().length).toBe(0);
			return animated(panel) > 0;
		};
		(trigger().element() as HTMLElement).focus();
		expect(await opened(() => userEvent.keyboard('{Enter}'))).toBe(false);
		await userEvent.keyboard('{Escape}');
		await expect.element(menu()).not.toBeInTheDocument();
		expect(await opened(() => screen.rerender({ open: true }))).toBe(true);
		await userEvent.keyboard('{Escape}');
		await expect.element(menu()).not.toBeInTheDocument();
		expect(await opened(() => trigger().click())).toBe(true);
	});

	it('ContextMenu, opened with Shift and F10', async () => {
		await render(ContextMenuHarness);
		(page.getByRole('button', { name: 'Order A-2' }).element() as HTMLElement).focus();
		await userEvent.keyboard('{Shift>}{F10}{/Shift}');
		await expect.element(menu()).toBeVisible();
		const panel = menu().element();
		await userEvent.keyboard('{Escape}');
		await expect.element(menu()).not.toBeInTheDocument();
		expect(animated(panel)).toBe(0);
	});

	it.each(['{ArrowDown}', '{Enter}', 's'])('Select, opened with "%s"', async (key) => {
		await render(SelectHarness, {});
		const field = page.getByRole('combobox', { name: 'Market' });
		(field.element() as HTMLElement).focus();
		await userEvent.keyboard(key);
		const list = page.getByRole('listbox');
		await expect.element(list).toBeVisible();
		const panel = list.element();
		await userEvent.keyboard('{Escape}');
		await expect.element(list).not.toBeInTheDocument();
		expect(animated(panel)).toBe(0);
		// A press after it grows again.
		await field.click();
		await expect.element(list).toBeVisible();
		expect(animated(list.element())).toBeGreaterThan(0);
	});

	it.each(['{ArrowDown}', 'h'])('Combobox, opened with "%s"', async (key) => {
		await render(ComboboxHarness, {});
		const field = page.getByRole('combobox', { name: 'City' });
		(field.element() as HTMLElement).focus();
		await userEvent.keyboard(key);
		const list = page.getByRole('listbox');
		await expect.element(list).toBeVisible();
		const panel = list.element();
		await userEvent.keyboard('{Escape}');
		await expect.element(list).not.toBeInTheDocument();
		expect(animated(panel)).toBe(0);
		await field.click();
		await expect.element(list).toBeVisible();
		expect(animated(list.element())).toBeGreaterThan(0);
	});

	it('but not a Combobox opened by a press and then typed in', async () => {
		await render(ComboboxHarness, {});
		await page.getByRole('combobox', { name: 'City' }).click();
		const list = page.getByRole('listbox');
		await expect.element(list).toBeVisible();
		const panel = list.element();
		await expect.poll(() => panel.getAnimations().length).toBe(0);
		await userEvent.keyboard('h');
		animated(panel);
		await userEvent.keyboard('{Escape}');
		await expect.element(list).not.toBeInTheDocument();
		expect(animated(panel)).toBeGreaterThan(0);
	});
});
