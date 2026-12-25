import { test, expect } from '@playwright/test';

const baseURL = process.env.SLEEPINGEDGE_BASE_URL ?? 'http://127.0.0.1:4173';

test.describe('Standalone editorial pages and calculators', () => {
  test('crawlable homepage explains tool purpose and limits before the app loads', async ({ page }) => {
    await page.goto(baseURL + '/');
    await expect(page.getByRole('heading', { name: 'Plan your sleep timing' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Start with the question you have' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Estimate caffeine at bedtime' })).toHaveAttribute('href', '/caffeine-calculator/');
    await expect(page.getByRole('link', { name: 'methodology and evidence notes' })).toHaveAttribute('href', '/methodology/');
  });

  test('sleep calculator reproduces its published five-cycle example', async ({ page }) => {
    await page.goto(baseURL + '/sleep-calculator/');
    await page.locator('#sleep-mode').selectOption('wake');
    await page.locator('#sleep-time').fill('07:00');
    await page.locator('#sleep-cycle').fill('90');
    await page.locator('#sleep-latency').fill('14');
    await page.getByRole('button', { name: 'Calculate sleep times' }).click();
    await expect(page.locator('#sleep-page-results')).toContainText('11:16');
    await expect(page.locator('#sleep-page-results')).toContainText('5 assumed cycles');
  });

  test('nap calculator includes the onset buffer in both options', async ({ page }) => {
    await page.goto(baseURL + '/nap-calculator/');
    await page.locator('#nap-start').fill('13:20');
    await page.locator('#nap-latency').fill('10');
    await page.getByRole('button', { name: 'Calculate nap options' }).click();
    await expect(page.locator('#nap-page-results')).toContainText('1:50');
    await expect(page.locator('#nap-page-results')).toContainText('3:00');
  });

  test('caffeine calculator reproduces the worked half-life example', async ({ page }) => {
    await page.goto(baseURL + '/caffeine-calculator/');
    await page.locator('#caf-dose').fill('160');
    await page.locator('#caf-half').fill('5.5');
    await page.locator('#caf-intake').fill('14:00');
    await page.locator('#caf-bed').fill('23:00');
    await page.getByRole('button', { name: 'Estimate remaining caffeine' }).click();
    await expect(page.locator('#caf-page-results')).toContainText('51.4 mg');
  });

  test('seven-day comparison reproduces the arithmetic example', async ({ page }) => {
    await page.goto(baseURL + '/sleep-debt-calculator/');
    await page.locator('#debt-target').fill('8');
    const values = ['7', '6.5', '8', '7.5', '6', '8', '7'];
    const inputs = page.locator('.debt-day');
    await expect(inputs).toHaveCount(7);
    for (let i = 0; i < values.length; i += 1) await inputs.nth(i).fill(values[i]);
    await page.getByRole('button', { name: 'Calculate weekly comparison' }).click();
    await expect(page.locator('#debt-page-results')).toContainText('50.0 hours');
    await expect(page.locator('#debt-page-results')).toContainText('6.0 hours');
  });

  test('sound guides offer distinct listening comparisons and do not autoplay', async ({ page }) => {
    const cases = [
      ['/white-noise-for-sleep/', 'Try it in a real room: a simple comparison', '/pink-noise-for-sleep/'],
      ['/pink-noise-for-sleep/', 'When a softer spectrum is worth trying', '/brown-noise-for-sleep/'],
      ['/brown-noise-for-sleep/', 'Practical listening note: low frequencies travel', '/pink-noise-for-sleep/'],
      ['/green-noise-for-sleep/', 'How to decide whether the midrange suits your room', '/ocean-sounds-for-sleep/'],
      ['/blue-noise-for-sleep/', 'Who may want to skip a bright sound', '/white-noise-for-sleep/'],
      ['/fan-noise-for-sleep/', 'Practical comparison: fan rhythm or steady hiss?', '/white-noise-for-sleep/'],
      ['/rain-sounds-for-sleep/', 'Choose the rain texture that matches your preference', '/rainforest-sounds-for-sleep/'],
      ['/ocean-sounds-for-sleep/', 'Practical note: listen for bass, not just waves', '/wind-sounds-for-sleep/'],
      ['/wind-sounds-for-sleep/', 'Wind or storm: choose how much movement you hear', '/blizzard-sounds-for-sleep/'],
      ['/blizzard-sounds-for-sleep/', 'When a variable storm texture may not fit', '/wind-sounds-for-sleep/'],
      ['/rainforest-sounds-for-sleep/', 'What to listen for when comparing rain presets', '/rain-sounds-for-sleep/']
    ];
    for (const [path, heading, related] of cases) {
      await page.goto(baseURL + path);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
      await expect(page.locator('.editorial-guide').getByRole('link', { name: new RegExp(related.split('/')[1].replaceAll('-', ' '), 'i') }).first()).toHaveAttribute('href', related);
      await expect(page.locator('audio')).toHaveCount(0);
    }
  });

  test('sound library gives visitors a practical comparison method', async ({ page }) => {
    await page.goto(baseURL + '/sleep-sounds/');
    await expect(page.getByRole('heading', { name: 'A practical guide to choosing a sound' })).toBeVisible();
    await expect(page.getByText('Use the same device and a similar low volume setting for each preset.')).toBeVisible();
  });
});
