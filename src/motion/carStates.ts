/**
 * Pure TypeScript finite state definitions for the 10 master car states.
 * Zero external dependencies — fully unit-testable under Node.
 */

export type CarStateId =
  | 'idle'
  | 'ignition'
  | 'acceleration'
  | 'braking'
  | 'turning'
  | 'cornering'
  | 'drifting'
  | 'gear-shifting'
  | 'pit-stop'
  | 'final-lap';

export interface CarStateParams {
  readonly id: CarStateId;
  /** Normalized scroll range [start, end] where state activates (ignition is load-only). */
  readonly range: readonly [number, number];
  /** Bounded chassis pitch angle in degrees (+ = nose dive, - = nose lift). */
  readonly pitchDeg: number;
  /** Subtle rear slip-angle offset in degrees (desktop only). */
  readonly slipDeg: number;
  /** Exhaust speed-stroke opacity [0..1]. */
  readonly exhaustOpacity: number;
  /** Minimal brake tail-tick opacity [0..1]. */
  readonly brakeOpacity: number;
}

export const CAR_STATES: readonly CarStateParams[] = [
  { id: 'idle', range: [0, 0.02], pitchDeg: 0, slipDeg: 0, exhaustOpacity: 0, brakeOpacity: 0.25 },
  { id: 'ignition', range: [0, 0], pitchDeg: -0.4, slipDeg: 0, exhaustOpacity: 0.55, brakeOpacity: 0.35 },
  { id: 'acceleration', range: [0.02, 0.14], pitchDeg: -1.1, slipDeg: 0, exhaustOpacity: 0.4, brakeOpacity: 0.1 },
  { id: 'turning', range: [0.14, 0.28], pitchDeg: -0.3, slipDeg: 0.8, exhaustOpacity: 0.22, brakeOpacity: 0.15 },
  { id: 'braking', range: [0.28, 0.36], pitchDeg: 1.3, slipDeg: 0, exhaustOpacity: 0, brakeOpacity: 0.95 },
  { id: 'cornering', range: [0.36, 0.5], pitchDeg: 0.2, slipDeg: 1.2, exhaustOpacity: 0.2, brakeOpacity: 0.25 },
  { id: 'gear-shifting', range: [0.5, 0.56], pitchDeg: 0.6, slipDeg: 0, exhaustOpacity: 0.5, brakeOpacity: 0.1 },
  { id: 'drifting', range: [0.56, 0.69], pitchDeg: 0.1, slipDeg: 5.0, exhaustOpacity: 0.45, brakeOpacity: 0.3 },
  { id: 'pit-stop', range: [0.69, 0.83], pitchDeg: 0, slipDeg: 0, exhaustOpacity: 0, brakeOpacity: 0.85 },
  { id: 'final-lap', range: [0.83, 1.0], pitchDeg: 0.8, slipDeg: 0, exhaustOpacity: 0.18, brakeOpacity: 0.55 },
];

export const SCROLL_STATE_SEQUENCE: readonly CarStateParams[] = CAR_STATES.filter(
  (s) => s.id !== 'ignition',
);

export function getCarStateForProgress(progress: number): CarStateParams {
  const p = Math.min(Math.max(Number.isFinite(progress) ? progress : 0, 0), 1);
  for (let i = SCROLL_STATE_SEQUENCE.length - 1; i >= 0; i--) {
    const s = SCROLL_STATE_SEQUENCE[i];
    if (p >= s.range[0]) return s;
  }
  return CAR_STATES[0];
}

/**
 * Computes wheel rotation angle in degrees coupled monotonically to road arc length.
 * theta(p) = (p * roadLength / wheelRadius) * (180 / PI)
 */
export function computeWheelAngleDeg(
  progress: number,
  roadLengthPx = 3200,
  wheelRadiusPx = 33.5,
): number {
  if (!Number.isFinite(progress) || !Number.isFinite(roadLengthPx) || !Number.isFinite(wheelRadiusPx)) {
    return 0;
  }
  if (wheelRadiusPx <= 0 || roadLengthPx <= 0) return 0;
  return (progress * roadLengthPx * 180) / (wheelRadiusPx * Math.PI);
}
