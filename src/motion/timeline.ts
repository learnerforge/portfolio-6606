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
    // Anchor slightly below section top so the curve flows naturally past headings.
    let y = Math.max(24, rect.top - wrapperRect.top + Math.min(rect.height * 0.28, 120));
    if (y <= lastY) y = lastY + 12;
    anchors.push({ id: id as RoadAnchorId, y });
    lastY = y;
  }

  return anchors;
}

function syncRoadSvg(wrapper: HTMLElement): SVGPathElement | null {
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

  return centerline;
}

export function initPortfolioMotion(): () => void {
  const wrapper = document.querySelector<HTMLElement>('.journey-wrapper');
  if (!wrapper) return () => {};

  const mm = gsap.matchMedia();

  // Reduced-motion branch: calm complete static state, zero scrubs, zero loops.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    syncRoadSvg(wrapper);
    applyReducedMotionState();
  });

  // Active motion branch: native scroll only, bidirectional scrub, arc-length wheel spin.
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const centerline = syncRoadSvg(wrapper);
    const carRoot = document.getElementById('master-car');
    const carBody = document.getElementById('car-body');
    const wheelRear = document.getElementById('car-wheel-rear');
    const wheelFront = document.getElementById('car-wheel-front');
    const exhaust = document.getElementById('car-exhaust');
    const brake = document.getElementById('car-brake');
    const pacer = document.getElementById('road-pacer');

    const roadLength = centerline ? centerline.getTotalLength() : 3200;
    const allowDrift = window.matchMedia('(min-width: 1024px)').matches;

    // One-shot damped ignition cue on initial load (never loops).
    if (carBody && exhaust && brake) {
      carRoot?.setAttribute('data-car-state', 'ignition');
      const ig = gsap.timeline({
        onComplete: () => carRoot?.setAttribute('data-car-state', 'idle'),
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

    // MotionPath pacer tracking exact continuous C1 road curve.
    let pacerTween: gsap.core.Tween | null = null;
    if (pacer && centerline) {
      pacerTween = gsap.to(pacer, {
        ease: 'none',
        motionPath: {
          path: centerline,
          align: centerline,
          alignOrigin: [0.5, 0.5],
          autoRotate: false,
        },
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      });
    }

    // Master bidirectional ScrollTrigger driving wheels + all 10 car states.
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const state = getCarStateForProgress(p);
        carRoot?.setAttribute('data-car-state', state.id);

        const wheelDeg = computeWheelAngleDeg(p, roadLength, 33.5);
        if (wheelRear) {
          gsap.set(wheelRear, { rotation: wheelDeg, svgOrigin: '97 84.5' });
        }
        if (wheelFront) {
          gsap.set(wheelFront, { rotation: wheelDeg, svgOrigin: '301 84.5' });
        }
        if (carBody) {
          const slip = allowDrift ? state.slipDeg : 0;
          gsap.set(carBody, {
            rotation: state.pitchDeg + slip * 0.15,
            svgOrigin: '199 84.5',
          });
        }
        if (exhaust) {
          gsap.set(exhaust, { opacity: state.exhaustOpacity });
        }
        if (brake) {
          gsap.set(brake, { opacity: state.brakeOpacity });
        }
      },
    });

    // Debounced resize sync keeping DOM anchors and road SVG aligned.
    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        syncRoadSvg(wrapper);
        ScrollTrigger.refresh();
      }, 160);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      pacerTween?.kill();
      st.kill();
    };
  });

  return () => mm.revert();
}
