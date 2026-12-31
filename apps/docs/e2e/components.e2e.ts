import { expect, test, type Locator, type Page } from '@playwright/test';

/** Opens a page and waits until it has hydrated: the root theme is applied after mount. */
async function open(page: Page, path: string) {
	await page.goto(path);
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /.+/);
}

// The component demos, driven like a user would: integration tests of each component in the
// prerendered docs, in every engine.

test('a loading button ignores a second press', async ({ page }) => {
	await open(page, '/components/button');
	const pay = page.getByRole('button', { name: /^Send invitation/ });
	await pay.click();
	await pay.click({ force: true });
	await expect(pay).toHaveAttribute('aria-disabled', 'true');
	await expect(pay).toHaveAccessibleName('Send invitation Loading');
	await expect(page.getByText('Sent 1 time.')).toBeVisible();
	await expect(pay).not.toHaveAttribute('aria-disabled');
	await expect(page.getByText(/Sent 2 times/)).toHaveCount(0);
});

test('a button is pressed with the keyboard and keeps focus while it loads', async ({ page }) => {
	await open(page, '/components/button');
	const pay = page.getByRole('button', { name: /^Send invitation/ });
	await pay.focus();
	await page.keyboard.press('Enter');
	await expect(pay).toHaveAttribute('aria-disabled', 'true');
	await expect(pay).toBeFocused();
	// The disabled button is not in the tab order. (WebKit, like Safari, also skips links.)
	const disabled = page.getByRole('button', { name: 'Disabled' });
	await expect(disabled).toBeDisabled();
	await page.keyboard.press('Tab');
	await expect(pay).not.toBeFocused();
	await expect(disabled).not.toBeFocused();
	await expect(page.getByText('Sent 1 time.')).toBeVisible();
});

test('the API table is generated from the types', async ({ page }) => {
	await open(page, '/components/button');
	const table = page.getByRole('region', { name: 'Button props' });
	const variant = table.getByRole('row').filter({ hasText: /^variant/ });
	await expect(variant).toContainText(
		"'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'"
	);
	await expect(table.getByRole('row').filter({ hasText: /^loading/ })).toContainText('false');
	await expect(table.getByRole('row').filter({ hasText: /^ref/ })).toContainText(
		'HTMLButtonElement | HTMLAnchorElement | null'
	);
});

test('icons are hidden from assistive technology unless labelled', async ({ page }) => {
	await open(page, '/components/icon');
	await expect(page.getByRole('img', { name: 'By email' })).toBeVisible();
	const decorative = page.locator('.sv-icon[aria-hidden="true"]');
	expect(await decorative.count()).toBeGreaterThan(10);
});

test('a badge describes the button it is pinned to and hides at zero', async ({ page }) => {
	await open(page, '/components/badge');
	const messages = page.getByRole('button', { name: 'Messages' });
	await expect(messages).toHaveAccessibleDescription('3 unread messages');
	const read = page.getByRole('button', { name: 'Read one' });
	for (let i = 0; i < 3; i++) await read.click();
	await expect(page.locator('#inbox .sv-badge__badge')).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Alerts' })).toHaveAccessibleDescription(
		'120 alerts'
	);
});

test('an avatar falls back to its initials when the picture fails', async ({ page }) => {
	await open(page, '/components/avatar');
	await expect(page.getByRole('img', { name: 'Alex Morgan' }).locator('img')).toBeVisible();
	const failed = page.getByRole('img', { name: 'Jamie Kerr' });
	await expect(failed.locator('img')).toHaveCount(0);
	await expect(failed).toHaveText('JK');
});

test('filter chips toggle and removable chips go away', async ({ page }) => {
	await open(page, '/components/chip');
	const documents = page.getByRole('button', { name: 'Document', exact: true });
	await expect(documents).toHaveAttribute('aria-pressed', 'false');
	await documents.click();
	await expect(documents).toHaveAttribute('aria-pressed', 'true');
	await expect(page.getByText('2 of 4 file types shown.')).toBeVisible();
	await page.getByRole('button', { name: 'Remove urgent' }).click();
	await expect(page.getByRole('button', { name: 'Remove urgent' })).toHaveCount(0);
	await expect(page.getByRole('group', { name: 'Labels' })).not.toContainText('urgent');
});

test('a progress bar reports how far the upload has got', async ({ page }) => {
	await open(page, '/components/progress');
	const bar = page.getByRole('progressbar', { name: 'Uploading photo' });
	await expect(bar).toHaveAttribute('aria-valuenow', '0');
	await page.getByRole('button', { name: 'Upload photo' }).click();
	await expect(bar).toHaveAttribute('aria-valuenow', '100');
	await expect(page.getByRole('progressbar', { name: 'Syncing files' })).not.toHaveAttribute(
		'aria-valuenow'
	);
});

