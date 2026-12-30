import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectAccessible(page: Page) {
	// Judge colours once entrances have finished: halfway through a fade, text is fainter.
	await page.waitForFunction(() =>
		document
			.getAnimations()
			.every(
				(animation) =>
					animation.playState !== 'running' || animation.effect?.getTiming().iterations === Infinity
			)
	);
	const { violations } = await new AxeBuilder({ page }).analyze();
	expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

test('the overview shows the figures, the pages and the sources', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Overview', level: 1 })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Visits today' })).toBeVisible();
	const pages = page.getByRole('table', { name: 'Pages' });
	await expect(pages.getByRole('rowheader')).toHaveCount(7);

	await page.getByRole('tab', { name: 'Links' }).click();
	await expect(page.getByRole('table', { name: 'Visits from links' })).toContainText('Newsletter');
	await expectAccessible(page);
});

test('the command palette opens the detail of a page', async ({ page }) => {
	await page.goto('/messages');
	// The shortcut is heard once the page has hydrated: press until the palette opens.
	const search = page.getByRole('combobox', { name: 'Search' });
	await expect(async () => {
		await page.keyboard.press('ControlOrMeta+k');
		await expect(search).toBeVisible({ timeout: 500 });
	}).toPass();
	await search.fill('pricing');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/\?page=pricing$/);
	await expect(page.getByRole('button', { name: 'Pricing' })).toHaveAttribute(
		'aria-expanded',
		'true'
	);
	await expect(page.getByText('Visitors who sign up').last()).toBeVisible();
});

test('a page is unpublished after a confirmation, and Undo brings it back', async ({ page }) => {
	await page.goto('/?page=careers');
	const pages = page.getByRole('table', { name: 'Pages' });
	await page.getByRole('button', { name: 'Unpublish' }).click();
	const dialog = page.getByRole('dialog', { name: 'Unpublish Careers?' });
	await expect(dialog).toBeVisible();
	await expectAccessible(page);
	await dialog.getByRole('button', { name: 'Unpublish' }).click();

	await expect(pages.getByRole('rowheader')).toHaveCount(6);
	await expect(dialog).toBeHidden();
	const toast = page.getByRole('listitem').filter({ hasText: 'Careers is unpublished' });
	await expect(toast).toBeVisible();
	await toast.getByRole('button', { name: 'Undo' }).click();
	await expect(pages.getByRole('rowheader')).toHaveCount(7);
});

test('messages filter by topic and status, and pages', async ({ page }) => {
	await page.goto('/messages');
	const messages = page.getByRole('table', { name: 'Messages' });
	await expect(messages.getByRole('rowheader')).toHaveCount(10);
	await expect(page.getByRole('navigation', { name: /pagination/i })).toBeVisible();

	await page.getByRole('button', { name: 'Question' }).click();
	await page.getByRole('button', { name: 'Answered' }).click();
	await expect(messages.getByRole('row').filter({ hasText: 'Question' })).toHaveCount(0);
	await expect(messages.getByRole('row').filter({ hasText: 'Answered' })).toHaveCount(0);
	await expectAccessible(page);
});

test('in dark mode the pages stay readable', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/messages');
	await expectAccessible(page);
	await page.goto('/');
	await expectAccessible(page);
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('the drawer opens from the menu button and leads to the messages', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
		await page.getByRole('button', { name: 'Navigation' }).click();
		await page.getByRole('link', { name: 'Messages' }).click();
		await expect(page).toHaveURL(/\/messages$/);
		await expect(page.getByRole('heading', { name: 'Messages', level: 1 })).toBeVisible();
		await expectAccessible(page);
	});
});
