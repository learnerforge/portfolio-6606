# Optimization Report — `public/models/master-car.glb`

## 1. Asset Measurements (Actual)

| Metric | Value | Notes |
| --- | --- | --- |
| Output path | `public/models/master-car.glb` | glTF 2.0 binary (`asset.version = "2.0"`) |
| Raw file size | `578,008 bytes` (`564.5 KB`) | Uncompressed vertex/normal/index buffers |
| Gzip-9 size | `176,449 bytes` (`172.3 KB`) | Measured via Node `zlib.gzipSync` level 9 |
| Brotli-11 size | `82,907 bytes` (`81.0 KB`) | Measured via Node `zlib.brotliCompressSync` quality 11 |
| Vertices | `12,574` | Smooth-normal `VEC3` float32 attributes |
| Triangles | `21,652` | Indexed `SCALAR` uint32 |
| Materials | `9` | Pure PBR `metallicRoughness` factors (0 embedded raster textures) |
| Nodes | `12` | `master_car_root`, 7 static body/trim parts, 4 independent wheel nodes |
| External textures | `0` | Zero texture decode overhead or KTX2 dependency |
| Bounding box | `X: [-2.160, 2.040]`, `Y: [0.000, 0.940]`, `Z: [-1.010, 1.010]` | Exact ground contact `y = 0.000 m` |
| Dimensions (L × H × W) | `4.20 m × 0.94 m × 2.02 m` | Consistent with 1970s short-tail endurance prototype proportions |

## 2. Structural Optimization Decisions

- **Zero raster textures:** All surfaces use scalar PBR factors (`baseColorFactor`, `metallicFactor`, `roughnessFactor`, `alphaMode`), eliminating GPU texture uploads and ensuring materials never disappear across viewers or base paths.
- **Independent wheel nodes:** `wheel_fr`, `wheel_fl`, `wheel_rr`, `wheel_rl` are exported as separate scene nodes centered at their exact axle pivots (`y = 0.340 m`) so Stage L/M/N can spin and steer wheels without regenerating meshes.
- **Double-sided shell only where needed:** `body_paint`, `cockpit_glass`, and `headlight_glass` set `doubleSided: true`; opaque trim, tyres, rims, hubs, brake discs, and tail lamps use single-sided culling.
- **Indexed geometry with smooth normals:** Avoids unshared duplicate vertices along the lofted body shell (`76 × 44` stations) and profiled slick tyres (`44 × 18`).

## 3. Compression Tooling Status

- **Draco / Meshopt / `gltfpack`:** **NOT APPLIED in Phase K** because `gltfpack` and Blender CLI are not installed in this local environment.
- Because the asset already compresses to **`81.0 KB` Brotli-11** with zero textures, it is already well under the typical `300 KB` transferred hero-model budget on modern CDNs (including GitHub Pages Brotli/gzip serving).
- **Recommended Stage Q optimization:** Optionally run `npx gltfpack -i public/models/master-car.glb -o public/models/master-car.opt.glb -cc` if further raw-size reduction is desired before enabling Draco/Meshopt decoders.

## 4. Production Isolation

- `public/models/master-car.glb` is **not yet imported** into the Astro pages or Hero component (strict Phase K scope).
- Existing `src/assets/master-car.svg` and `public/favicon.svg` remain unmodified.
- Root `package.json` gained **zero** new dependencies.
