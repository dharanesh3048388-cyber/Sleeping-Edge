import { test, expect } from '@playwright/test';

const baseURL = process.env.SLEEPINGEDGE_BASE_URL ?? 'http://127.0.0.1:4173';

// Once GA4 is configured the consent banner renders for any visitor who has not
// chosen yet, fixed to the bottom of the viewport and over the page's controls.
// Record a prior choice so these tests exercise the app rather than the banner.
// The consent test clears this key itself and is unaffected.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('sleepingedge_analytics_consent_v1', 'rejected');
    } catch {
      /* Private mode: the banner shows and that test handles it. */
    }
  });
});

test.describe('SleepingEdge production app', () => {
  test('in-page navigation does not leave a section hash; refresh returns to top', async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(baseURL + '/');
    await expect(page.getByRole('heading', { name: /Plan your sleep timing/i })).toBeVisible();

    await page.getByRole('link', { name: 'Caffeine Calculator' }).first().click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
    expect(new URL(page.url()).hash).toBe('');

    await page.reload();
    await expect(page.getByRole('heading', { name: /Plan your sleep timing/i })).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(2);
  });


  test('switching clock formats preserves the selected wake and bedtime', async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(baseURL + '/');

    await page.getByRole('button', { name: 'Adjust sleep parameters' }).click();
    await page.getByRole('button', { name: 'Toggle 24-hour clock format' }).click();
    await page.getByRole('button', { name: 'Save Preferences' }).click();

    await expect(page.getByLabel('Wake hour')).toHaveValue('7');
    await page.getByRole('button', { name: /I plan to sleep at/ }).click();
    await expect(page.getByLabel('Bed hour')).toHaveValue('23');

    await page.getByRole('button', { name: 'Adjust sleep parameters' }).click();
    await page.getByRole('button', { name: 'Toggle 24-hour clock format' }).click();
    await page.getByRole('button', { name: 'Save Preferences' }).click();

    await expect(page.getByLabel('Bed hour')).toHaveValue('11');
    await expect(page.getByRole('button', { name: 'PM', exact: true })).toHaveClass(/bg-sky-700/);
    await page.getByRole('button', { name: /I need to wake up at/ }).click();
    await expect(page.getByLabel('Wake hour')).toHaveValue('7');
    await expect(page.getByRole('button', { name: 'AM', exact: true })).toHaveClass(/bg-sky-700/);
  });

  test('fixed header stays visible and its spacer prevents content overlap on mobile and desktop', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');

      const header = page.locator('header').first();
      await expect(header).toBeVisible();
      const initialLayout = await page.evaluate(() => {
        const headerElement = document.querySelector('header');
        const spacer = headerElement?.nextElementSibling as HTMLElement | null;
        const main = document.querySelector('main');
        if (!headerElement || !spacer || !main) return null;
        return {
          position: getComputedStyle(headerElement).position,
          headerHeight: headerElement.getBoundingClientRect().height,
          spacerHeight: spacer.getBoundingClientRect().height,
          mainTop: main.getBoundingClientRect().top
        };
      });

      expect(initialLayout).not.toBeNull();
      expect(initialLayout?.position).toBe('fixed');
      expect(initialLayout!.spacerHeight).toBeGreaterThanOrEqual(initialLayout!.headerHeight - 1);
      expect(initialLayout!.mainTop).toBeGreaterThanOrEqual(initialLayout!.headerHeight - 1);

      await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
      await expect.poll(() => header.evaluate(element => Math.round(element.getBoundingClientRect().top))).toBe(0);
    }
  });

  test('hero starts close beneath the fixed header at normal and reduced browser zoom', async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(baseURL + '/');

    for (const zoom of ['100%', '67%']) {
      await page.evaluate((value) => {
        document.documentElement.style.zoom = value;
      }, zoom);

      const gap = await page.evaluate(() => {
        const header = document.querySelector('header');
        const kicker = Array.from(document.querySelectorAll('div'))
          .find((element) => element.textContent?.trim() === 'Master Your Sleep Architecture');
        if (!header || !kicker) return null;
        return kicker.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      });

      expect(gap).not.toBeNull();
      expect(gap!).toBeGreaterThanOrEqual(0);
      expect(gap!).toBeLessThanOrEqual(28);
    }

    await page.evaluate(() => {
      document.documentElement.style.zoom = '';
    });
  });

  test('hero sleep-cycle disclaimer uses high-contrast text styling on mobile and desktop', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');

      const disclaimer = page.getByTestId('sleep-cycle-disclaimer');
      await expect(disclaimer).toBeVisible();
      await expect(disclaimer).toContainText('Sleep cycles vary from person to person');

      // Check the light theme specifically: white text plus a dark text-only halo
      // keeps the disclaimer legible over the existing photographic hero image.
      await page.getByRole('switch', { name: 'Switch to Light Mode' }).click();
      await expect(page.locator('html')).not.toHaveClass(/dark/);
      const lightStyles = await disclaimer.evaluate(element => {
        const styles = getComputedStyle(element);
        return {
          color: styles.color,
          fontWeight: styles.fontWeight,
          textShadow: styles.textShadow,
          classes: Array.from(element.classList)
        };
      });
      expect(lightStyles.classes).toContain('text-white');
      expect(lightStyles.classes).toContain('font-semibold');
      expect(lightStyles.color).toBe('rgb(255, 255, 255)');
      expect(lightStyles.textShadow).not.toBe('none');
      expect(Number(lightStyles.fontWeight)).toBeGreaterThanOrEqual(600);

      await page.getByRole('switch', { name: 'Switch to Dark Mode' }).click();
      await expect(page.locator('html')).toHaveClass(/dark/);
      const darkColor = await disclaimer.evaluate(element => getComputedStyle(element).color);
      expect(darkColor).not.toBe(lightStyles.color);
    }
  });

  test('keyboard focus is visible on the hero time selects', async ({ page }) => {
    // These selects set focus:outline-none to drop the browser default, and for
    // a while replaced it with nothing: a keyboard user tabbing into the hour or
    // minute had no idea where they were. They mirror their own hover border.
    await page.goto(baseURL + '/');
    const selects = page.locator('select');
    const count = await selects.count();
    expect(count).toBeGreaterThan(0);

    for (let index = 0; index < count; index += 1) {
      const select = selects.nth(index);
      if (!(await select.isVisible())) continue;
      await select.focus();
      const style = await select.evaluate(element => {
        const computed = getComputedStyle(element);
        return {
          focusVisible: element.matches(':focus-visible'),
          outlineStyle: computed.outlineStyle,
          outlineWidth: parseFloat(computed.outlineWidth),
          boxShadow: computed.boxShadow,
          borderBottomColor: computed.borderBottomColor,
          borderBottomWidth: parseFloat(computed.borderBottomWidth)
        };
      });
      expect(style.focusVisible).toBe(true);
      const hasOutline = style.outlineStyle !== 'none' && style.outlineWidth > 0;
      const hasShadow = style.boxShadow !== 'none';
      // A transparent bottom border is the unfocused state, so it does not count.
      const hasBorder =
        style.borderBottomWidth > 0 && !/transparent|rgba\(0, 0, 0, 0\)/.test(style.borderBottomColor);
      expect(
        hasOutline || hasShadow || hasBorder,
        `select ${index} has no visible focus indicator`
      ).toBe(true);
    }
  });

  test('dark-mode assumption footnotes meet the WCAG AA contrast minimum', async ({ page }) => {
    // These two lines were deliberately made smaller so the results read first.
    // Smaller must not also mean fainter: at 12px they are normal-sized text and
    // need 4.5:1. A previous revision used slate-500 and measured 3.99:1.
    await page.goto(baseURL + '/');
    await expect(page.locator('html')).toHaveClass(/dark/);

    const footnotes = [
      page.getByText(/Assumes \d+ min to fall asleep and \d+ min sleep cycles/),
      page.getByText(/Assumes a \d+ min buffer to fall asleep/)
    ];

    for (const footnote of footnotes) {
      await expect(footnote).toBeVisible();
      const ratio = await footnote.evaluate(element => {
        // Tailwind resolves colours to oklch()/oklab(), so let the browser do the
        // conversion rather than parsing the string ourselves.
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d', { willReadFrequently: true })!;
        const toRgba = (color: string) => {
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = '#000';
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
          return [r, g, b, a / 255] as const;
        };

        // Collect backgrounds outward until something paints opaquely, then
        // composite them back down so translucent cards are handled correctly.
        const layers: (readonly [number, number, number, number])[] = [];
        let node: HTMLElement | null = element as HTMLElement;
        while (node) {
          const layer = toRgba(getComputedStyle(node).backgroundColor);
          if (layer[3] > 0) layers.push(layer);
          if (layer[3] >= 0.999) break;
          node = node.parentElement;
        }
        let background = [11, 17, 30];
        for (let index = layers.length - 1; index >= 0; index -= 1) {
          const [r, g, b, a] = layers[index];
          background = [
            r * a + background[0] * (1 - a),
            g * a + background[1] * (1 - a),
            b * a + background[2] * (1 - a)
          ];
        }

        const channel = (value: number) => {
          const srgb = value / 255;
          return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
        };
        const luminance = (rgb: number[]) =>
          0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);

        const [fr, fg, fb, fa] = toRgba(getComputedStyle(element).color);
        const foreground = [
          fr * fa + background[0] * (1 - fa),
          fg * fa + background[1] * (1 - fa),
          fb * fa + background[2] * (1 - fa)
        ];

        const lighter = Math.max(luminance(foreground), luminance(background));
        const darker = Math.min(luminance(foreground), luminance(background));
        return (lighter + 0.05) / (darker + 0.05);
      });
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    }
  });

  test('hero title and eyebrow remain readable over the unchanged light-mode background on mobile and desktop', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');
      const themeSwitch = page.getByRole('switch');
      if (await themeSwitch.getAttribute('aria-checked') === 'true') {
        await themeSwitch.click();
      }
      await expect(page.locator('html')).not.toHaveClass(/dark/);

      const eyebrow = page.getByText('Master Your Sleep Architecture', { exact: true });
      const title = page.getByRole('heading', { name: /Plan your sleep timing/i });
      // The accent line moved out of the h1 so the headline carries one idea.
      // It keeps the same treatment, so it keeps the same contrast guarantees.
      const titleAccent = page.getByTestId('hero-accent');
      for (const element of [eyebrow, title, titleAccent]) {
        await expect(element).toBeVisible();
        const styles = await element.evaluate(node => {
          const computed = getComputedStyle(node);
          return { color: computed.color, textShadow: computed.textShadow };
        });
        expect(styles.color).toBe('rgb(255, 255, 255)');
        expect(styles.textShadow).not.toBe('none');
      }

      // Switch back to Dark Mode and ensure the gradient accent has no text-shadow bleeding through transparent fill.
      await themeSwitch.click();
      await expect(page.locator('html')).toHaveClass(/dark/);
      const darkAccentShadow = await titleAccent.evaluate(node => getComputedStyle(node).textShadow);
      expect(darkAccentShadow).toBe('none');
    }
  });

  test('section headings and descriptions remain readable over the light-mode background on mobile and desktop', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');
      const themeSwitch = page.getByRole('switch');
      if (await themeSwitch.getAttribute('aria-checked') === 'true') {
        await themeSwitch.click();
      }
      await expect(page.locator('html')).not.toHaveClass(/dark/);

      const elements = [
        page.locator('#nap-optimizer').getByText('Targeted Circadian Boost', { exact: true }),
        page.locator('#nap-optimizer').getByRole('heading', { name: 'Nap Optimizer' }),
        page.locator('#nap-optimizer').getByText(/Compare a brief or longer nap opportunity/i),
        page.locator('#nap-optimizer').getByText(/If falling asleep right now/i),
        page.locator('#caffeine-calculator').getByText('Caffeine Timing & Clearance', { exact: true }),
        page.locator('#caffeine-calculator').getByRole('heading', { name: 'Caffeine Calculator' }),
        page.locator('#caffeine-calculator').getByText(/Caffeine is cleared gradually/i),
        page.locator('#sleep-debt').getByText('Weekly Sleep Comparison', { exact: true }),
        page.locator('#sleep-debt').getByRole('heading', { name: 'Sleep Debt & Rhythm' }),
        page.locator('#sleep-debt').getByText(/Compare your reported sleep with a personal weekly target/i),
        page.locator('#sleep-stages').getByText('Sleep Stages', { exact: true }),
        page.locator('#sleep-stages').getByRole('heading', { name: 'How Sleep Cycles Work' }),
        page.locator('#sleep-stages').getByText(/Sleep alternates between NREM and REM stages/i)
      ];

      for (const element of elements) {
        await expect(element).toBeVisible();
        const styles = await element.evaluate(node => {
          const computed = getComputedStyle(node);
          return { color: computed.color, textShadow: computed.textShadow };
        });
        expect(styles.color).toBe('rgb(255, 255, 255)');
        expect(styles.textShadow).not.toBe('none');
      }
    }
  });

  test('native thin shooting stars run in both themes on mobile and desktop without a separate overlay', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');

      await expect(page.getByTestId('dark-background-canvas')).toBeVisible();
      await expect(page.getByTestId('comet-overlay')).toHaveCount(0);

      const darkSize = await page.getByTestId('dark-background-canvas').evaluate((canvas: HTMLCanvasElement) => ({
        width: canvas.width,
        height: canvas.height
      }));
      expect(darkSize.width).toBeGreaterThanOrEqual(viewport.width);
      expect(darkSize.height).toBeGreaterThanOrEqual(viewport.height);

      await page.getByRole('switch', { name: 'Switch to Light Mode' }).click();
      await expect(page.getByTestId('light-background-canvas')).toBeVisible();
      await expect(page.getByTestId('dark-background-canvas')).toHaveCount(0);
      await expect(page.getByTestId('comet-overlay')).toHaveCount(0);

      const lightSize = await page.getByTestId('light-background-canvas').evaluate((canvas: HTMLCanvasElement) => ({
        width: canvas.width,
        height: canvas.height
      }));
      expect(lightSize.width).toBeGreaterThanOrEqual(viewport.width);
      expect(lightSize.height).toBeGreaterThanOrEqual(viewport.height);

      await expect(page.getByRole('heading', { name: /Plan your sleep timing/i })).toBeVisible();
      await page.getByRole('switch', { name: 'Switch to Dark Mode' }).click();
      await expect(page.getByTestId('dark-background-canvas')).toBeVisible();
    }
  });

  test('every fresh visit starts in dark mode, even with a previously saved light preference', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => localStorage.setItem('sleepingedge_theme', 'light'));
    await page.goto(baseURL + '/');

    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.getByRole('switch', { name: 'Switch to Light Mode' })).toHaveAttribute('aria-checked', 'true');
  });

  test('normal page text remains selectable and theme switching works until the next fresh visit', async ({ page }) => {
    await page.goto(baseURL + '/');
    await expect(page.getByRole('heading', { name: /Plan your sleep timing/i })).toBeVisible();

    const selectionMode = await page.locator('body').evaluate(element => getComputedStyle(element).userSelect);
    expect(selectionMode).not.toBe('none');

    await page.getByRole('switch', { name: 'Switch to Light Mode' }).click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await expect(page.getByRole('switch', { name: 'Switch to Dark Mode' })).toBeVisible();

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.getByRole('switch', { name: 'Switch to Light Mode' })).toHaveAttribute('aria-checked', 'true');
  });

  test('mobile layout does not introduce horizontal page overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseURL + '/');
    await expect(page.getByRole('heading', { name: /Plan your sleep timing/i })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});