test('a skeleton holds the place of content while its region is busy', async ({ page }) => {
	await open(page, '/components/skeleton');
	const card = page.getByRole('region', { name: 'Latest message' });
	await expect(card).toHaveAttribute('aria-busy', 'true');
	await expect(card.locator('.sv-skeleton')).toHaveCount(3);
	await page.getByRole('button', { name: 'Finish loading' }).click();
	await expect(card).toHaveAttribute('aria-busy', 'false');
	await expect(card).toContainText('Alex Morgan');
});

test('an error alert is announced at once and a closed alert can come back', async ({ page }) => {
	await open(page, '/components/alert');
	await expect(page.getByRole('alert').filter({ hasText: 'Upload failed' })).toBeVisible();
	await expect(page.getByRole('status').filter({ hasText: 'Invitation sent' })).toBeVisible();
	await page.getByRole('button', { name: 'Dismiss tip' }).click();
	await expect(page.getByText('Tip: press')).toHaveCount(0);
	await page.getByRole('button', { name: 'Show the tip again' }).click();
	await expect(page.getByText('Tip: press')).toBeVisible();
});

test('a card titled with a level is in the page outline', async ({ page }) => {
	await open(page, '/components/card');
	await expect(page.getByRole('heading', { level: 3, name: 'Website redesign' })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Project options' })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Open board' })).toBeVisible();
});

test('a navigation list marks the row the user picked', async ({ page }) => {
	await open(page, '/components/list');
	const nav = page.getByRole('navigation', { name: 'Workspace' });
	await nav.getByRole('button', { name: 'Projects' }).click();
	await expect(page.getByText('Showing Projects.')).toBeVisible();
	await expect(nav.getByRole('button', { name: 'Archive' })).toBeDisabled();
	expect(await nav.getByRole('listitem').count()).toBe(4);
});

test('a button group is a named set of buttons', async ({ page }) => {
	await open(page, '/components/button-group');
	const sort = page.getByRole('group', { name: 'Sort' });
	await sort.getByRole('button', { name: 'Sort descending' }).click();
	await expect(page.getByText('Sorted descending.')).toBeVisible();
	await expect(page.getByRole('group', { name: 'Export' }).getByRole('button')).toHaveCount(3);
});

test('a segmented control picks with the arrow keys and skips disabled options', async ({
	page
}) => {
	await open(page, '/components/segmented-control');
	const range = page.getByRole('radiogroup', { name: 'Chart range' });
	await range.getByRole('radio', { name: '1M' }).focus();
	await page.keyboard.press('ArrowRight');
	await expect(range.getByRole('radio', { name: '1Y' })).toBeFocused();
	await expect(range.getByRole('radio', { name: '1Y' })).toHaveAttribute('aria-checked', 'true');
	await expect(page.getByText('Showing 1Y as a list.')).toBeVisible();
	const view = page.getByRole('radiogroup', { name: 'View' });
	await view.getByRole('radio', { name: 'Grid' }).click();
	await page.keyboard.press('ArrowRight');
	await expect(view.getByRole('radio', { name: 'List' })).toHaveAttribute('aria-checked', 'true');
});

test('tabs show the panel of the tab the arrow keys reach', async ({ page }) => {
	await open(page, '/components/tabs');
	const tabs = page.getByRole('tablist', { name: 'Project' });
	await tabs.getByRole('tab', { name: 'Overview' }).focus();
	await page.keyboard.press('ArrowRight');
	await expect(tabs.getByRole('tab', { name: 'Activity' })).toHaveAttribute(
		'aria-selected',
		'true'
	);
	await expect(page.getByRole('tabpanel', { name: 'Activity' })).toContainText('14 comments');
	await page.keyboard.press('End');
	await expect(tabs.getByRole('tab', { name: 'Files' })).toBeFocused();
	await page.keyboard.press('Tab');
	await expect(page.getByRole('tabpanel', { name: 'Files' })).toBeFocused();
});

test('an accordion shows one answer at a time, and its disabled question stays shut', async ({
	page
}) => {
	await open(page, '/components/accordion');
	const demo = page.locator('.docs-demo').first();
	await expect(demo.getByText('Delivery is free')).toBeVisible();
	await demo.getByText('How long does delivery take?').click();
	await expect(demo.getByText('Most parcels arrive the next working day')).toBeVisible();
	await expect(demo.getByText('Delivery is free')).toBeHidden();
	await expect(demo.getByText('Open: "timing"')).toBeVisible();
	await demo.getByText('Can I pick a time slot?').click();
	await expect(demo.getByText('Time slots are not available yet.')).toBeHidden();
	// Enter on a header closes its open section.
	await demo.locator('summary', { hasText: 'How long does delivery take?' }).focus();
	await page.keyboard.press('Enter');
	await expect(demo.getByText('Open: null')).toBeVisible();
});

