import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Opens a page and waits until it has hydrated: the root theme is applied after mount. */
async function open(page: Page, path: string) {
	await page.goto(path);
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /.+/);
}

/** The WCAG 2.2 A/AA violations on the page as it is. */
async function violations(page: Page) {
	const results = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
		.analyze();
	return results.violations.map((v) => `${v.id}: ${v.help}`);
}

// The overlay demos, driven like a user would, in every engine.

test('a dialog opens from its trigger, focuses its field, and gives focus back on Escape', async ({
	page
}) => {
	await open(page, '/overlays/dialog');
	const trigger = page.getByRole('button', { name: 'Rename' });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Rename the project' });
	await expect(dialog).toBeVisible();
	await expect(dialog.getByRole('textbox', { name: 'Project name' })).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});

// The page sweep sees every overlay closed; these check them open, in both colour schemes.
for (const colorScheme of ['light', 'dark'] as const) {
	test(`an open dialog has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/dialog');
		await page.getByRole('button', { name: 'Delete project' }).click();
		await expect(page.getByRole('dialog', { name: 'Delete this project?' })).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`an open popover has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/popover');
		await page.getByRole('button', { name: 'Price' }).click();
		await expect(page.getByRole('dialog', { name: 'Price range' })).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`an open menu has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/menu');
		await page.getByRole('button', { name: 'Project actions' }).click();
		await expect(page.getByRole('menu', { name: 'Project actions' })).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`an open context menu has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/context-menu');
		await page.getByRole('row', { name: /Moodboard\.png/ }).click({ button: 'right' });
		await expect(page.getByRole('menu', { name: 'File actions' })).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`an open command palette has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/command-palette');
		await page
			.getByRole('main')
			.getByRole('button', { name: /Search/ })
			.click();
		await expect(page.getByRole('dialog', { name: 'Go to' })).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`a shown tooltip has no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/tooltip');
		await page.getByRole('button', { name: 'Pause reminders' }).hover();
		await expect(page.getByRole('tooltip')).toBeVisible();
		expect(await violations(page)).toEqual([]);
	});

	test(`shown toasts have no axe violations (${colorScheme})`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await open(page, '/overlays/toast');
		for (const name of ['Archive message', 'Save draft', 'Upload photo']) {
			await page.getByRole('button', { name }).click();
		}
		await expect(
			page.getByRole('region', { name: 'Notifications (F8)' }).getByRole('listitem')
		).toHaveCount(3);
		expect(await violations(page)).toEqual([]);
	});
}

test('a toast confirms a message is archived, and its Undo brings it back', async ({ page }) => {
	await open(page, '/overlays/toast');
	await page.getByRole('button', { name: 'Archive message' }).click();
	const toasts = page.getByRole('region', { name: 'Notifications (F8)' });
	await expect(toasts.getByText('Message archived')).toBeVisible();
	await expect(page.getByText('Messages archived: 1')).toBeVisible();
	await toasts.getByRole('button', { name: 'Undo' }).click();
	await expect(toasts.getByText('Message back in the inbox')).toBeVisible();
	await expect(page.getByText('Messages archived: 0')).toBeVisible();
});

test('a toast from a dialog shows in it, and its Undo leaves the dialog open', async ({ page }) => {
	await open(page, '/overlays/toast');
	await page.getByRole('button', { name: 'Edit client' }).click();
	const dialog = page.getByRole('dialog', { name: 'Edit the client' });
	const name = dialog.getByRole('textbox', { name: 'Name' });
	await name.fill('Globex');
	await dialog.getByRole('button', { name: 'Save', exact: true }).click();
	const toasts = dialog.getByRole('region', { name: 'Notifications (F8)' });
	await toasts.getByRole('button', { name: 'Undo' }).click();
	await expect(dialog).toBeVisible();
	await expect(name).toHaveValue('Acme Ltd');
});

test('a sheet slides in from the end, keeps its choices, and closes on Escape', async ({
	page
}) => {
	await open(page, '/overlays/sheet');
	const trigger = page.getByRole('button', { name: 'Filters' });
	await trigger.click();
	const sheet = page.getByRole('dialog', { name: 'Filters' });
	await sheet.getByRole('checkbox', { name: 'Unread only' }).check();
	await page.keyboard.press('Escape');
	await expect(sheet).toBeHidden();
	await expect(trigger).toBeFocused();
	await expect(page.getByText('unread = true')).toBeVisible();
});