test.describe('ambient sound SEO landing pages and deep links', () => {
  const soundPages = [
    '/sleep-sounds/',
    '/white-noise-for-sleep/',
    '/pink-noise-for-sleep/',
    '/brown-noise-for-sleep/',
    '/fan-noise-for-sleep/',
    '/rain-sounds-for-sleep/',
    '/ocean-sounds-for-sleep/',
    '/wind-sounds-for-sleep/'
  ];

  for (const path of soundPages) {
    test('loads indexable ambient sound page ' + path, async ({ page }) => {
      const response = await page.goto(baseURL + path);
      expect(response?.ok(), 'page response should be successful').toBeTruthy();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
      await expect(page.locator('h1')).toBeVisible();
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toContain(path);
    });
  }


  test('sleep sounds hub links to every other available player preset', async ({ page }) => {
    await page.goto(baseURL + '/sleep-sounds/');
    for (const preset of ['gentle_rain', 'studio_campfire', 'heavy_rain_tent', 'distant_thunder', 'woodland_stream', 'night_meadow', 'fan_noise']) {
      await expect(page.locator('a[href="../?sound=' + preset + '#ambient-sounds"]').first()).toBeVisible();
    }
  });
  // The four presets added when the library was extended to seventeen. Each
  // has its own landing page, so each needs the page, the deep link and the
  // synthesis itself covered; a preset that renders a page but produces no
  // audio would otherwise ship green.
  const addedSounds = [
    { slug: 'green-noise-for-sleep', heading: 'Green Noise for Sleep', preset: 'green_noise', label: 'Green Noise' },
    { slug: 'blue-noise-for-sleep', heading: 'Blue Noise for Sleep', preset: 'blue_noise', label: 'Blue Noise' },
    { slug: 'blizzard-sounds-for-sleep', heading: 'Blizzard Sounds for Sleep', preset: 'blizzard_wind', label: 'Blizzard & Snowstorm' },
    { slug: 'rainforest-sounds-for-sleep', heading: 'Rainforest Sounds for Sleep', preset: 'rainforest_canopy', label: 'Rainforest Canopy' }
  ];

  for (const sound of addedSounds) {
    test(`${sound.slug} page is complete and links to its preset`, async ({ page }) => {
      await page.goto(`${baseURL}/${sound.slug}/`);
      await expect(page.getByRole('heading', { name: sound.heading, level: 1 })).toBeVisible();
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toContain(sound.slug);
      await expect(page.locator(`a[href="../?sound=${sound.preset}#ambient-sounds"]`).first()).toBeVisible();
      // Every sound page carries the non-medical disclaimer.
      await expect(page.getByText(/not medical treatment/i)).toBeVisible();
    });

    test(`${sound.preset} deep link selects the preset and plays`, async ({ page }) => {
      await page.goto(`${baseURL}/?sound=${sound.preset}`);
      const player = page.getByRole('region', { name: 'Sleep sounds player' });
      await expect(player).toBeVisible();
      const play = player.getByRole('button', { name: 'Play sleep sounds' });
      await expect(play).toBeVisible();
      await play.click();
      const pause = player.getByRole('button', { name: 'Pause sleep sounds' });
      await expect(pause).toBeVisible();
      await pause.click();
    });
  }

  test('the sleep sounds hub exposes all four added presets', async ({ page }) => {
    await page.goto(baseURL + '/sleep-sounds/');
    for (const preset of ['green_noise', 'blue_noise', 'blizzard_wind', 'rainforest_canopy']) {
      await expect(page.locator('a[href="../?sound=' + preset + '#ambient-sounds"]').first()).toBeVisible();
    }
  });

  // The library is synthesized. Any page claiming a preset is a recording
  // contradicts that, and the claim is one visitors are entitled to rely on.
  test('no sound page describes a preset as a recording', async ({ page }) => {
    const slugs = ['sleep-sounds', 'green-noise-for-sleep', 'blue-noise-for-sleep',
      'blizzard-sounds-for-sleep', 'rainforest-sounds-for-sleep', 'fan-noise-for-sleep'];
    for (const slug of slugs) {
      await page.goto(`${baseURL}/${slug}/`);
      const body = (await page.locator('body').innerText()).toLowerCase();
      // "not a recording" / "rather than a field recording" are the honest forms.
      const sentences = body.match(/[^.]*\brecording\b[^.]*/g) ?? [];
      // Only sentences describing one of OUR presets are in scope. The hub also
      // discusses recordings used in published research, which is a statement
      // about other people's audio, not a claim about this site's sounds.
      const selfReferential = sentences.filter((s) =>
        /sleepingedge|this preset|this sound|these sounds|synthesi/i.test(s)
      );
      for (const claim of selfReferential) {
        expect(claim, `${slug}: "${claim.trim()}"`).toMatch(/not a|rather than|instead of/i);
      }
    }
  });

  test('fan-noise page describes its layered sound model honestly', async ({ page }) => {
    await page.goto(baseURL + '/fan-noise-for-sleep/');
    await expect(page.getByRole('heading', { name: 'Fan Noise for Sleep' })).toBeVisible();
    await expect(page.getByText(/sweeps slowly across and back, an audible repeating blade-pass pulse and low motor harmonics/i)).toBeVisible();
    await expect(page.getByText(/not a recording of a particular fan/i)).toBeVisible();
  });

  test('fan noise deep link selects the preset without starting playback', async ({ page }) => {
    await page.goto(baseURL + '/?sound=fan_noise');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();
    await expect(player.getByText('Fan Noise', { exact: true }).first()).toBeVisible();
    const play = player.getByRole('button', { name: 'Play sleep sounds' });
    await expect(play).toBeVisible();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toHaveCount(0);
    await play.click();
    const pause = player.getByRole('button', { name: 'Pause sleep sounds' });
    await expect(pause).toBeVisible();
    await pause.click();
  });

  test('Sleep Sounds navigation is the only header entry and retains the complete player', async ({ page }) => {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');

      // The redundant header speaker shortcut must not return on either layout.
      await expect(page.getByRole('button', { name: 'Open Sleep Sounds player' })).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Pause sleep sounds' })).toHaveCount(0);

      // The single Sleep Sounds navigation item remains the entry point.
      const soundLink = page.getByRole('link', { name: 'Sleep Sounds', exact: true }).first();
      await expect(soundLink).toBeVisible();
      await soundLink.click();

      const player = page.getByRole('region', { name: 'Sleep sounds player' });
      await expect(player).toBeVisible();
      await expect(player.getByText('Sleep Sounds', { exact: true })).toBeVisible();
      await expect(player.getByText('Ambient Noise Generator', { exact: true })).toHaveCount(0);
      await expect(player.getByRole('button', { name: /Soundscapes/ })).toBeVisible();
      await expect(player.getByRole('button', { name: /Color Noise/ })).toBeVisible();
      await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();
      await expect(player.getByLabel('Volume level')).toBeVisible();
      await expect(player.getByText('Sleep timer', { exact: true })).toBeVisible();
      await expect(player.getByRole('button', { name: 'Add 10 minutes to the sleep timer' })).toBeVisible();
    }
  });

  test('sleep timer presets are selectable, visibly selected, retained, and work with playback', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseURL + '/?sound=pink_noise');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();

    const sixty = player.getByRole('button', { name: 'Set sleep timer to 60 minutes' });
    await sixty.click();
    await expect(sixty).toHaveAttribute('aria-pressed', 'true');
    await expect(sixty).toHaveClass(/bg-sky-700/);
    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByText(/59:5[0-9] left/)).toBeVisible();
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();

    // Closing and reopening the player must not reset the selected timer.
    await player.getByRole('button', { name: 'Close sleep sounds player' }).click();
    await expect(player).toHaveCount(0);
    await page.getByRole('link', { name: 'Sleep Sounds', exact: true }).first().click();
    await expect(player).toBeVisible();
    const retainedSixty = player.getByRole('button', { name: 'Set sleep timer to 60 minutes' });
    await expect(retainedSixty).toHaveAttribute('aria-pressed', 'true');

    const off = player.getByRole('button', { name: 'Turn sleep timer off' });
    await off.click();
    await expect(off).toHaveAttribute('aria-pressed', 'true');
    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByText(/left/)).toHaveCount(0);
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();

    await player.getByRole('button', { name: 'Add 10 minutes to the sleep timer' }).click();
    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByText(/9:5[0-9] left/)).toBeVisible();
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();

    await player.getByLabel('Custom sleep timer in minutes').fill('125');
    await player.getByRole('button', { name: 'Set timer' }).click();
    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByText(/124:5[0-9] left/)).toBeVisible();
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();
  });

  test('white-noise search landing page opens the selected player without autoplay', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseURL + '/white-noise-for-sleep/');
    await page.getByRole('link', { name: /Open white noise player/i }).click();

    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();
    await expect(player.getByText('Pure White Noise')).toBeVisible();
    await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toHaveCount(0);

    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toBeVisible();
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();
    await player.getByRole('button', { name: 'Close sleep sounds player' }).click();
    await expect(player).toHaveCount(0);
  });

  test('pink-noise query parameter preselects the matching sound without autoplay', async ({ page }) => {
    await page.goto(baseURL + '/?sound=pink_noise#ambient-sounds');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();
    await expect(player.getByText('Pure Pink Noise')).toBeVisible();
    await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();
  });

  test('a link to a retired sound still opens the player on its replacement', async ({ page }) => {
    // Sounds removed in the library curation must not become dead links: anything
    // bookmarked, shared or already indexed should still land on a working player.
    for (const [retired, replacement] of [
      ['campfire_woods', 'Crackling Campfire'],
      ['forest_rain', 'Gentle Rain'],
      ['binaural_delta', 'Pink Noise']
    ] as const) {
      await page.goto(baseURL + '/?sound=' + retired + '#ambient-sounds');
      const player = page.getByRole('region', { name: 'Sleep sounds player' });
      await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();
      await expect(player.getByText(replacement, { exact: false }).first()).toBeVisible();
    }
  });

  test('recurring soundscape timers remain stable through playback, switching and stopping', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto(baseURL + '/?sound=gentle_rain#ambient-sounds');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });

    await player.getByRole('button', { name: 'Play sleep sounds' }).click();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toBeVisible();
    // Allow several short recurring rain/drop events to fire.
    await page.waitForTimeout(900);

    await player.getByRole('button', { name: 'Warm Night Meadow', exact: true }).click();
    await expect(player.getByText('Warm Night Meadow').first()).toBeVisible();
    await page.waitForTimeout(1200);

    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();
    await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();

    // Selecting a different preset intentionally starts it immediately.
    await player.getByRole('button', { name: 'Babbling Woodland Stream', exact: true }).click();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toBeVisible();
    await page.waitForTimeout(900);
    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();

    expect(pageErrors, 'audio playback and timer callbacks should not throw').toEqual([]);
  });

  test('no audio file is ever fetched, and layers still mix', async ({ page }) => {
    // Every sound is generated in the browser, so there is no file for a visitor
    // to download and nothing for the site to serve. This asserts that directly:
    // if a preset ever regains an audio file, this fails.
    const pageErrors: string[] = [];
    const mediaRequests: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('request', request => {
      if (/\.(mp3|ogg|wav|m4a|aac|flac|opus|webm)(\?|$)/i.test(request.url())) {
        mediaRequests.push(request.url());
      }
    });

    await page.goto(baseURL + '/?sound=gentle_rain#ambient-sounds');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });

    await player.getByRole('button', { name: 'Gentle Rain', exact: true }).click();
    await expect(player.getByRole('button', { name: 'Pause sleep sounds' })).toBeVisible();

    await player.getByRole('button', { name: 'Add Crackling Campfire layer to mix' }).click();
    await expect(player.getByText('2 mixed')).toBeVisible();

    await player.getByRole('button', { name: 'Add Mountain Wind layer to mix' }).click();
    await expect(player.getByText('3 mixed')).toBeVisible();

    await player.getByRole('button', { name: 'Pause sleep sounds' }).click();

    expect(mediaRequests, 'no audio file should be requested; every sound is generated').toEqual([]);
    expect(pageErrors, 'generated audio and layer controls should not throw').toEqual([]);
  });

  test('the retired audio directory is gone from the deployed site', async ({ page }) => {
    for (const file of ['/sounds/gentle-rain.mp3', '/sounds/campfire.mp3', '/sounds/breathing-tide.mp3']) {
      const response = await page.request.get(baseURL + file);
      expect(response.status(), file + ' should no longer be downloadable').toBeGreaterThanOrEqual(400);
    }
  });

  test('natural sleep soundscapes and fire themes adjust volume in 1% increments without premium labels', async ({ page }) => {
    await page.goto(baseURL + '/?sound=gentle_rain#ambient-sounds');
    const player = page.getByRole('region', { name: 'Sleep sounds player' });
    await expect(player).toBeVisible();
    await expect(player.getByText('Gentle Rain').first()).toBeVisible();
    await expect(player.getByRole('button', { name: 'Play sleep sounds' })).toBeVisible();

    const volumeSlider = player.getByLabel('Volume level');
    await expect(volumeSlider).toHaveAttribute('step', '0.01');
    // The bar opens at full volume, so nudge down to prove the slider responds;
    // ArrowRight would be a no-op against the maximum and prove nothing.
    await expect(player.getByText('100%')).toBeVisible();
    await volumeSlider.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(player.getByText('99%')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(player.getByText('100%')).toBeVisible();

    for (const label of [
      'Gentle Rain',
      'Crackling Campfire',
      'Rain on Canvas Tent',
      'Gentle Rain & Distant Thunder',
      'Coastal Shoreline Surf',
      // The chip strips 'Deep'/'Pure' prefixes, so Deep Ocean renders as 'Ocean'.
      'Ocean',
      'Babbling Woodland Stream',
      'Warm Night Meadow',
      'Mountain Wind',
      'Fan Noise'
    ]) {
      await expect(player.getByRole('button', { name: label, exact: true })).toBeVisible();
    }

    // Layering mixer allows combining multiple sounds with independent 1% layer sliders
    await player.getByRole('button', { name: /Add Crackling Campfire layer to mix/i }).click();
    await expect(player.getByLabel('Crackling Campfire layer volume')).toHaveAttribute('step', '0.01');

    await expect(player.locator('a[download]')).toHaveCount(0);
    const playerText = (await player.textContent())?.toLowerCase() ?? '';
    expect(playerText).not.toContain('download');
    expect(playerText).not.toContain('premium');
    expect(playerText).not.toMatch(/\bpro\b/);
  });
});

