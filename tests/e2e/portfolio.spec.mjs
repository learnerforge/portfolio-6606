import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile-portrait', width: 390, height: 844 },
  { name: 'mobile-landscape', width: 844, height: 390 },
];

for (const vp of VIEWPORTS) {
  test(`responsive layout, zero overflow, and zero errors on ${vp.name} (${vp.width}x${vp.height})`, async ({
    page,
  }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));

    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('./', { waitUntil: 'networkidle' });

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

    // Road remains a single continuous M path after JS DOM anchor sync.
    const dAttr = await page.locator('#road-centerline').getAttribute('d');
    expect(dAttr).toBeTruthy();
    expect((dAttr?.match(/M/g) ?? []).length).toBe(1);

    // All 9 canonical master-car groups present.
    const requiredGroups = [
      'master-car',
      'car-body',
      'car-nose',
      'car-cockpit',
      'car-underbody',
      'car-exhaust',
      'car-wheel-front',
      'car-wheel-rear',
      'car-brake',
    ];
    for (const id of requiredGroups) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    expect(errors, `Console/page errors: ${errors.join('; ')}`).toEqual([]);
  });
}

test('bidirectional scroll updates car state and wheel transforms reversibly', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900); // allow one-shot ignition settle

  const initial = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
    wheelTransform: document.getElementById('car-wheel-front')?.getAttribute('transform') ?? '',
  }));
  expect(initial.state).toBe('idle');

  // Scroll to bottom
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);

  const bottom = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
    wheelTransform: document.getElementById('car-wheel-front')?.getAttribute('transform') ?? '',
  }));
  expect(bottom.state).toBe('final-lap');
  expect(bottom.wheelTransform).not.toBe(initial.wheelTransform);

  // Scroll back to top (reverse behavior)
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const backTop = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
  }));
  expect(backTop.state).toBe('idle');
});

test('respects prefers-reduced-motion: reduce', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(250);

  const state = await page.evaluate(() =>
    document.getElementById('master-car')?.getAttribute('data-car-state'),
  );
  expect(state).toBe('idle');
});

test('passes axe-core accessibility audit with zero critical or serious violations', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });

  const results = await new AxeBuilder({ page }).analyze();
  const severe = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious',
  );
  expect(
    severe,
    `Severe a11y violations: ${severe.map((v) => `${v.id}: ${v.help}`).join(' | ')}`,
  ).toEqual([]);
});

test('validates internal anchor targets and safe external links', async ({ page }) => {
  await page.goto('./', { waitUntil: 'networkidle' });

  const linkReport = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a[href]'));
    const brokenInternal = [];
    const unsafeExternal = [];
    for (const a of anchors) {
      const href = a.getAttribute('href') || '';
      if (href.startsWith('#')) {
        const id = href.slice(1);
        if (id && !document.getElementById(id)) brokenInternal.push(href);
      } else if (href.startsWith('http://') || href.startsWith('https://')) {
        if (a.getAttribute('target') === '_blank') {
          const rel = a.getAttribute('rel') || '';
          if (!rel.includes('noopener') || !rel.includes('noreferrer')) {
            unsafeExternal.push(href);
          }
        }
      }
    }
    return { total: anchors.length, brokenInternal, unsafeExternal };
  });

  expect(linkReport.total).toBeGreaterThan(10);
  expect(linkReport.brokenInternal).toEqual([]);
  expect(linkReport.unsafeExternal).toEqual([]);

  // Verify base-path favicon loads with HTTP 200
  const iconHref = await page.locator('link[rel="icon"]').getAttribute('href');
  expect(iconHref).toBeTruthy();
  const iconRes = await page.request.get(iconHref);
  expect(iconRes.status()).toBe(200);
});