test('a confirmation dialog runs its action and closes', async ({ page }) => {
	await open(page, '/overlays/dialog');
	await page.getByRole('button', { name: 'Delete project' }).click();
	const dialog = page.getByRole('dialog', { name: 'Delete this project?' });
	await dialog.getByRole('button', { name: 'Delete' }).click();
	await expect(dialog).toBeHidden();
	await expect(page.getByText('deleted = true')).toBeVisible();
});

test('a tooltip shows when the pointer rests on its button, and Escape hides it', async ({
	page
}) => {
	await open(page, '/overlays/tooltip');
	const copy = page.locator('.docs-demo').getByRole('button', { name: 'Copy', exact: true });
	await expect(copy).toHaveAccessibleDescription('Copy the link');
	await copy.hover();
	const tooltip = page.getByRole('tooltip', { name: 'Copy the link' });
	await expect(tooltip).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(tooltip).toBeHidden();
});

test('a popover filters by price, and Escape gives focus back to its trigger', async ({ page }) => {
	await open(page, '/overlays/popover');
	const trigger = page.getByRole('button', { name: 'Price' });
	await trigger.click();
	const popover = page.getByRole('dialog', { name: 'Price range' });
	await expect(popover.getByRole('spinbutton', { name: 'From' })).toBeFocused();
	await page.keyboard.type('100');
	await popover.getByRole('button', { name: 'Apply' }).click();
	await expect(popover).toBeHidden();
	await expect(page.getByText('100 to ∞')).toBeVisible();
	await trigger.click();
	await page.keyboard.press('Escape');
	await expect(popover).toBeHidden();
	await expect(trigger).toBeFocused();
});

test('a menu opens from the keyboard and runs the chosen action', async ({ page }) => {
	await open(page, '/overlays/menu');
	const trigger = page.getByRole('button', { name: 'Project actions' });
	await trigger.focus();
	await page.keyboard.press('ArrowDown');
	const menu = page.getByRole('menu', { name: 'Project actions' });
	await expect(menu.getByRole('menuitem', { name: /^Rename/ })).toBeFocused();
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('Enter');
	await expect(menu).toBeHidden();
	await expect(trigger).toBeFocused();
	await expect(page.getByText('"duplicate"')).toBeVisible();
});

test('a context menu opens on the row right-clicked and acts on that row', async ({ page }) => {
	await open(page, '/overlays/context-menu');
	const row = page.getByRole('row', { name: /Moodboard\.png/ });
	await row.click({ button: 'right' });
	const menu = page.getByRole('menu', { name: 'File actions' });
	await expect(menu).toBeVisible();
	await expect(menu.getByRole('group', { name: 'Moodboard.png' })).toBeVisible();
	await expect(page.getByRole('menuitem', { name: 'Copy link Ctrl+C' })).toBeFocused();
	await page.keyboard.press('End');
	await page.keyboard.press('Enter');
	await expect(menu).not.toBeVisible();
	await expect(row).toHaveCount(0);
	await expect(page.getByText('"delete Moodboard.png"')).toBeVisible();
});

test('Ctrl+K opens the command palette, and a few letters and Enter run a command', async ({
	page
}) => {
	await open(page, '/overlays/command-palette');
	// Mod is ⌘ where the browser says it runs on Apple's platforms, as WebKit's does here.
	const apple = await page.evaluate(() => /Mac|iPhone|iPad/.test(navigator.userAgent));
	await page.keyboard.press(apple ? 'Meta+k' : 'Control+k');
	const palette = page.getByRole('dialog', { name: 'Go to' });
	await expect(palette).toBeVisible();
	const search = page.getByRole('combobox', { name: 'Go to' });
	await expect(search).toBeFocused();
	await page.keyboard.type('app beta');
	await expect(palette.getByRole('option')).toHaveCount(1);
	await page.keyboard.press('Enter');
	await expect(palette).not.toBeVisible();
	await expect(page.getByText('"/projects/mobile-app"')).toBeVisible();
});
