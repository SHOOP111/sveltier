import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import NativeSelectHarness from '../../../tests/fixtures/NativeSelectHarness.svelte';
import RefusedChoices from '../../../tests/fixtures/RefusedChoices.svelte';

const select = () => page.getByRole('combobox', { name: 'Country' });
const element = () => select().element() as HTMLSelectElement;
const value = () => page.getByTestId('value');

describe('NativeSelect', () => {
	it('takes a press anywhere in its box, and opens from an icon before it', async () => {
		const screen = await render(NativeSelectHarness, {});
		const box = document.querySelector<HTMLElement>('.sv-field__box')!;
		const { left, right, top, height } = box.getBoundingClientRect();
		for (const x of [left + 3, right - 20, right - 3]) {
			expect(document.elementFromPoint(x, top + height / 2)).toBe(element());
		}
		const icon = createRawSnippet(() => ({ render: () => '<svg width="16" height="16"></svg>' }));
		await screen.rerender({ prepend: icon });
		const showPicker = vi.fn();
		element().showPicker = showPicker;
		await page.elementLocator(box).click({ position: { x: 20, y: height / 2 } });
		expect(showPicker).toHaveBeenCalledOnce();
		await expect.element(select()).toHaveFocus();
		// On the select itself the browser opens it.
		element().dispatchEvent(new MouseEvent('click', { bubbles: true }));
		expect(showPicker).toHaveBeenCalledOnce();
		await screen.rerender({ disabled: true });
		await page.elementLocator(box).click({ position: { x: 20, y: height / 2 } });
		expect(showPicker).toHaveBeenCalledOnce();
	});

	it('is a labelled select whose value binds both ways', async () => {
		const screen = await render(NativeSelectHarness, { value: 'vn' });
		expect(element().tagName).toBe('SELECT');
		expect(element().selectedOptions[0]?.textContent).toBe('Vietnam');
		await select().selectOptions('United Kingdom');
		await expect.element(value()).toHaveTextContent('gb');
		await screen.rerender({ value: 'vn' });
		expect(element().selectedOptions[0]?.textContent).toBe('Vietnam');
	});

	it('starts on its placeholder with no value, and keeps disabled options out of reach', async () => {
		await render(NativeSelectHarness, { placeholder: 'Choose a country' });
		expect(element().selectedOptions[0]?.textContent).toBe('Choose a country');
		await expect.element(value()).toHaveTextContent('null');
		const japan = [...element().options].find((option) => option.textContent === 'Japan');
		expect(japan?.disabled).toBe(true);
	});

	it('says that a required choice is required, and submits the chosen value', async () => {
		await render(NativeSelectHarness, { placeholder: 'Choose a country', required: true });
		await page.getByRole('button', { name: 'Send' }).click();
		await expect.element(page.getByTestId('submitted')).toHaveTextContent('');
		expect(element().validationMessage).toBe('Required');
		await select().selectOptions('Vietnam');
		await userEvent.keyboard('{Tab}');
		await page.getByRole('button', { name: 'Send' }).click();
		await expect.element(page.getByTestId('submitted')).toHaveTextContent('country=vn');
	});

	it('goes back to the choice it started with on a form reset', async () => {
		await render(NativeSelectHarness, { value: 'vn' });
		await select().selectOptions('United Kingdom');
		await expect.element(value()).toHaveTextContent('gb');
		await page.getByRole('button', { name: 'Reset' }).click();
		await expect.element(value()).toHaveTextContent('vn');
		expect(element().selectedOptions[0]?.textContent).toBe('Vietnam');
	});

	it('shows the placeholder like a text field placeholder, and the arrow over the end', async () => {
		await render(NativeSelectHarness, { placeholder: 'Choose a country' });
		const field = element().closest('.sv-field') as HTMLElement;
		expect(field.classList).toContain('sv-native-select--empty');
		const arrow = getComputedStyle(field.querySelector('.sv-field__box')!, '::before');
		expect(arrow.pointerEvents).toBe('none');
		await select().selectOptions('Vietnam');
		expect(field.classList).not.toContain('sv-native-select--empty');
	});
});

describe('NativeSelect refused', () => {
	it("shows its owner's value again when a binding's setter keeps it, and calls no onchange", async () => {
		const screen = await render(RefusedChoices);
		await select().selectOptions('Vietnam');
		await expect.element(select()).toHaveValue('gb');
		await expect.element(page.getByTestId('state')).toHaveTextContent('true false true 7 gb');
		await expect.element(page.getByTestId('changes')).toHaveTextContent('');
		await screen.rerender({ locked: false });
		await select().selectOptions('Vietnam');
		await expect.element(select()).toHaveValue('vn');
		await expect.element(page.getByTestId('state')).toHaveTextContent('true false true 7 vn');
		await expect.element(page.getByTestId('changes')).toHaveTextContent('country');
	});
});
