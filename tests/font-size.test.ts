import { expect, test } from '@playwright/test';

import { chooseFromCombobox, mockOllamaModelsResponse } from './utils';

const rootFontSize = (page: import('@playwright/test').Page) =>
	page.evaluate(() => getComputedStyle(document.documentElement).fontSize);

test.describe('Font size', () => {
	test.beforeEach(async ({ page }) => {
		await mockOllamaModelsResponse(page);
	});

	test('can change the font size and it persists after reloading', async ({ page }) => {
		await page.goto('/settings');
		const fontSizeCombobox = page.getByLabel('Font size');

		await expect(fontSizeCombobox).toHaveValue('Default');
		expect(await rootFontSize(page)).toBe('16px');

		await chooseFromCombobox(page, 'Font size', 'Extra large');
		await expect(fontSizeCombobox).toHaveValue('Extra large');
		expect(await rootFontSize(page)).toBe('20.8px');

		const localStorageValue = await page.evaluate(() =>
			window.localStorage.getItem('hollama-settings')
		);
		expect(localStorageValue).toContain('"userFontSize":130');

		await page.reload();
		await expect(fontSizeCombobox).toHaveValue('Extra large');
		expect(await rootFontSize(page)).toBe('20.8px');
	});
});
