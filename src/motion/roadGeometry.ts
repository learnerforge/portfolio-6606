/**
 * Continuous responsive road geometry engine for portfolio-6606.
 * Pure TypeScript, zero external dependencies, deterministic output.
 * Compatible with future GSAP MotionPathPlugin & ScrollTrigger integration.
 */

export type RoadViewportClass =
  | 'desktop'
  | 'laptop'
  | 'tablet'
  | 'mobile-landscape'
  | 'mobile-portrait';

export type RoadAnchorId =
  | 'hero'
  | 'about'
  | 'featured-work'
  | 'lab-builds'
  | 'collaborations'
  | 'capabilities'
  | 'contact';

export interface RoadAnchorInput {
  readonly id: RoadAnchorId;
  /** Vertical position in pixels relative to the journey container top. */
  readonly y: number;
}

export interface RoadConfig {
  readonly viewportWidth: number;
  readonly totalHeight: number;
  /** Optional measured DOM anchors; deterministic defaults used if omitted. */
  readonly anchors?: readonly RoadAnchorInput[];
}

export interface RoadViewportProfile {
  readonly viewportClass: RoadViewportClass;
  readonly roadWidth: number;
  readonly horizontalMargin: number;
  readonly curveTension: number;
  /** Normalized X positions [0..1] for each stage anchor. */
  readonly anchorXRatios: Readonly<Record<RoadAnchorId, number>>;
}

export interface RoadPoint {
  readonly id: RoadAnchorId;
  readonly x: number;
  readonly y: number;
  /** Normalized vertical progress [0..1] from first to last anchor. */
  readonly progress: number;
}

export interface RoadGeometryResult {
  readonly viewportClass: RoadViewportClass;
  readonly viewBox: string;
  readonly width: number;
  readonly height: number;
  readonly roadWidth: number;
  /** Single continuous SVG path with strictly one `M` command. */
  readonly centerlinePath: string;
  readonly points: readonly RoadPoint[];
  readonly startBar: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };
  readonly finishBar: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number };
  readonly segmentCount: number;
}

export const STAGE_ORDER: readonly RoadAnchorId[] = [
  'hero',
  'about',
  'featured-work',
  'lab-builds',
  'collaborations',
  'capabilities',
  'contact',
];

const DEFAULT_Y_RATIOS: Readonly<Record<RoadAnchorId, number>> = {
  hero: 0.04,
  about: 0.19,
  'featured-work': 0.36,
  'lab-builds': 0.56,
  collaborations: 0.72,
  capabilities: 0.85,
  contact: 0.96,
};

export function classifyViewport(viewportWidth: number): RoadViewportClass {
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) {
    throw new RangeError(`viewportWidth must be a finite positive number, received ${viewportWidth}`);
  }
  if (viewportWidth >= 1366) return 'desktop';
  if (viewportWidth >= 1024) return 'laptop';
  if (viewportWidth >= 768) return 'tablet';
  if (viewportWidth >= 600) return 'mobile-landscape';
  return 'mobile-portrait';
}

