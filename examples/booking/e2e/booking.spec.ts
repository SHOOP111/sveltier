import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// A phone first: the app is built for one.
test.use({ viewport: { width: 390, height: 844 } });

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

test('home shows the next class, the ones after it and the ones taken', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Next class' })).toBeVisible();
	await expect(page.getByText('Morning flow').first()).toBeVisible();
	await expect(
		page.getByRole('list', { name: 'Classes coming up' }).getByRole('listitem')
	).toHaveCount(1);
	await expect(
		page.getByRole('list', { name: 'Classes you took' }).getByRole('listitem')
	).toHaveCount(3);
	await expectAccessible(page);
});

test('the next class is cancelled, and Undo brings it back', async ({ page }) => {
	await page.goto('/');
	const toast = page.getByRole('listitem').filter({ hasText: 'Morning flow is cancelled' });
	// The button works once the page has hydrated: press until it does.
	await expect(async () => {
		if (await toast.isHidden()) {
			await page.getByRole('button', { name: 'Cancel this one' }).click();
		}
		await expect(toast).toBeVisible({ timeout: 500 });
	}).toPass();
	const comingUp = page.getByRole('list', { name: 'Classes coming up' });
	await expect(comingUp).toBeHidden();
	await toast.getByRole('button', { name: 'Undo' }).click();
	await expect(comingUp).toBeVisible();
});

test('a class is booked in three steps and shows at home', async ({ page }) => {
	await page.goto('/book');
	const list = page.getByRole('list', { name: 'Classes', exact: true });
	await expect(async () => {
		await page.getByRole('button', { name: 'Stretch', exact: true }).click();
		await expect(list.getByRole('listitem')).toHaveCount(3, { timeout: 500 });
	}).toPass();
	await list.getByRole('button', { name: /Kettlebells/ }).click();

	// Two places are left at 17:30, so a third is refused.
	await page.getByRole('radio', { name: '17:30' }).check({ force: true });
	const places = page.getByRole('spinbutton', { name: 'Places' });
	await places.fill('3');
	await page.getByRole('button', { name: 'Review' }).click();
	await expect(places).toHaveAttribute('aria-invalid', 'true');
	await expectAccessible(page);
	await places.fill('2');
	await page.getByRole('button', { name: 'Review' }).click();

	await expect(page.getByRole('heading', { name: 'Check your booking' })).toBeVisible();
	await expectAccessible(page);
	await page.getByRole('button', { name: 'Book it' }).click();
	await expect(page.getByRole('heading', { name: 'You are booked' })).toBeVisible();
	await expectAccessible(page);

	await page.getByRole('link', { name: 'Done' }).click();
	const comingUp = page.getByRole('list', { name: 'Classes coming up' });
	await expect(comingUp.getByRole('listitem')).toHaveCount(2);
	await expect(
		page.getByText(/17:30 · Lucía Fernández/).or(comingUp.getByText('17:30'))
	).toBeVisible();
});

test('a full time cannot be chosen, and a time is required', async ({ page }) => {
	await page.goto('/book');
	await page.getByRole('button', { name: /Long stretch/ }).click();
	await expect(page.getByRole('radio', { name: '18:00' })).toBeDisabled();
	await page.getByRole('button', { name: 'Review' }).click();
	await expect(page.getByRole('heading', { name: 'Check your booking' })).toBeHidden();
	await expect(page.getByRole('radio', { name: '12:15' })).toBeVisible();
});

test('pausing the pass stops new bookings', async ({ page }) => {
	await page.goto('/pass');
	await expect(page.getByRole('group', { name: 'Member number' })).toContainText('0093');
	await page.getByRole('switch', { name: 'Pause pass' }).check();
	await expect(page.getByText('Paused', { exact: true })).toBeVisible();
	await expectAccessible(page);
	await page.getByRole('link', { name: 'Book' }).click();
	await expect(page.getByText('Your pass is paused').first()).toBeVisible();
	await expect(page.getByRole('list', { name: 'Classes', exact: true })).toBeHidden();
});

test('settings switch to dark mode, which stays readable', async ({ page }) => {
	await page.goto('/settings');
	await page.getByRole('radio', { name: 'Dark' }).check({ force: true });
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /dark/);
	await expectAccessible(page);
	for (const name of ['Home', 'Book', 'Pass']) {
		await page.getByRole('link', { name, exact: true }).click();
		await expectAccessible(page);
	}
});

test.describe('on a wide screen', () => {
	test.use({ viewport: { width: 1280, height: 800 } });

	test('the destinations move into the bar', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('banner').getByRole('link', { name: 'Pass' }).click();
		await expect(page.getByRole('heading', { name: 'Your pass', level: 1 })).toBeVisible();
		await expectAccessible(page);
	});
});
