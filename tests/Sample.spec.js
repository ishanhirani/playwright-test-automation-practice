const { test, expect } = require('@playwright/test');

test.describe('Flipkart boilerplate', () => {
    test('opens Flipkart and verifies homepage', async ({ page }) => {
        // Navigate to Flipkart
        await page.goto('https://www.flipkart.com');

        //search for cmf 
        const searchBox = page.locator("//input[@name='q']");
        await searchBox.fill('cmf');

        //press down arrow 8 times
        for (let i = 0; i < 7; i++) {
        await searchBox.press('ArrowDown');
        let searchValue = await searchBox.getAttribute('value');
        console.log('Search Box Value:', searchValue);

        }

    });
});