test.describe('production trust and monetization readiness pages', () => {
  const pages = [
    '/about/', '/methodology/', '/privacy/', '/terms/', '/contact/', '/affiliate-disclosure/'
  ];

  for (const path of pages) {
    test('loads production information page ' + path, async ({ page }) => {
      const response = await page.goto(baseURL + path);
      expect(response?.ok(), 'page response should be successful').toBeTruthy();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(path.replaceAll('/', '\\/') + '$'));
    });
  }

  test('public-facing production pages do not advertise repository or issue-tracker destinations', async ({ page }) => {
    await page.goto(baseURL + '/');
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByRole('link', { name: /repository|github|source code/i })).toHaveCount(0);
    await expect(page.locator('a[href*="github.com/"]')).toHaveCount(0);
    await page.goto(baseURL + '/contact/');
    await expect(page.locator('a[href*="github.com/"]')).toHaveCount(0);
    await expect(page.getByText(/issue tracker/i)).toHaveCount(0);
  });

  test('footer exposes all production trust links', async ({ page }) => {
    await page.goto(baseURL + '/');
    const footer = page.getByRole('navigation', { name: 'Legal and information' });
    for (const label of ['Sleep tools', 'Sleep sounds', 'About', 'Methodology', 'Privacy', 'Terms', 'Advertising & affiliates', 'Contact']) {
      await expect(footer.getByRole('link', { name: label })).toBeVisible();
    }
  });
});

