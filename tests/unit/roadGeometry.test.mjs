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

function parseSegments(pathData) {
  const tokenRe = /([MC])\s*([^MC]+)/g;
  const segments = [];
  let current = null;
  let match;
  while ((match = tokenRe.exec(pathData)) !== null) {
    const cmd = match[1];
    const nums = extractNumbers(match[2]);
    if (cmd === 'M') {
      current = { x: nums[0], y: nums[1] };
    } else if (cmd === 'C') {
      const seg = {
        p0: current,
        c1: { x: nums[0], y: nums[1] },
        c2: { x: nums[2], y: nums[3] },
        p1: { x: nums[4], y: nums[5] },
      };
      segments.push(seg);
      current = seg.p1;
    }
  }
  return segments;
}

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

    // 7. True mathematical C1 continuity at every shared interior anchor
    const segments = parseSegments(geom.centerlinePath);
    assert.equal(segments.length, STAGE_ORDER.length - 1);
    const EPS = 1e-6;
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      // Control points strictly stay within [p0.y, p1.y] (no Y overshoot)
      assert.ok(s.c1.y >= s.p0.y && s.c1.y <= s.p1.y, `c1.y=${s.c1.y} outside [${s.p0.y}, ${s.p1.y}]`);
      assert.ok(s.c2.y >= s.p0.y && s.c2.y <= s.p1.y, `c2.y=${s.c2.y} outside [${s.p0.y}, ${s.p1.y}]`);
      assert.ok(s.c1.y < s.c2.y, `Control points crossed: c1.y=${s.c1.y} >= c2.y=${s.c2.y}`);

      if (i > 0) {
        const prev = segments[i - 1];
        // Shared anchor coincidence (C0)
        assert.equal(prev.p1.x, s.p0.x);
        assert.equal(prev.p1.y, s.p0.y);
        // Incoming derivative B'_{i-1}(1) = 3 * (p1 - c2)
        const inDx = 3 * (prev.p1.x - prev.c2.x);
        const inDy = 3 * (prev.p1.y - prev.c2.y);
        // Outgoing derivative B'_i(0) = 3 * (c1 - p0)
        const outDx = 3 * (s.c1.x - s.p0.x);
        const outDy = 3 * (s.c1.y - s.p0.y);
        assert.ok(Math.abs(inDx - outDx) <= EPS, `X derivative mismatch at anchor ${i}: ${inDx} vs ${outDx}`);
        assert.ok(Math.abs(inDy - outDy) <= EPS, `Y derivative mismatch at anchor ${i}: ${inDy} vs ${outDy}`);
        // Confirm vertical tangent
        assert.ok(Math.abs(inDx) <= EPS && Math.abs(outDx) <= EPS);
      }
    }

    // Also verify curve tension bounded safely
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
