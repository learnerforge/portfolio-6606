import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import {
  buildRoadGeometry,
  STAGE_ORDER,
  type RoadAnchorId,
  type RoadAnchorInput,
} from './roadGeometry';
import { computeWheelAngleDeg, getCarStateForProgress } from './carStates';
import { applyReducedMotionState } from './reducedMotion';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function measureDomAnchors(wrapper: HTMLElement): readonly RoadAnchorInput[] {
  const wrapperRect = wrapper.getBoundingClientRect();
  const anchors: RoadAnchorInput[] = [];
  let lastY = -1;

  for (const id of STAGE_ORDER) {
    const el = wrapper.querySelector<HTMLElement>(`[data-road-anchor="${id}"]`);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    let y =
      id === 'hero'
        ? Math.max(48, rect.top - wrapperRect.top + Math.min(rect.height * 0.16, 130))
        : Math.max(48, rect.top - wrapperRect.top + Math.min(rect.height * 0.25, 110));
    if (y <= lastY) y = lastY + 12;
    anchors.push({ id: id as RoadAnchorId, y });
    lastY = y;
  }

  return anchors;
}

function syncRoadSvg(wrapper: HTMLElement): {
  centerline: SVGPathElement;
  roadLength: number;
} | null {
  const svg = document.getElementById('master-road-svg') as SVGSVGElement | null;
  const surface = document.getElementById('road-edge-surface') as SVGPathElement | null;
  const centerline = document.getElementById('road-centerline') as SVGPathElement | null;
  if (!svg || !surface || !centerline) return null;

  const width = Math.max(320, wrapper.clientWidth);
  const height = Math.max(600, wrapper.scrollHeight);
  const anchors = measureDomAnchors(wrapper);
  const road = buildRoadGeometry({ viewportWidth: width, totalHeight: height, anchors });

  svg.setAttribute('viewBox', road.viewBox);
  svg.setAttribute('width', String(road.width));
  svg.setAttribute('height', String(road.height));
  surface.setAttribute('d', road.centerlinePath);
  surface.setAttribute('stroke-width', String(road.roadWidth));
  centerline.setAttribute('d', road.centerlinePath);

  const root = svg.closest('[data-road-root]');
  if (root) root.setAttribute('data-viewport-class', road.viewportClass);

  const startBar = svg.querySelector('.road-start-bar');
  if (startBar) {
    startBar.setAttribute('x1', String(road.startBar.x1));
    startBar.setAttribute('y1', String(road.startBar.y1));
    startBar.setAttribute('x2', String(road.startBar.x2));
    startBar.setAttribute('y2', String(road.startBar.y2));
  }

  const finishBar = svg.querySelector('.road-finish-bar');
  if (finishBar) {
    finishBar.setAttribute('x1', String(road.finishBar.x1));
    finishBar.setAttribute('y1', String(road.finishBar.y1));
    finishBar.setAttribute('x2', String(road.finishBar.x2));
    finishBar.setAttribute('y2', String(road.finishBar.y2));
  }

  for (const pt of road.points) {
    const dot = svg.querySelector(`[data-road-anchor="${pt.id}"]`);
    if (dot) {
      dot.setAttribute('cx', String(pt.x));
      dot.setAttribute('cy', String(pt.y));
      dot.setAttribute('data-road-progress', String(pt.progress));
    }
  }

  // Force SVG geometry flush before callers invoke getTotalLength() / getPointAtLength().
  void svg.getBoundingClientRect();
  return { centerline, roadLength: centerline.getTotalLength() };
}

/**
 * Places #journey-car accurately onto #road-centerline at normalized progress p in [0, 1]
 * using the road's exact 1:1 coordinate system and tangent direction.
 */
function placeCarOnRoad(
  carWrapper: HTMLElement,
  centerline: SVGPathElement,
  roadLength: number,
  progress: number,
  extraSlipDeg = 0,
): void {
  const p = Math.min(Math.max(Number.isFinite(progress) ? progress : 0, 0), 1);
  const dist = p * roadLength;
  const eps = Math.min(6, Math.max(1, roadLength * 0.002));
  const pt = centerline.getPointAtLength(dist);
  const prev = centerline.getPointAtLength(Math.max(0, dist - eps));
  const next = centerline.getPointAtLength(Math.min(roadLength, dist + eps));
  const tangentDeg = (Math.atan2(next.y - prev.y, next.x - prev.x) * 180) / Math.PI;

  // Align mid-wheelbase (50%) and bottom tire contact line (y=118/140 => 84.3%) onto the road point.
  gsap.set(carWrapper, {
    x: pt.x,
    y: pt.y,
    xPercent: -50,
    yPercent: -50,
    rotation: tangentDeg + extraSlipDeg,
    transformOrigin: '50% 50%',
  });
}

