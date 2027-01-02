import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface HeroFanOptions {
  container: HTMLElement;
  imageUrls: string[];
  fallbackEl?: HTMLElement | null;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const hw = width * 0.5;
  const hh = height * 0.5;
  const r = Math.min(radius, hw, hh);
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function normalizeShapeUVs(geometry: THREE.ShapeGeometry, width: number, height: number): void {
  const pos = geometry.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + width * 0.5) / width;
    uv[i * 2 + 1] = (pos.getY(i) + height * 0.5) / height;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function initHeroGlassFan({ container, imageUrls, fallbackEl }: HeroFanOptions): () => void {
  if (!supportsWebGL()) return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const width = container.clientWidth || 560;
  const height = container.clientHeight || 420;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  // Cap pixel ratio at 2 for crisp rendering without GPU bloat
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.65;

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
  camera.position.set(0, 0.12, 6.2);

  // Subtle studio lighting matching the warm crimson-tinted neutral palette
  scene.add(new THREE.HemisphereLight(0xf7f5f4, 0xd8d1d0, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 1.45);
  key.position.set(4.5, 5.5, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x9e1b1b, 0.35);
  rim.position.set(-4.5, -1.5, 2.5);
  scene.add(rim);

  const fanGroup = new THREE.Group();
  fanGroup.rotation.y = -0.18;
  scene.add(fanGroup);

  const cardW = 1.92;
  const cardH = 1.44;
  const cardR = 0.12;
  const slabDepth = 0.042;

  const slabShape = createRoundedRectShape(cardW, cardH, cardR);
  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: slabDepth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 16,
  });
  slabGeo.translate(0, 0, -slabDepth * 0.5);

  const faceShape = createRoundedRectShape(cardW - 0.12, cardH - 0.12, cardR * 0.72);
  const faceGeo = new THREE.ShapeGeometry(faceShape, 16);
  normalizeShapeUVs(faceGeo, cardW - 0.12, cardH - 0.12);

  // Clean crisp edge-highlight perimeter lines
  const edgePts = slabShape.getPoints(64).map((p) => new THREE.Vector3(p.x, p.y, slabDepth * 0.5 + 0.01));
  const edgeGeoFront = new THREE.BufferGeometry().setFromPoints(edgePts);
  const edgeGeoBack = edgeGeoFront.clone();
  edgeGeoBack.translate(0, 0, -(slabDepth + 0.02));

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6dfdd,
    roughness: 0.18,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 0.92,
  });

  const edgeMatFront = new THREE.LineBasicMaterial({
    color: 0x9b908e,
    transparent: true,
    opacity: 0.55,
  });

  const edgeMatBack = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
  });

  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
  const cardGroups: THREE.Group[] = [];
  const disposableTextures: THREE.Texture[] = [];
  const disposableMats: THREE.Material[] = [];

  const count = imageUrls.length;
  const center = (count - 1) * 0.5;
  let loadedCount = 0;

  imageUrls.forEach((url, idx) => {
    const offset = idx - center;
    const pivot = new THREE.Group();
    pivot.position.set(offset * 0.62, -Math.abs(offset) * 0.08, offset * 0.34 - Math.abs(offset) * 0.12);
    pivot.rotation.set(0.03 * offset, -offset * 0.08, -offset * 0.14);

    const slab = new THREE.Mesh(slabGeo, glassMat);
    pivot.add(slab);

    const edgeF = new THREE.LineLoop(edgeGeoFront, edgeMatFront);
    const edgeB = new THREE.LineLoop(edgeGeoBack, edgeMatBack);
    pivot.add(edgeF, edgeB);

    const tex = loader.load(url, () => {
      loadedCount++;
      if (loadedCount === 1) {
        container.classList.add('is-webgl-ready');
        if (fallbackEl) fallbackEl.setAttribute('aria-hidden', 'true');
        renderer.render(scene, camera);
      }
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    disposableTextures.push(tex);

    const faceMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.24,
      metalness: 0.02,
    });
    disposableMats.push(faceMat);

    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.z = slabDepth * 0.5 + 0.011;
    pivot.add(face);

    fanGroup.add(pivot);
    cardGroups.push(pivot);
  });

  // Gentle pointer parallax
  let targetRx = 0;
  let targetRy = -0.18;
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    targetRy = -0.18 + nx * 0.32;
    targetRx = ny * 0.16;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 260;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (!running) renderer.render(scene, camera);
  };
  window.addEventListener('resize', onResize, { passive: true });

  // Pause rendering completely when off screen
  let running = true;
  let rafId = 0;
  let frameCount = 0;
  let sampleStart = performance.now();
  const win = window as unknown as { __heroFanStats?: { loaded: boolean; running: boolean; fps: number } };
  win.__heroFanStats = { loaded: true, running: true, fps: 0 };

  const clockStart = performance.now();
  const animate = (now: number) => {
    if (!running) return;
    rafId = requestAnimationFrame(animate);

    const t = (now - clockStart) * 0.001;
    fanGroup.rotation.x += (targetRx - fanGroup.rotation.x) * 0.06;
    fanGroup.rotation.y += (targetRy - fanGroup.rotation.y) * 0.06;
    fanGroup.position.y = Math.sin(t * 0.9) * 0.045;

    for (let i = 0; i < cardGroups.length; i++) {
      const offset = i - center;
      cardGroups[i].rotation.z = -offset * 0.145 + Math.sin(t * 0.8 + i * 0.6) * 0.012;
    }

    renderer.render(scene, camera);

    frameCount++;
    const elapsed = now - sampleStart;
    if (elapsed >= 500 && win.__heroFanStats) {
      win.__heroFanStats.fps = Math.round((frameCount * 1000) / elapsed);
      frameCount = 0;
      sampleStart = now;
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !running) {
        running = true;
        frameCount = 0;
        sampleStart = performance.now();
        if (win.__heroFanStats) win.__heroFanStats.running = true;
        rafId = requestAnimationFrame(animate);
      } else if (!visible && running) {
        running = false;
        if (win.__heroFanStats) win.__heroFanStats.running = false;
        cancelAnimationFrame(rafId);
      }
    },
    { threshold: 0.01 }
  );
  io.observe(container);

  rafId = requestAnimationFrame(animate);

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    io.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    slabGeo.dispose();
    faceGeo.dispose();
    edgeGeoFront.dispose();
    edgeGeoBack.dispose();
    glassMat.dispose();
    edgeMatFront.dispose();
    edgeMatBack.dispose();
    disposableTextures.forEach((tx) => tx.dispose());
    disposableMats.forEach((m) => m.dispose());
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