test('breadcrumbs name their landmark and mark the current page', async ({ page }) => {
	await open(page, '/components/breadcrumbs');
	const trail = page.locator('.docs-demo').getByRole('navigation', { name: 'Breadcrumb' });
	await expect(trail.getByRole('listitem')).toHaveCount(3);
	await expect(trail.getByRole('link', { name: 'Components' })).toHaveAttribute(
		'href',
		/components\/accordion$/
	);
	await expect(trail.getByText('Breadcrumbs', { exact: true })).toHaveAttribute(
		'aria-current',
		'page'
	);
});

test('a pagination moves through the pages and disables its steps at the ends', async ({
	page
}) => {
	await open(page, '/components/pagination');
	const pages = page.locator('.docs-demo').getByRole('navigation', { name: 'Pagination' });
	await expect(pages.getByRole('button', { name: 'Previous page' })).toBeDisabled();
	await pages.getByRole('button', { name: 'Next page' }).click();
	await expect(pages.getByRole('button', { name: 'Page 2', exact: true })).toHaveAttribute(
		'aria-current',
		'page'
	);
	await expect(page.getByText('Showing messages 11–20 of 87')).toBeVisible();
	await pages.getByRole('button', { name: 'Page 9', exact: true }).click();
	await expect(pages.getByRole('button', { name: 'Next page' })).toBeDisabled();
	await expect(page.getByText('Showing messages 81–87 of 87')).toBeVisible();
});

test('a tree opens with the arrow keys and selects with Enter, not on focus', async ({ page }) => {
	await open(page, '/components/tree');
	const tree = page.locator('.docs-demo').getByRole('tree', { name: 'Documents' });
	const node = (name: string) => tree.getByRole('treeitem', { name, exact: true });
	await node('Brand guide').focus();
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('ArrowDown');
	await expect(node('Screens')).toBeFocused();
	await page.keyboard.press('ArrowRight');
	await page.keyboard.press('ArrowRight');
	await expect(node('Phone')).toBeFocused();
	await expect(page.getByText('Selected: "brand"')).toBeVisible();
	await page.keyboard.press('Enter');
	await expect(page.getByText('Selected: "phone"')).toBeVisible();
	await expect(node('Phone')).toHaveAttribute('aria-selected', 'true');
	await node('Research').locator('.sv-tree__toggle').first().click();
	await expect(node('Survey')).toBeVisible();
	await expect(page.getByText('Selected: "phone"')).toBeVisible();
});

test('a stepper goes forward with the app and back by its done steps', async ({ page }) => {
	await open(page, '/components/stepper');
	const demo = page.locator('.docs-demo').first();
	const stepper = demo.getByRole('list', { name: 'Booking' });
	await expect(stepper.locator('[aria-current="step"]')).toContainText('Review');
	await demo.getByRole('button', { name: 'Next' }).click();
	await expect(stepper.locator('[aria-current="step"]')).toContainText('Confirm');
	await expect(demo.getByText('Step: "confirm"')).toBeVisible();
	await stepper.getByRole('button', { name: /Details/ }).click();
	await expect(demo.getByText('Step: "details"')).toBeVisible();
	await expect(stepper.getByRole('button')).toHaveCount(0);
});

test('a secure mask shows the last characters, and the whole IBAN on request', async ({ page }) => {
	await page.goto('/finance/secure-mask');
	const iban = page.getByRole('group', { name: 'IBAN' });
	await expect(iban).toContainText('3000');
	await expect(iban).not.toContainText('0532');
	await iban.getByRole('button', { name: 'Show' }).click();
	await expect(iban).toContainText('DE89370400440532013000');
	await expect(iban.getByRole('button', { name: 'Show' })).toHaveAttribute('aria-pressed', 'true');
});

test("a timeline lists an order's events with their times, the delivery still pending", async ({
	page
}) => {
	await page.goto('/components/timeline');
	const history = page.getByRole('list', { name: 'Order history' }).first();
	await expect(history.getByRole('listitem')).toHaveCount(4);
	await expect(history.locator('time').first()).toHaveAttribute(
		'datetime',
		'2026-11-07T09:30:00.000Z'
	);
	await expect(history.getByRole('listitem').last()).toContainText('Pending');
});