test.describe('indexable sleep tool landing pages', () => {
  const pages = [
    '/sleep-tools/',
    '/sleep-calculator/',
    '/nap-calculator/',
    '/caffeine-calculator/',
    '/sleep-debt-calculator/',
    '/sleep-stages/'
  ];

  for (const path of pages) {
    test('loads complete SEO landing page ' + path, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(baseURL + path);
      expect(response?.ok(), 'landing page response should be successful').toBeTruthy();

      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{70,}/);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toContain(path);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();

      const structuredData = await page.locator('script[type="application/ld+json"]').first().textContent();
      const parsed: { ['@graph']?: Array<{ ['@type']?: string }> } = JSON.parse(structuredData || '{}');
      const types = (parsed['@graph'] || []).map(item => item['@type']);
      expect(types).toContain('WebPage');
      expect(types).toContain('BreadcrumbList');
      expect(errors, 'uncaught browser errors').toEqual([]);
    });
  }

  test('tool directory links to every calculator guide and the sound library', async ({ page }) => {
    await page.goto(baseURL + '/sleep-tools/');
    for (const path of [
      'sleep-calculator', 'nap-calculator', 'caffeine-calculator',
      'sleep-debt-calculator', 'sleep-stages', 'sleep-sounds'
    ]) {
      await expect(page.locator('a[href="../' + path + '/"]').first()).toBeVisible();
    }
  });

  const directToolLinks = [
    { path: '/sleep-calculator/', name: 'Open sleep calculator', section: '#sleep-calculator', hash: '#sleep-calculator' },
    { path: '/nap-calculator/', name: 'Open nap optimizer', section: '#nap-optimizer', hash: '#nap-optimizer' },
    { path: '/caffeine-calculator/', name: 'Open caffeine calculator', section: '#caffeine-calculator', hash: '#caffeine-calculator' },
    { path: '/sleep-debt-calculator/', name: 'Open 7-day sleep tracker', section: '#sleep-debt', hash: '#sleep-debt' },
    { path: '/sleep-stages/', name: 'Explore sleep stages', section: '#sleep-stages', hash: '#sleep-stages' }
  ];

  for (const tool of directToolLinks) {
    test('landing-page CTA opens the correct live app section ' + tool.path, async ({ page }) => {
      await page.goto(baseURL + tool.path);
      await page.getByRole('link', { name: tool.name, exact: true }).click();
      await expect(page.locator(tool.section)).toBeVisible();
      await expect.poll(() => page.evaluate(() => window.location.hash)).toBe(tool.hash);
    });
  }
});


