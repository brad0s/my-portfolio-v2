const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  // Third-party availability and scripts must not affect portfolio regressions.
  await page.route('https://codepen.io/**', route => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><html><body><main style="height: 1px"></main></body></html>',
  }));
});

test('loads the portfolio without application errors and links to real sections', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const anchors = await page.locator('nav a[href^="#"]').evaluateAll(links =>
    links.map(link => ({ href: link.getAttribute('href'), exists: !!document.getElementById(link.hash.slice(1)) }))
  );
  expect(anchors.length).toBeGreaterThan(0);
  expect(anchors.filter(link => !link.exists)).toEqual([]);
  expect(errors).toEqual([]);
});

test('mobile navigation skips hidden links and supports keyboard selection', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('.Nav__toggler');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Tab');
  await expect(page.locator('.Nav__brand')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(menu).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.Hero__content__button')).toBeFocused();

  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  const firstLink = page.locator('#Nav__navbar a').first();
  await expect(firstLink).toBeFocused();
  const target = await firstLink.getAttribute('href');
  await page.keyboard.press('Enter');
  await expect.poll(() => new URL(page.url()).hash).toBe(target);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#Nav__navbar')).toBeHidden();
});

test('desktop navigation is available and theme changes persist across reloads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.Nav__toggler')).toBeHidden();
  await expect(page.locator('#Nav__navbar a').first()).toBeVisible();
  const theme = page.getByRole('checkbox');
  await expect(theme).not.toBeChecked();
  // The visible switch is the checkbox's associated label.
  await page.locator('label[for="switch"]').click();
  await expect(theme).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(theme).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await theme.focus();
  await page.keyboard.press('Space');
  await expect(theme).not.toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(theme).not.toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

for (const width of [320, 390, 1280]) {
  test(`projects fit a ${width}px viewport without clipped tags or images`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const projects = page.locator('.Project');
    expect(await projects.count()).toBeGreaterThan(0);

    for (const project of await projects.all()) {
      // Vertical scrolling avoids shifting overflow:hidden containers horizontally.
      await project.evaluate(element => window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY, behavior: 'instant' }));
      await expect(project).toHaveCSS('transform', 'none');
      const tags = project.locator('.Project__info__tags');
      expect(await tags.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
      const image = project.locator('img');
      await expect(image).toBeVisible();
      expect(await image.evaluate(element => element.complete && element.naturalWidth > 0)).toBe(true);
      const bounds = await image.boundingBox();
      expect(bounds.x).toBeGreaterThanOrEqual(-1);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test('CodePen demos only load as the visitor approaches them', async ({ page }) => {
  const requests = [];
  page.on('request', request => {
    if (new URL(request.url()).hostname === 'codepen.io') requests.push(request.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  // Let the browser finish scheduling initial iframe navigation before asserting.
  await page.waitForLoadState('networkidle');
  const frames = page.locator('#Snippets iframe');
  expect(await frames.count()).toBeGreaterThan(0);
  for (const frame of await frames.all()) {
    await expect(frame).toHaveAttribute('loading', 'lazy');
  }
  expect(requests).toEqual([]);
  for (const frame of await frames.all()) {
    const src = await frame.getAttribute('src');
    await frame.scrollIntoViewIfNeeded();
    await expect.poll(() => requests.includes(src)).toBe(true);
    await expect(frame.contentFrame().locator('main')).toBeVisible();
  }
});