test('a receipt pairs each label with its figure and rules off the total', async ({ page }) => {
	await page.goto('/finance/receipt');
	const receipt = page.getByRole('region', { name: 'Transfer sent' });
	await expect(receipt.getByRole('heading', { level: 3 })).toHaveText('Transfer sent');
	await expect(receipt.getByRole('term')).toHaveText(['To', 'Amount', 'Fee', 'Arrives', 'Total']);
	await expect(receipt.getByRole('definition').last()).toHaveText('$1,002.50');
});

test('a PIN pad takes a PIN on its keys and refuses a wrong one', async ({ page }) => {
	await page.goto('/finance/pin-pad');
	const pad = page.getByRole('group', { name: 'Enter your trading PIN' });
	for (const digit of ['1', '1', '1', '1']) {
		await pad.getByRole('button', { name: digit, exact: true }).click();
	}
	await expect(pad).toHaveAccessibleDescription(/Wrong PIN/);
	for (const digit of ['2', '5', '8', '0']) {
		await pad.getByRole('button', { name: digit, exact: true }).click();
	}
	await expect(page.getByText('Order confirmed.')).toBeVisible();
});

test('an odometer rolls its digits to the new value, which it reads as text', async ({ page }) => {
	await page.goto('/finance/odometer');
	const figure = page.locator('.sv-odometer').first();
	const before = await figure.locator('.sv-visually-hidden').textContent();
	await page.getByRole('button', { name: 'Move the market' }).click();
	await expect(figure.locator('.sv-visually-hidden')).not.toHaveText(before ?? '');
	await expect(figure.locator('.sv-visually-hidden')).toHaveText(/^\$[\d,]+\.\d\d$/);
});

test('a guilloche is decoration behind a card, one curve drawn for every line', async ({
	page
}) => {
	await page.goto('/finance/guilloche');
	const art = page.locator('svg.sv-guilloche').first();
	await expect(art).toHaveAttribute('aria-hidden', 'true');
	await expect(art.locator('path')).toHaveCount(1);
	await expect(art.locator('use')).toHaveCount(8);
});

test('tabs and segments give under a press and come back', async ({ page }) => {
	for (const [path, target] of [
		['/components/tabs', page.getByRole('tab', { selected: false }).first()],
		['/components/segmented-control', page.getByRole('radio', { checked: false }).first()]
	] as const) {
		await open(page, path);
		await target.scrollIntoViewIfNeeded();
		// The press chooses it, so it is found by its place from here on.
		const pressed = await target.elementHandle();
		const box = (await target.boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		const transform = () => pressed!.evaluate((element) => getComputedStyle(element).transform);
		await expect.poll(transform).toMatch(/^matrix\(0\.97, 0, 0, 0\.97/);
		await page.mouse.up();
		await expect.poll(transform).toBe('none');
	}
});

test('a pressed row of a menu is darker than one pointed at', async ({ page }) => {
	await open(page, '/overlays/menu');
	await page.locator('main button[aria-haspopup="menu"]').first().click();
	const row = page.getByRole('menuitem').first();
	await row.hover();
	const ground = () => row.evaluate((element) => getComputedStyle(element).backgroundColor);
	const pointed = await ground();
	await page.mouse.down();
	await expect.poll(ground).not.toBe(pointed);
	await page.mouse.move(0, 0);
	await page.mouse.up();
});

test('a pressed option of a list is darker than one pointed at', async ({ page }) => {
	await open(page, '/forms/select');
	await page.locator('main').getByRole('combobox').first().click();
	const option = page.getByRole('option').first();
	await option.hover();
	await expect(option).toHaveAttribute('aria-selected', 'true');
	const ground = () => option.evaluate((element) => getComputedStyle(element).backgroundColor);
	const pointed = await ground();
	await page.mouse.down();
	await expect.poll(ground).not.toBe(pointed);
	await page.mouse.up();
});

test('rows of a menu and a list are as tall as a control on a touch screen', async ({
	browser,
	browserName
}) => {
	test.skip(browserName !== 'chromium', 'only Chromium emulates a touch screen');
	// A tablet: wide enough for the list to open as it does on a desktop.
	const context = await browser.newContext({
		hasTouch: true,
		isMobile: true,
		viewport: { width: 820, height: 1180 }
	});
	const page = await context.newPage();
	await open(page, '/overlays/menu');
	await page.locator('main button[aria-haspopup="menu"]').first().tap();
	const row = page.getByRole('menuitem').first();
	await expect(row).toBeVisible();
	const height = (target: Locator) =>
		target.evaluate((element) => (element as HTMLElement).offsetHeight);
	expect(await height(row)).toBeGreaterThanOrEqual(42);
	await open(page, '/forms/select');
	await page.locator('main').getByRole('combobox').first().tap();
	const option = page.getByRole('option').first();
	await expect(option).toBeVisible();
	expect(await height(option)).toBeGreaterThanOrEqual(42);
	await context.close();
});