test.describe('optional Google Analytics consent', () => {
  test('blocks GA4 before choice, respects rejection and permits later opt-in/revocation', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.removeItem('sleepingedge_analytics_consent_v1');
    });

    let googleTagRequests = 0;
    await page.route('https://www.googletagmanager.com/gtag/js**', async route => {
      googleTagRequests += 1;
      await route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: 'window.__sleepingEdgeFakeGoogleTagLoaded = true;'
      });
    });

    await page.goto(baseURL + '/');
    await page.evaluate(async () => {
      // Simulate an independent CMP update before the analytics banner runs.
      // The analytics choice must not overwrite any advertising consent state.
      (window as any).dataLayer = [];
      (window as any).gtag = (...args: any[]) => (window as any).dataLayer.push(args);
      (window as any).gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
      (window as any).SLEEPINGEDGE_GA4_ID = 'G-TEST12345';
      await new Promise<void>((resolve, reject) => {
        const loader = document.createElement('script');
        loader.src = '/site-analytics.js';
        loader.onload = () => resolve();
        loader.onerror = () => reject(new Error('Local analytics loader failed'));
        document.head.appendChild(loader);
      });
    });

    const consentDialog = page.getByRole('dialog', { name: 'Your privacy choices' });
    await expect(consentDialog).toBeVisible();
    expect(googleTagRequests, 'Google tag must not load before visitor choice').toBe(0);

    await page.getByRole('button', { name: 'Reject optional analytics' }).click();
    await expect.poll(() => page.evaluate(() =>
      localStorage.getItem('sleepingedge_analytics_consent_v1')
    )).toBe('rejected');
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('sleepingedge:analytics', {
      detail: { eventName: 'sound_play' }
    })));
    const rejectedEvents = await page.evaluate(() => ((window as any).dataLayer || []).filter((entry: any) => entry[0] === 'event').length);
    expect(rejectedEvents, 'Interaction events must not be sent after rejection').toBe(0);
    expect(googleTagRequests, 'Rejecting must not load Google Analytics').toBe(0);

    await page.getByRole('button', { name: 'Analytics preferences' }).click();
    await expect(consentDialog).toBeVisible();
    await page.getByRole('button', { name: 'Accept optional analytics' }).click();
    await expect.poll(() => googleTagRequests).toBe(1);
    await expect.poll(() => page.evaluate(() => (window as any).__sleepingEdgeFakeGoogleTagLoaded)).toBe(true);
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('sleepingedge:analytics', {
      detail: { eventName: 'sound_play' }
    })));
    const sentEvents = await page.evaluate(() => ((window as any).dataLayer || []).filter((entry: any) => entry[0] === 'event'));
    expect(sentEvents.some((entry: any) => entry[1] === 'sound_play')).toBe(true);
    expect(sentEvents.some((entry: any) => entry.length > 2)).toBe(false);

    const granted = await page.evaluate(() => {
      const entries = ((window as any).dataLayer || []).filter((entry: any) =>
        entry[0] === 'consent' && entry[1] === 'update'
      );
      return entries[entries.length - 1]?.[2]?.analytics_storage;
    });
    expect(granted).toBe('granted');
    const postCmpConsentUpdates = await page.evaluate(() => ((window as any).dataLayer || [])
      .filter((entry: any) => entry[0] === 'consent' && entry[1] === 'update')
      .slice(1)
      .map((entry: any) => Object.keys(entry[2] || {}).sort()));
    expect(postCmpConsentUpdates.length).toBeGreaterThan(0);
    expect(postCmpConsentUpdates.every((keys: string[]) => keys.join(',') === 'analytics_storage'),
      'The analytics banner must never override the separate advertising CMP').toBe(true);

    await page.getByRole('button', { name: 'Analytics preferences' }).click();
    await expect(consentDialog).toBeVisible();
    await page.getByRole('button', { name: 'Reject optional analytics' }).click();

    const revoked = await page.evaluate(() => {
      const entries = ((window as any).dataLayer || []).filter((entry: any) =>
        entry[0] === 'consent' && entry[1] === 'update'
      );
      return entries[entries.length - 1]?.[2]?.analytics_storage;
    });
    expect(revoked).toBe('denied');
    expect(googleTagRequests, 'Consent updates must not reload the Google tag').toBe(1);
  });
});

