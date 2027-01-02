import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 800 },
];

const SHOT_DIR = process.env.CAR_SHOT_DIR || '';

async function measureCarToRoadDistance(page) {
  return page.evaluate(() => {
    const car = document.getElementById('journey-car');
    const centerline = document.getElementById('road-centerline');
    const wrapper = document.querySelector('.journey-wrapper');
    if (!car || !centerline || !wrapper) return null;

    const p = Number(car.getAttribute('data-road-progress') ?? '0');
    const totalLen = centerline.getTotalLength();
    const pt = centerline.getPointAtLength(p * totalLen);

    const wRect = wrapper.getBoundingClientRect();
    const cRect = car.getBoundingClientRect();
    const carCenterX = cRect.left + cRect.width / 2 - wRect.left;
    const carCenterY = cRect.top + cRect.height / 2 - wRect.top;

    // Distance between rotated car visual center and road centerline sample
    const dist = Math.hypot(carCenterX - pt.x, carCenterY - pt.y);
    return {
      progress: p,
      carCenterX: Math.round(carCenterX),
      carCenterY: Math.round(carCenterY),
      roadX: Math.round(pt.x),
      roadY: Math.round(pt.y),
      distancePx: Math.round(dist * 10) / 10,
      carWidth: Math.round(cRect.width),
    };
  });
}

for (const vp of VIEWPORTS) {
  test(`car drives on road with zero overflow and zero errors on ${vp.name} (${vp.width}x${vp.height})`, async ({
    page,
  }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));

    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('./', { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);

    // 1. Zero horizontal overflow
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

    // 2. Exactly ONE production car instance; decorative pacer dot removed
    await expect(page.locator('#master-car')).toHaveCount(1);
    await expect(page.locator('#journey-car')).toBeVisible();
    await expect(page.locator('#road-pacer')).toHaveCount(0);

    // 3. Single continuous M path on #road-centerline
    const dAttr = await page.locator('#road-centerline').getAttribute('d');
    expect(dAttr).toBeTruthy();
    expect((dAttr?.match(/M/g) ?? []).length).toBe(1);

    // 4. All 9 canonical master-car groups present
    for (const id of [
      'master-car',
      'car-body',
      'car-nose',
      'car-cockpit',
      'car-underbody',
      'car-exhaust',
      'car-wheel-front',
      'car-wheel-rear',
      'car-brake',
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    // 5. Verify actual car stays locked on road at top, middle, and bottom scroll
    const topPos = await measureCarToRoadDistance(page);
    expect(topPos).not.toBeNull();
    expect(topPos.distancePx).toBeLessThanOrEqual(topPos.carWidth);

    if (SHOT_DIR) {
      fs.mkdirSync(SHOT_DIR, { recursive: true });
      await page.screenshot({ path: path.join(SHOT_DIR, `${vp.name}_top.png`) });
    }

    const maxScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight,
    );
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(maxScroll * 0.45));
    await page.waitForTimeout(250);
    const midPos = await measureCarToRoadDistance(page);
    expect(midPos.carCenterY).toBeGreaterThan(topPos.carCenterY + 300);
    expect(midPos.distancePx).toBeLessThanOrEqual(midPos.carWidth);

    if (SHOT_DIR) {
      await page.screenshot({ path: path.join(SHOT_DIR, `${vp.name}_mid.png`) });
    }

    await page.evaluate((y) => window.scrollTo(0, y), maxScroll);
    await page.waitForTimeout(250);
    const botPos = await measureCarToRoadDistance(page);
    expect(botPos.carCenterY).toBeGreaterThan(midPos.carCenterY + 300);
    expect(botPos.distancePx).toBeLessThanOrEqual(botPos.carWidth);

    if (SHOT_DIR) {
      await page.screenshot({ path: path.join(SHOT_DIR, `${vp.name}_bottom.png`) });
    }

    expect(errors, `Console/page errors: ${errors.join('; ')}`).toEqual([]);
  });
}

test('bidirectional scroll moves actual car, updates states, and spins wheels reversibly', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  const initial = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
    wheelTransform: document.getElementById('car-wheel-front')?.getAttribute('transform') ?? '',
    y: document.getElementById('journey-car')?.getBoundingClientRect().top ?? 0,
  }));
  expect(initial.state).toBe('idle');

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);

  const bottom = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
    wheelTransform: document.getElementById('car-wheel-front')?.getAttribute('transform') ?? '',
    progress: Number(document.getElementById('journey-car')?.getAttribute('data-road-progress') ?? '0'),
  }));
  expect(bottom.state).toBe('final-lap');
  expect(bottom.progress).toBeGreaterThan(0.95);
  expect(bottom.wheelTransform).not.toBe(initial.wheelTransform);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const backTop = await page.evaluate(() => ({
    state: document.getElementById('master-car')?.getAttribute('data-car-state'),
    progress: Number(document.getElementById('journey-car')?.getAttribute('data-road-progress') ?? '1'),
  }));
  expect(backTop.state).toBe('idle');
  expect(backTop.progress).toBeLessThan(0.05);
});

test('respects prefers-reduced-motion: reduce with stationary car on road', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);

  await expect(page.locator('#journey-car')).toBeVisible();
  const topPos = await measureCarToRoadDistance(page);
  expect(topPos).not.toBeNull();
  expect(topPos.distancePx).toBeLessThanOrEqual(topPos.carWidth);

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
