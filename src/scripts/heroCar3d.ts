import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface HeroCarOptions {
  container: HTMLElement;
  modelUrl: string;
  fallbackEl?: HTMLElement | null;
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

export function initHeroCar3d({ container, modelUrl, fallbackEl }: HeroCarOptions): () => void {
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

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 1.15;

  const camera = new THREE.PerspectiveCamera(30, width / height, 0.05, 50);
  const fitCamera = (w: number, h: number) => {
    const aspect = w / Math.max(h, 1);
    const distScale = aspect < 1.35 ? 1.32 : 1.12;
    camera.position.set(3.85 * distScale, 1.38 * distScale, 4.15 * distScale);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  };
  fitCamera(width, height);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = false; // never hijack page scrolling
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.95;
  controls.minPolarAngle = Math.PI * 0.16;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.target.set(0, 0.58, 0);
  controls.update();

  const onUserStart = () => { controls.autoRotate = false; };
  controls.addEventListener('start', onUserStart);

  // Studio automotive lighting rig (highlights bodywork creases, chrome, grilles, and calipers)
  scene.add(new THREE.HemisphereLight(0xf7f5f4, 0x3b3535, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 2.35);
  key.position.set(5.5, 7.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 22;
  const d = 3.4;
  key.shadow.camera.left = -d;
  key.shadow.camera.right = d;
  key.shadow.camera.top = d;
  key.shadow.camera.bottom = -d;
  key.shadow.bias = -0.0005;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xeef2f7, 0.95);
  fill.position.set(-5.0, 2.8, 3.8);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xf5e0e0, 1.15);
  rim.position.set(-4.8, 4.2, -5.0);
  scene.add(rim);

  // Subtle grounded shadow catcher
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.ShadowMaterial({ opacity: 0.34 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const loader = new GLTFLoader();
  let modelRoot: THREE.Object3D | null = null;
  const caliperMaterials: THREE.MeshStandardMaterial[] = [];
  let running = true;
  let rafId = 0;

  const getActiveAccentHex = (): string => {
    const val = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    return val || '#9E1B1B';
  };

  const onPaletteChange = (event: Event) => {
    const detail = (event as CustomEvent<{ hex?: string }>).detail;
    const hex = detail?.hex || getActiveAccentHex();
    caliperMaterials.forEach((mat) => mat.color.set(hex));
    if (!running) renderer.render(scene, camera);
  };
  window.addEventListener('palette-change', onPaletteChange);

  loader.load(
    modelUrl,
    (gltf) => {
      const raw = gltf.scene;
      const box = new THREE.Box3().setFromObject(raw);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const targetLen = 4.45;
      const scale = targetLen / maxDim;

      const wrapper = new THREE.Group();
      raw.scale.setScalar(scale);
      raw.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
      wrapper.add(raw);

      raw.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const upgraded = mats.map((m) => {
            if (!m || !(m instanceof THREE.MeshStandardMaterial)) return m;
            const name = m.name || '';

            // 1. Main body paint -> Deep Liquid Tungsten Gunmetal w/ clearcoat
            if (name.includes('Paint_Material1')) {
              return new THREE.MeshPhysicalMaterial({
                name,
                color: new THREE.Color('#2E3238'),
                metalness: 0.86,
                roughness: 0.22,
                clearcoat: 1.0,
                clearcoatRoughness: 0.055,
                reflectivity: 0.95,
                envMapIntensity: 1.35,
              });
            }

            // 2. Brake calipers -> Live-synced anodized accent color
            if (name === 'Caliper_Color') {
              m.color.set(getActiveAccentHex());
              m.metalness = 0.56;
              m.roughness = 0.26;
              m.envMapIntensity = 1.15;
              caliperMaterials.push(m);
              return m;
            }

            // 3. Caliper badges & hardware
            if (name.includes('CallipersCallipe')) {
              m.metalness = 0.72;
              m.roughness = 0.26;
              m.envMapIntensity = 1.2;
              return m;
            }

            // 4. Forged multi-spoke wheels -> Satin Titanium Gunmetal Alloy
            if (name.includes('Wheel1A')) {
              m.color.set('#7C8088');
              m.metalness = 0.86;
              m.roughness = 0.26;
              m.envMapIntensity = 1.28;
              return m;
            }

            // 5. Cabin & side windows -> Smoked dark automotive glass
            if (name.includes('Window_Material1') || name === 'R_Glass') {
              m.color.set('#0B0D10');
              m.transparent = true;
              m.opacity = 0.58;
              m.roughness = 0.04;
              m.metalness = 0.16;
              m.envMapIntensity = 1.45;
              return m;
            }

            // 6. Headlight clear lens glass
            if (name === 'glass_Light') {
              m.color.set('#E8EDF2');
              m.transparent = true;
              m.opacity = 0.34;
              m.roughness = 0.04;
              m.metalness = 0.1;
              m.envMapIntensity = 1.5;
              return m;
            }

            // 7. Powered lights (preserve original emissive map, boost subtle halo glow)
            if (name.includes('LightA_Material1')) {
              m.emissiveIntensity = 2.4;
              m.metalness = 0.78;
              m.roughness = 0.12;
              m.envMapIntensity = 1.2;
              return m;
            }

            // 8. All grilles & vents (Grille1A..8A) -> Satin black anodized mesh
            if (name.includes('Grille')) {
              m.color.set('#44474D');
              m.metalness = 0.78;
              m.roughness = 0.36;
              m.envMapIntensity = 1.15;
              return m;
            }

            // 9. Engine bay -> Machined billet aluminum & dark cast block
            if (name.includes('EngineA')) {
              m.metalness = 0.88;
              m.roughness = 0.24;
              m.envMapIntensity = 1.25;
              return m;
            }

            // 10. Interior trim & tiling -> Matte charcoal Alcantara / leather
            if (name.includes('InteriorTillingA')) {
              m.color.set('#55555A');
              m.metalness = 0.12;
              m.roughness = 0.76;
              m.envMapIntensity = 0.65;
              return m;
            }
            if (name.includes('InteriorA')) {
              m.color.set('#7A7A80');
              m.metalness = 0.24;
              m.roughness = 0.62;
              m.envMapIntensity = 0.85;
              return m;
            }

            // 11. Underbody & chassis base -> Satin carbon dark charcoal
            if (name.includes('Base_Material1')) {
              m.color.set('#18191B');
              m.metalness = 0.08;
              m.roughness = 0.76;
              m.envMapIntensity = 0.6;
              return m;
            }

            // 12. Painted badges & coloured accents
            if (name.includes('Coloured_Material1')) {
              m.metalness = 0.55;
              m.roughness = 0.32;
              m.envMapIntensity = 1.15;
              return m;
            }

            // 13. Weaver Customs manufacturer plate
            if (name.includes('ManufacturerPlate')) {
              m.metalness = 0.18;
              m.roughness = 0.62;
              return m;
            }

            m.envMapIntensity = 1.1;
            return m;
          });
          mesh.material = Array.isArray(mesh.material) ? upgraded : upgraded[0];
        }
      });

      const fittedBox = new THREE.Box3().setFromObject(wrapper);
      const fittedSize = fittedBox.getSize(new THREE.Vector3());
      controls.target.set(0, fittedSize.y * 0.44, 0);
      controls.update();

      modelRoot = wrapper;
      scene.add(wrapper);
      container.classList.add('is-webgl-ready');
      if (fallbackEl) fallbackEl.setAttribute('aria-hidden', 'true');
      renderer.render(scene, camera);
    },
    undefined,
    () => {
      // Keep still fallback image silently on load error
    }
  );

  const onResize = () => {
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 260;
    fitCamera(w, h);
    renderer.setSize(w, h);
    if (!running) renderer.render(scene, camera);
  };
  window.addEventListener('resize', onResize, { passive: true });

  const animate = () => {
    if (!running) return;
    rafId = requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      } else if (!visible && running) {
        running = false;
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
    controls.removeEventListener('start', onUserStart);
    controls.dispose();
    window.removeEventListener('palette-change', onPaletteChange);
    window.removeEventListener('resize', onResize);
    if (modelRoot) scene.remove(modelRoot);
    ground.geometry.dispose();
    (ground.material as THREE.Material).dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