export function getViewportProfile(viewportWidth: number): RoadViewportProfile {
  const viewportClass = classifyViewport(viewportWidth);

  switch (viewportClass) {
    case 'desktop':
      return {
        viewportClass,
        roadWidth: 44,
        horizontalMargin: 72,
        curveTension: 0.48,
        anchorXRatios: {
          hero: 0.16,
          about: 0.84,
          'featured-work': 0.14,
          'lab-builds': 0.86,
          collaborations: 0.20,
          capabilities: 0.78,
          contact: 0.50,
        },
      };
    case 'laptop':
      return {
        viewportClass,
        roadWidth: 40,
        horizontalMargin: 60,
        curveTension: 0.46,
        anchorXRatios: {
          hero: 0.15,
          about: 0.85,
          'featured-work': 0.13,
          'lab-builds': 0.87,
          collaborations: 0.19,
          capabilities: 0.80,
          contact: 0.50,
        },
      };
    case 'tablet':
      return {
        viewportClass,
        roadWidth: 32,
        horizontalMargin: 44,
        curveTension: 0.42,
        anchorXRatios: {
          hero: 0.12,
          about: 0.88,
          'featured-work': 0.11,
          'lab-builds': 0.89,
          collaborations: 0.15,
          capabilities: 0.85,
          contact: 0.50,
        },
      };
    case 'mobile-landscape':
      return {
        viewportClass,
        roadWidth: 22,
        horizontalMargin: 28,
        curveTension: 0.36,
        anchorXRatios: {
          hero: 0.08,
          about: 0.12,
          'featured-work': 0.07,
          'lab-builds': 0.12,
          collaborations: 0.08,
          capabilities: 0.10,
          contact: 0.08,
        },
      };
    case 'mobile-portrait':
      return {
        viewportClass,
        roadWidth: 16,
        horizontalMargin: 18,
        curveTension: 0.32,
        anchorXRatios: {
          hero: 0.06,
          about: 0.09,
          'featured-work': 0.06,
          'lab-builds': 0.09,
          collaborations: 0.06,
          capabilities: 0.08,
          contact: 0.06,
        },
      };
  }
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function resolveAnchors(
  totalHeight: number,
  provided?: readonly RoadAnchorInput[],
): readonly RoadAnchorInput[] {
  if (!provided || provided.length === 0) {
    return STAGE_ORDER.map((id) => ({
      id,
      y: round1(DEFAULT_Y_RATIOS[id] * totalHeight),
    }));
  }

  for (let i = 0; i < provided.length; i++) {
    const a = provided[i];
    if (!Number.isFinite(a.y) || a.y < 0 || a.y > totalHeight) {
      throw new RangeError(`Anchor "${a.id}" y=${a.y} is outside [0, ${totalHeight}]`);
    }
    if (i > 0 && a.y <= provided[i - 1].y) {
      throw new RangeError(
        `Anchors must be strictly monotonic in Y: "${a.id}" (${a.y}) <= "${provided[i - 1].id}" (${provided[i - 1].y})`,
      );
    }
  }

  return provided;
}

/**
 * Generates one deterministic, C1-continuous SVG centerline path with strictly one `M` command.
 * All cubic Bézier control points share vertical entry/exit tangents (`dx = 0`), preventing
 * abrupt kinks and keeping GSAP MotionPathPlugin `autoRotate` smooth in both scroll directions.
 */
export function buildRoadGeometry(config: RoadConfig): RoadGeometryResult {
  const { viewportWidth, totalHeight, anchors } = config;

  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) {
    throw new RangeError(`viewportWidth must be finite and > 0, received ${viewportWidth}`);
  }
  if (!Number.isFinite(totalHeight) || totalHeight <= 0) {
    throw new RangeError(`totalHeight must be finite and > 0, received ${totalHeight}`);
  }

  const profile = getViewportProfile(viewportWidth);
  const resolved = resolveAnchors(totalHeight, anchors);
  const minX = Math.min(profile.horizontalMargin, viewportWidth * 0.25);
  const maxX = Math.max(minX, viewportWidth - minX);

  const yStart = resolved[0].y;
  const yEnd = resolved[resolved.length - 1].y;
  const ySpan = Math.max(1, yEnd - yStart);

  const points: RoadPoint[] = resolved.map((anchor) => {
    const ratio = profile.anchorXRatios[anchor.id];
    const x = round1(clamp(ratio * viewportWidth, minX, maxX));
    const y = round1(anchor.y);
    const progress = round1(((y - yStart) / ySpan) * 1000) / 1000;
    return { id: anchor.id, x, y, progress };
  });

  // Shared handle magnitude per anchor guarantees exact C1 continuity:
  // incoming B'_{i-1}(1) = 3 * (P_i - C_{i-1,2}) = (0, 3 * h_i)
  // outgoing B'_i(0)     = 3 * (C_{i,1} - P_i)   = (0, 3 * h_i)
  const handles: number[] = points.map((pt, i) => {
    const prevSpan = i > 0 ? pt.y - points[i - 1].y : Number.POSITIVE_INFINITY;
    const nextSpan = i < points.length - 1 ? points[i + 1].y - pt.y : Number.POSITIVE_INFINITY;
    const minAdjacentSpan = Math.min(prevSpan, nextSpan);
    return round1(minAdjacentSpan * profile.curveTension);
  });

  // Single M command followed strictly by C1-continuous cubic Bézier C segments.
  const commands: string[] = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const c1y = round1(curr.y + handles[i]);
    const c2y = round1(next.y - handles[i + 1]);
    commands.push(`C ${curr.x} ${c1y}, ${next.x} ${c2y}, ${next.x} ${next.y}`);
  }

  const halfBar = round1(profile.roadWidth * 0.65);
  const first = points[0];
  const last = points[points.length - 1];

  return {
    viewportClass: profile.viewportClass,
    viewBox: `0 0 ${round1(viewportWidth)} ${round1(totalHeight)}`,
    width: round1(viewportWidth),
    height: round1(totalHeight),
    roadWidth: profile.roadWidth,
    centerlinePath: commands.join(' '),
    points,
    startBar: {
      x1: round1(clamp(first.x - halfBar, 0, viewportWidth)),
      y1: first.y,
      x2: round1(clamp(first.x + halfBar, 0, viewportWidth)),
      y2: first.y,
    },
    finishBar: {
      x1: round1(clamp(last.x - halfBar, 0, viewportWidth)),
      y1: last.y,
      x2: round1(clamp(last.x + halfBar, 0, viewportWidth)),
      y2: last.y,
    },
    segmentCount: points.length - 1,
  };
}
