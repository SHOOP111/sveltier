import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { FLAT } from '../src/lib/docs/nav.ts';
import { findEntries, searchEntries, type SearchIndex } from '../src/lib/docs/search.js';

// The search of the docs: what the index holds, what comes first, and the palette in the bar.

const dialog = (page: Page) => page.getByRole('dialog', { name: 'Search the docs' });
const box = (page: Page) => page.getByRole('combobox', { name: 'Search the docs' });

/** Opens the search with a key. Pressed again until the page has hydrated and listens. */
async function open(page: Page, path: string, key: string) {
	await page.goto(path);
	await expect(async () => {
		await page.keyboard.press(key);
		await expect(dialog(page)).toBeVisible({ timeout: 500 });
	}).toPass();
	await expect(box(page)).toBeFocused();
}

async function modifier(page: Page) {
	const apple = await page.evaluate(() => /Mac|iPhone|iPad/.test(navigator.userAgent));
	return apple ? 'Meta' : 'Control';
}

test('the index has every section and every row of the API tables, as the pages show them', async ({
	request
}) => {
	const index = (await (await request.get('/search.json')).json()) as SearchIndex;
	const entries = searchEntries(index);
	for (const { path } of FLAT) {
		const html = await (await request.get(`/${path}`)).text();
		const body = html.slice(html.indexOf('class="doc-body'), html.indexOf('docs-foot'));
		const anchors = [...body.matchAll(/<(?:h2|h3|tr)\b[^>]*?\bid="([^"]+)"/g)]
			.map((m) => m[1]!)
			// The title of a dialog in an example, with an id Svelte made up.
			.filter((id) => !/^s\d+-/.test(id));
		expect(new Set(anchors).size, `${path} repeats an anchor`).toBe(anchors.length);
		const found = entries.filter((entry) => entry.path === path && entry.hash);
		for (const entry of found) {
			expect(anchors, `${path} has no ${entry.label}`).toContain(entry.hash);
		}
		// The Errors page groups its codes under headings that only sort them.
		const wanted = path === 'errors' ? anchors.filter((id) => /^SV\d/.test(id)) : anchors;
		const hashes = new Set(found.map((entry) => entry.hash));
		expect(
			wanted.filter((id) => !hashes.has(id)),
			`${path} has anchors the search does not know`
		).toEqual([]);
	}
});

test('the closest name comes first', async ({ request }) => {
	const entries = searchEntries((await (await request.get('/search.json')).json()) as SearchIndex);
	const first = (query: string) => {
		const [entry] = findEntries(entries, query);
		return entry && [entry.label, entry.path, entry.hash].filter(Boolean).join(' ');
	};
	expect(first('button')).toBe('Button components/button');
	expect(first('butt')).toBe('Button components/button');
	expect(first('date picker')).toBe('DatePicker forms/date-picker');
	expect(first('date-picker')).toBe('DatePicker forms/date-picker');
	expect(first('useToast')).toBe('useToast overlays/toast');
	expect(first('splitter')).toBe('Splitter layout/splitter');
	expect(first('modal')).toBe('Dialog overlays/dialog');
	expect(first('autocomplete')).toBe('Combobox forms/combobox');
	expect(first('dark mode')).toBe('Overview theming');
	expect(first('install')).toBe('Installation getting-started/installation');
	expect(first('sv2002')).toBe('SV2002 errors SV2002');
	expect(first('tabs onchange')).toBe('onchange components/tabs tabs-props-onchange');
	expect(first('AppBar')).toBe('AppBar layout/app-layout');
	expect(findEntries(entries, 'onchange').length).toBeGreaterThan(5);
	expect(findEntries(entries, 'zzzz')).toEqual([]);
	// A page's name finds the page, and its parts only with a word of their own.
	expect(findEntries(entries, 'datepicker').map(({ label }) => label)).not.toContain('API');
	expect(first('datepicker api')).toBe('API forms/date-picker api');
	expect(first('tabs on')).toBe('onchange components/tabs tabs-props-onchange');
	expect(findEntries(entries, 'outside provider')[0]?.group).toBe('Errors');
	// The pages alone can be searched before the index has arrived.
	expect(findEntries(searchEntries(), 'tooltip')[0]?.path).toBe('overlays/tooltip');
});

test('Ctrl+K, a name and Enter open its page', async ({ page }) => {
	await page.goto('/');
	await open(page, '/', `${await modifier(page)}+k`);
	await expect(dialog(page).getByRole('option').first()).toContainText('Why Sveltier');
	await page.keyboard.type('splitter');
	await expect(dialog(page).getByRole('option').first()).toContainText('Splitter');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/layout\/splitter$/);
	await expect(dialog(page)).toBeHidden();
	await expect(page.getByRole('heading', { level: 1, name: 'Splitter' })).toBeVisible();
});

