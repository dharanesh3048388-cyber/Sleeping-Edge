import { test, expect } from '@playwright/test';

const baseURL = process.env.SLEEPINGEDGE_BASE_URL ?? 'http://127.0.0.1:4173';

test.describe('homepage initial HTML and hydration', () => {
  test('serves meaningful homepage content and navigation without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    try {
      const response = await page.goto(baseURL + '/');

      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: 'Plan your sleep timing' })).toBeVisible();
      await expect(page.getByText(/Free sleep calculators and browser-generated ambient sounds/i)).toBeVisible();
      await expect(page.getByRole('link', { name: 'Sleep & bedtime calculator' })).toHaveAttribute('href', '/sleep-calculator/');
      await expect(page.getByRole('link', { name: 'Explore all sleep sounds' })).toHaveAttribute('href', '/sleep-sounds/');
      await expect(page.getByRole('link', { name: 'Ceiling fan-style noise' })).toHaveAttribute('href', '/fan-noise-for-sleep/');
    } finally {
      await context.close();
    }
  });

  test('React replaces the static fallback with the interactive app without duplicate homepage content', async ({ page }) => {
    await page.goto(baseURL + '/');
    await expect(page.getByRole('heading', { level: 1, name: /Plan your sleep timing/i })).toBeVisible();
    await expect(page.locator('.se-prerender')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Adjust sleep parameters' })).toBeVisible();
  });

  test('sound deep links retain their preset selection after the static fallback is replaced', async ({ page }) => {
    await page.goto(baseURL + '/?sound=fan_noise#ambient-sounds');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();
    await expect(player.getByText('Fan Noise').first()).toBeVisible();
    await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toHaveCount(0);
    await expect(page.locator('.se-prerender')).toHaveCount(0);
  });
});