test.describe('sleep calculator first-view layout and plain-language guidance', () => {
  test('keeps result cards compact, explains cycles and shows clear adult-range guidance', async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(baseURL + '/');
    await page.getByRole('button', { name: 'Going to bed now' }).click();

    const grid = page.getByTestId('sleep-results-grid');
    await expect(grid.locator('[data-testid="cycle-explainer"]')).toHaveCount(4);
    await expect(grid.locator('[data-testid="cycle-explainer"]').first()).toContainText('sleep cycles');
    await expect(grid.locator('[data-testid="sleep-guidance"]').nth(2)).toContainText('7–9 hours');
    await expect(grid.locator('[data-testid="sleep-guidance"]').first()).toContainText('Under 7 hours');
    await expect(grid.getByText('In recommended range').first()).toBeVisible();

    const cards = grid.locator('> div');
    await expect(cards).toHaveCount(4);
    const cardStyles = await cards.nth(2).evaluate(element => ({
      borderColor: getComputedStyle(element).borderColor,
      borderWidth: getComputedStyle(element).borderWidth
    }));
    expect(cardStyles.borderWidth).toBe('1px');
    expect(cardStyles.borderColor).not.toBe('rgba(255, 255, 255, 0.1)');
  });

  test('shows the result cards and their guidance without excessive vertical gaps on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(baseURL + '/');
    await page.getByRole('button', { name: 'Going to bed now' }).click();

    const grid = page.getByTestId('sleep-results-grid');
    const bounds = await grid.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.height).toBeLessThan(340);
    await expect(grid.locator('[data-testid="sleep-guidance"]').last()).toBeVisible();
  });
});