test('a prop leads to its row in the table, on another page and on the same one', async ({
	page
}) => {
	await open(page, '/getting-started/installation', '/');
	await page.keyboard.type('tabs activation');
	await dialog(page)
		.getByRole('option', { name: /^activation/ })
		.first()
		.click();
	await expect(page).toHaveURL(/\/components\/tabs#tabs-props-activation$/);
	await expect(page.locator('#tabs-props-activation')).toBeInViewport();
	await expect(page.locator('[data-found]')).toHaveAttribute('id', 'tabs-props-activation');
	await expect(dialog(page)).toBeHidden();

	await page.keyboard.press('/');
	await expect(box(page)).toBeFocused();
	await expect(box(page)).toHaveValue('');
	await page.keyboard.type('tabs items');
	await dialog(page)
		.getByRole('option', { name: /^items\s*Tabs props/ })
		.click();
	await expect(page).toHaveURL(/#tabs-props-items$/);
	await expect(page.locator('#tabs-props-items')).toBeInViewport();
	await expect(page.locator('[data-found]')).toHaveAttribute('id', 'tabs-props-items');
});

test('a choice stays in view when a control far from it had focus', async ({ page }) => {
	await open(page, '/components/tabs', '/');
	await page.keyboard.press('Escape');
	await page.getByRole('main').getByRole('tab').first().click();
	await page.keyboard.press(`${await modifier(page)}+k`);
	await expect(box(page)).toBeFocused();
	await page.keyboard.type('tabs activation');
	await expect(dialog(page).getByRole('option').first()).toContainText('activation');
	await page.keyboard.press('Enter');
	await expect(dialog(page)).toBeHidden();
	await expect(page).toHaveURL(/#tabs-props-activation$/);
	await expect(page.locator('#tabs-props-activation')).toBeInViewport();
});

for (const width of [320, 641, 768, 769, 961, 1024]) {
	test(`the search leaves the rest of the bar its room at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 700 });
		await page.goto('/components/button');
		const bar = page.getByRole('banner');
		const search = (await bar.getByRole('button', { name: 'Search docs' }).boundingBox())!;
		const brand = (await bar
			.getByRole('link', { name: /Sveltier/ })
			.first()
			.boundingBox())!;
		expect(search.x).toBeGreaterThan(brand.x + brand.width);
		expect(search.x + search.width).toBeLessThanOrEqual(width);
	});
}

test('the button opens it, and Escape gives focus back', async ({ page }) => {
	await page.goto('/theming');
	const button = page.getByRole('banner').getByRole('button', { name: 'Search docs' });
	await expect(async () => {
		await button.click();
		await expect(dialog(page)).toBeVisible({ timeout: 500 });
	}).toPass();
	await page.keyboard.press('Escape');
	await expect(dialog(page)).toBeHidden();
	await expect(button).toBeFocused();
});

test('a slash typed in a field stays there', async ({ page }) => {
	// Opened once first, so that the page is known to listen for the slash.
	await open(page, '/forms/text-field', '/');
	await page.keyboard.press('Escape');
	await expect(dialog(page)).toBeHidden();
	const field = page.getByRole('main').getByRole('textbox').first();
	await field.click();
	await field.press('End');
	await page.keyboard.type('a/b');
	await expect(field).toHaveValue(/a\/b$/);
	await expect(dialog(page)).toBeHidden();
});

test('without its index it still finds the pages', async ({ page }) => {
	await page.route('**/search.json', (route) => route.abort());
	await open(page, '/theming', '/');
	await page.keyboard.type('tooltip');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/overlays\/tooltip$/);
});

test('the index is fetched only once the search is wanted', async ({ page }) => {
	const fetched: string[] = [];
	page.on('request', (request) => {
		if (request.url().endsWith('/search.json')) fetched.push(request.url());
	});
	await page.goto('/components/button', { waitUntil: 'networkidle' });
	expect(fetched).toEqual([]);
	await open(page, '/components/button', '/');
	await expect.poll(() => fetched.length).toBe(1);
});

for (const colorScheme of ['light', 'dark'] as const) {
	test(`the open search has no axe violations on a phone (${colorScheme})`, async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await page.goto('/components/button');
		await expect(async () => {
			await page.getByRole('button', { name: 'Search docs' }).click();
			await expect(dialog(page)).toBeVisible({ timeout: 500 });
		}).toPass();
		await page.keyboard.type('onchange');
		await expect(dialog(page).getByRole('option').first()).toContainText('onchange');
		const results = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
	});
}