export function initPortfolioMotion(): () => void {
  const wrapper = document.querySelector<HTMLElement>('.journey-wrapper');
  const carWrapper = document.getElementById('journey-car');
  if (!wrapper || !carWrapper) return () => {};

  const mm = gsap.matchMedia();

  // Reduced-motion branch: stationary car clearly parked on the road at anchor 0.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const synced = syncRoadSvg(wrapper);
    carWrapper.setAttribute('data-road-progress', '0');
    if (synced) {
      placeCarOnRoad(carWrapper, synced.centerline, synced.roadLength, 0, 0);
    }
    applyReducedMotionState();

    let rafId = requestAnimationFrame(() => {
      const updated = syncRoadSvg(wrapper);
      if (updated) {
        placeCarOnRoad(carWrapper, updated.centerline, updated.roadLength, 0, 0);
      }
    });

    return () => cancelAnimationFrame(rafId);
  });

  // Active motion branch: actual car drives along #road-centerline via native scroll.
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    let synced = syncRoadSvg(wrapper);
    const carRoot = document.getElementById('master-car');
    const carBody = document.getElementById('car-body');
    const wheelRear = document.getElementById('car-wheel-rear');
    const wheelFront = document.getElementById('car-wheel-front');
    const exhaust = document.getElementById('car-exhaust');
    const brake = document.getElementById('car-brake');

    const allowDrift = () => window.matchMedia('(min-width: 1024px)').matches;

    // Initial placement strictly on #road-centerline at progress 0.
    if (synced) {
      placeCarOnRoad(carWrapper, synced.centerline, synced.roadLength, 0, 0);
    }

    // One-shot damped ignition micro-cue on initial load (never loops).
    if (carBody && exhaust && brake) {
      carRoot?.setAttribute('data-car-state', 'ignition');
      const ig = gsap.timeline({
        onComplete: () => {
          if (window.scrollY < 4) {
            carRoot?.setAttribute('data-car-state', 'idle');
          }
        },
      });
      ig.to(carBody, { y: -1.1, duration: 0.14, ease: 'power2.out' })
        .to(carBody, { y: 0.7, duration: 0.14, ease: 'power1.inOut' })
        .to(carBody, { y: 0, duration: 0.28, ease: 'power2.out' })
        .fromTo(
          exhaust,
          { opacity: 0 },
          { opacity: 0.55, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' },
          0,
        );
    }

    const applyProgress = (p: number) => {
      if (!synced) return;
      const state = getCarStateForProgress(p);
      carRoot?.setAttribute('data-car-state', state.id);
      carWrapper.setAttribute('data-road-progress', p.toFixed(4));

      const slip = allowDrift() ? state.slipDeg : 0;
      placeCarOnRoad(carWrapper, synced.centerline, synced.roadLength, p, slip);

      const wheelDeg = computeWheelAngleDeg(p, synced.roadLength, 33.5);
      if (wheelRear) {
        gsap.set(wheelRear, { rotation: wheelDeg, svgOrigin: '97 84.5' });
      }
      if (wheelFront) {
        gsap.set(wheelFront, { rotation: wheelDeg, svgOrigin: '301 84.5' });
      }
      if (carBody) {
        gsap.set(carBody, {
          rotation: state.pitchDeg,
          svgOrigin: '199 84.5',
        });
      }
      if (exhaust) {
        gsap.set(exhaust, { opacity: state.exhaustOpacity });
      }
      if (brake) {
        gsap.set(brake, { opacity: state.brakeOpacity });
      }
    };

    // Single bidirectional ScrollTrigger driving actual car along #road-centerline.
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => applyProgress(self.progress),
    });

    // Sync immediately for non-zero initial scroll positions.
    applyProgress(st.progress);

    // Debounced resize sync keeping DOM anchors, road SVG, and car locked together.
    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        synced = syncRoadSvg(wrapper);
        ScrollTrigger.refresh();
        applyProgress(st.progress);
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      st.kill();
    };
  });

  return () => mm.revert();
}
