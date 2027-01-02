import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAR_STATES,
  computeWheelAngleDeg,
  getCarStateForProgress,
} from '../../src/motion/carStates.ts';

test('defines all 10 required car states with bounded transform targets', () => {
  const expected = new Set([
    'idle',
    'ignition',
    'acceleration',
    'braking',
    'turning',
    'cornering',
    'drifting',
    'gear-shifting',
    'pit-stop',
    'final-lap',
  ]);
  const actual = new Set(CAR_STATES.map((s) => s.id));
  assert.deepEqual(actual, expected);
  assert.equal(CAR_STATES.length, 10);

  for (const s of CAR_STATES) {
    assert.ok(s.pitchDeg >= -2 && s.pitchDeg <= 2, `pitch out of range on ${s.id}`);
    assert.ok(s.slipDeg >= -8 && s.slipDeg <= 8, `slip out of range on ${s.id}`);
    assert.ok(s.exhaustOpacity >= 0 && s.exhaustOpacity <= 1);
    assert.ok(s.brakeOpacity >= 0 && s.brakeOpacity <= 1);
  }
});

test('maps normalized scroll progress deterministically across states', () => {
  assert.equal(getCarStateForProgress(0).id, 'idle');
  assert.equal(getCarStateForProgress(0.08).id, 'acceleration');
  assert.equal(getCarStateForProgress(0.2).id, 'turning');
  assert.equal(getCarStateForProgress(0.32).id, 'braking');
  assert.equal(getCarStateForProgress(0.42).id, 'cornering');
  assert.equal(getCarStateForProgress(0.53).id, 'gear-shifting');
  assert.equal(getCarStateForProgress(0.62).id, 'drifting');
  assert.equal(getCarStateForProgress(0.76).id, 'pit-stop');
  assert.equal(getCarStateForProgress(0.95).id, 'final-lap');
  assert.equal(getCarStateForProgress(-0.5).id, 'idle');
  assert.equal(getCarStateForProgress(2.0).id, 'final-lap');
});

test('couples wheel rotation monotonically and reversibly to arc length', () => {
  const a0 = computeWheelAngleDeg(0);
  const a5 = computeWheelAngleDeg(0.5);
  const a1 = computeWheelAngleDeg(1);
  assert.equal(a0, 0);
  assert.ok(a5 > a0 && a1 > a5);
  assert.equal(Math.round(a1 * 100), Math.round(a5 * 200));
  assert.equal(computeWheelAngleDeg(NaN), 0);
  assert.equal(computeWheelAngleDeg(0.5, 1000, 0), 0);
});
