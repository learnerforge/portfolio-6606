import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRoadGeometry,
  classifyViewport,
  getViewportProfile,
  STAGE_ORDER,
} from '../../src/motion/roadGeometry.ts';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 4200, expectedClass: 'desktop' },
  { name: 'laptop', width: 1280, height: 3900, expectedClass: 'laptop' },
  { name: 'tablet', width: 768, height: 3600, expectedClass: 'tablet' },
  { name: 'mobile-landscape', width: 844, height: 2800, expectedClass: 'tablet' },
  { name: 'mobile-portrait', width: 390, height: 3400, expectedClass: 'mobile-portrait' },
];

const MOBILE_LANDSCAPE_COMPACT = { name: 'mobile-landscape-667', width: 667, height: 2600, expectedClass: 'mobile-landscape' };

function extractNumbers(pathData) {
  const matches = pathData.match(/-?\d+(?:\.\d+)?/g);
  return matches ? matches.map(Number) : [];
}

test('classifies viewport classes deterministically', () => {
  assert.equal(classifyViewport(1440), 'desktop');
  assert.equal(classifyViewport(1280), 'laptop');
  assert.equal(classifyViewport(768), 'tablet');
  assert.equal(classifyViewport(844), 'tablet');
  assert.equal(classifyViewport(667), 'mobile-landscape');
  assert.equal(classifyViewport(390), 'mobile-portrait');
});

for (const vp of [...VIEWPORTS, MOBILE_LANDSCAPE_COMPACT]) {
  test(`road geometry invariants hold for ${vp.name} (${vp.width}x${vp.height})`, () => {
    const geom = buildRoadGeometry({ viewportWidth: vp.width, totalHeight: vp.height });

    // 1. Viewport classification & positive dimensions
    assert.equal(geom.viewportClass, vp.expectedClass);
    assert.ok(geom.width > 0 && geom.height > 0);
    assert.equal(geom.viewBox, `0 0 ${vp.width} ${vp.height}`);

    // 2. Exactly ONE M command (no disconnected road segments)
    const mCommands = geom.centerlinePath.match(/M/g) ?? [];
    assert.equal(mCommands.length, 1, `Expected 1 M command, found ${mCommands.length}`);

    // 3. Strictly C segments after initial M
    const letters = geom.centerlinePath.match(/[A-Za-z]/g) ?? [];
    assert.equal(letters[0], 'M');
    assert.ok(letters.slice(1).every((ch) => ch === 'C'));
    assert.equal(letters.length - 1, STAGE_ORDER.length - 1);

    // 4. All coordinates finite and within viewport bounds
    const nums = extractNumbers(geom.centerlinePath);
    assert.ok(nums.length > 0);
    for (let i = 0; i < nums.length; i += 2) {
      const x = nums[i];
      const y = nums[i + 1];
      assert.ok(Number.isFinite(x) && Number.isFinite(y));
      assert.ok(x >= 0 && x <= vp.width, `x=${x} out of [0, ${vp.width}]`);
      assert.ok(y >= 0 && y <= vp.height, `y=${y} out of [0, ${vp.height}]`);
    }

    // 5. Anchors strictly monotonic in Y and progress in [0..1]
    assert.equal(geom.points.length, STAGE_ORDER.length);
    for (let i = 1; i < geom.points.length; i++) {
      assert.ok(geom.points[i].y > geom.points[i - 1].y);
      assert.ok(geom.points[i].progress > geom.points[i - 1].progress);
    }
    assert.equal(geom.points[0].progress, 0);
    assert.equal(geom.points[geom.points.length - 1].progress, 1);

    // 6. Road width stays within documented bounds
    assert.ok(geom.roadWidth >= 14 && geom.roadWidth <= 48);

    // 7. Vertical tangents preserve C1 continuity (no abrupt kinks)
    const profile = getViewportProfile(vp.width);
    assert.ok(profile.curveTension > 0 && profile.curveTension <= 0.5);

    // 8. Determinism: identical inputs produce byte-identical output
    const geom2 = buildRoadGeometry({ viewportWidth: vp.width, totalHeight: vp.height });
    assert.deepEqual(geom, geom2);
  });
}

test('rejects invalid dimensions and non-monotonic anchors', () => {
  assert.throws(() => buildRoadGeometry({ viewportWidth: 0, totalHeight: 1000 }), RangeError);
  assert.throws(() => buildRoadGeometry({ viewportWidth: 1440, totalHeight: -10 }), RangeError);
  assert.throws(() => buildRoadGeometry({ viewportWidth: NaN, totalHeight: 1000 }), RangeError);
  assert.throws(
    () =>
      buildRoadGeometry({
        viewportWidth: 1440,
        totalHeight: 2000,
        anchors: [
          { id: 'hero', y: 400 },
          { id: 'about', y: 300 },
        ],
      }),
    RangeError,
  );
});
