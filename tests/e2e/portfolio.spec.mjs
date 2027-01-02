import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 800 },
];

for (const vp of VIEWPORTS) {
  test(`hero renders cleanly with zero overflow and zero errors on ${vp.name} (${vp.width}x${vp.height})`, async ({
    page,
  }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));

    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('./', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    // 1. Zero horizontal overflow
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

    // 2. Hero headline and 3D showcase stage are present and visible
    await expect(page.locator('#hero .hero-headline')).toHaveCount(1);
    await expect(page.locator('#hero-3d-stage')).toBeVisible();

    // 3. Paused road and scrolling car remain absent from active page
    await expect(page.locator('#master-car')).toHaveCount(0);
    await expect(page.locator('#journey-car')).toHaveCount(0);
    await expect(page.locator('#road-centerline')).toHaveCount(0);

    expect(errors, `Console/page errors: ${errors.join('; ')}`).toEqual([]);
  });
}

test('scroll-linked dark-to-light background and pinned About progress run forward and backward', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);

  const atTop = await page.evaluate(() => ({
    darkActive: document.documentElement.classList.contains('scroll-dark-active'),
    darkOpacity: Number(getComputedStyle(document.getElementById('scroll-dark-bg')).opacity),
  }));
  expect(atTop.darkActive).toBe(true);
  expect(atTop.darkOpacity).toBeGreaterThan(0.9);

  await page.evaluate(() => window.scrollTo(0, 1150));
  await page.waitForTimeout(250);

  const atAbout = await page.evaluate(() => ({
    darkActive: document.documentElement.classList.contains('scroll-dark-active'),
    darkOpacity: Number(getComputedStyle(document.getElementById('scroll-dark-bg')).opacity),
  }));
  expect(atAbout.darkActive).toBe(false);
  expect(atAbout.darkOpacity).toBeLessThan(0.05);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);

  const backTop = await page.evaluate(() => ({
    darkActive: document.documentElement.classList.contains('scroll-dark-active'),
    darkOpacity: Number(getComputedStyle(document.getElementById('scroll-dark-bg')).opacity),
  }));
  expect(backTop.darkActive).toBe(true);
  expect(backTop.darkOpacity).toBeGreaterThan(0.9);
});

test('respects prefers-reduced-motion: reduce with static light ground and unpinned About section', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);

  const state = await page.evaluate(() => ({
    darkDisplay: getComputedStyle(document.getElementById('scroll-dark-bg')).display,
    pinPosition: getComputedStyle(document.querySelector('.about-pin-stage')).position,
    principleOpacities: Array.from(document.querySelectorAll('.principle-item')).map(
      (el) => getComputedStyle(el).opacity,
    ),
  }));
  expect(state.darkDisplay).toBe('none');
  expect(state.pinPosition).toBe('static');
  expect(state.principleOpacities.every((o) => o === '1')).toBe(true);
});

test('passes axe-core accessibility audit with zero critical or serious violations', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);

  const results = await new AxeBuilder({ page }).analyze();
  const severe = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious',
  );
  expect(
    severe,
    `Severe a11y violations: ${severe.map((v) => `${v.id}: ${v.help}`).join(' | ')}`,
  ).toEqual([]);
});

test('validates internal anchor targets, safe external links, and base-path favicon', async ({
  page,
}) => {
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

  const iconHref = await page.locator('link[rel="icon"]').getAttribute('href');
  expect(iconHref).toBeTruthy();
  const iconRes = await page.request.get(iconHref);
  expect(iconRes.status()).toBe(200);
});