test.describe('header section navigation', () => {
  test('header taps navigate to the correct section below the fixed header on mobile and desktop', async ({ page }) => {
    const destinations = [
      { id: 'sleep-calculator', label: 'Sleep Calculator' },
      { id: 'nap-optimizer', label: 'Nap Optimizer' },
      { id: 'caffeine-calculator', label: 'Caffeine Calculator' },
      { id: 'sleep-debt', label: 'Sleep Debt' },
      { id: 'sleep-stages', label: 'Sleep Stages' }
    ];

    for (const viewport of [{ width: 390, height: 844 }, { width: 1365, height: 900 }]) {
      await page.setViewportSize(viewport);
      await page.goto(baseURL + '/');

      for (const destination of destinations) {
        const link = page.locator('header a[href="#' + destination.id + '"]:visible').first();
        await expect(link, destination.label + ' navigation link should be visible').toBeVisible();
        await link.click();

        await expect.poll(async () => page.locator('#' + destination.id).evaluate((element) => {
          const header = document.querySelector('header');
          const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
          return element.getBoundingClientRect().top - headerBottom;
        }), { message: destination.label + ' should land just below the fixed header', timeout: 5000 })
          .toBeGreaterThanOrEqual(-2);
        await expect.poll(async () => page.locator('#' + destination.id).evaluate((element) => {
          const header = document.querySelector('header');
          const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
          return element.getBoundingClientRect().top - headerBottom;
        }), { message: destination.label + ' should not remain far below the header', timeout: 5000 })
          .toBeLessThan(48);
      }
    }
  });
});
