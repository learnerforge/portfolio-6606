/**
 * Static resting state fallback for users with prefers-reduced-motion: reduce.
 * Ensures full continuous road visibility, stationary car parked on the road at
 * the hero starting grid, and zero active loops or scrubs.
 */
export function applyReducedMotionState(): void {
  const carRoot = document.getElementById('master-car');
  if (carRoot) {
    carRoot.setAttribute('data-car-state', 'idle');
  }

  const exhaust = document.getElementById('car-exhaust');
  if (exhaust) {
    exhaust.style.opacity = '0';
  }

  const brake = document.getElementById('car-brake');
  if (brake) {
    brake.style.opacity = '0.35';
  }

  const centerline = document.getElementById('road-centerline') as SVGPathElement | null;
  if (centerline) {
    centerline.style.strokeDashoffset = '0';
  }
}
