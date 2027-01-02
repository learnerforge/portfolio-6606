"""
Reproducible procedural 3D vintage endurance racing car generator.
Outputs a real, multi-material, smooth-normal, right-handed Y-up glTF 2.0 binary:
  public/models/master-car.glb

Dependencies: Python 3 stdlib + numpy only.
Coordinate frame: +X = front, +Y = up, +Z = right side, ground plane y = 0.0 m.
"""

import json
import math
import os
import struct
import numpy as np


# ---------------------------------------------------------------------------
# Minimal glTF 2.0 Binary (GLB) Builder
# ---------------------------------------------------------------------------
class GlbBuilder:
    def __init__(self):
        self.bin_data = bytearray()
        self.buffer_views = []
        self.accessors = []
        self.materials = []
        self.meshes = []
        self.nodes = []

    def add_material(self, name, rgba, metallic=0.0, roughness=0.5, alpha_mode="OPAQUE", double_sided=False):
        mat = {
            "name": name,
            "pbrMetallicRoughness": {
                "baseColorFactor": [float(c) for c in rgba],
                "metallicFactor": float(metallic),
                "roughnessFactor": float(roughness),
            },
            "doubleSided": double_sided,
        }
        if alpha_mode != "OPAQUE":
            mat["alphaMode"] = alpha_mode
        idx = len(self.materials)
        self.materials.append(mat)
        return idx

    def _append_bytes(self, raw_bytes, target):
        # 4-byte alignment
        pad = (-len(self.bin_data)) % 4
        if pad:
            self.bin_data.extend(b"\x00" * pad)
        offset = len(self.bin_data)
        self.bin_data.extend(raw_bytes)
        bv_idx = len(self.buffer_views)
        self.buffer_views.append({
            "buffer": 0,
            "byteOffset": offset,
            "byteLength": len(raw_bytes),
            "target": target,
        })
        return bv_idx

    def add_mesh(self, name, primitives):
        """primitives: list of (positions_Nx3_f32, normals_Nx3_f32, indices_M_u32, mat_idx)"""
        gltf_prims = []
        for pos, nrm, idx, mat_idx in primitives:
            pos = np.asarray(pos, dtype=np.float32)
            nrm = np.asarray(nrm, dtype=np.float32)
            idx = np.asarray(idx, dtype=np.uint32).reshape(-1)
            if len(pos) == 0 or len(idx) == 0:
                continue

            # Normalize normals safely
            lens = np.linalg.norm(nrm, axis=1, keepdims=True)
            lens = np.where(lens < 1e-8, 1.0, lens)
            nrm = (nrm / lens).astype(np.float32)

            bv_pos = self._append_bytes(pos.tobytes(), 34962)
            acc_pos = len(self.accessors)
            self.accessors.append({
                "bufferView": bv_pos,
                "componentType": 5126,
                "count": int(len(pos)),
                "type": "VEC3",
                "min": [float(v) for v in pos.min(axis=0)],
                "max": [float(v) for v in pos.max(axis=0)],
            })

            bv_nrm = self._append_bytes(nrm.tobytes(), 34962)
            acc_nrm = len(self.accessors)
            self.accessors.append({
                "bufferView": bv_nrm,
                "componentType": 5126,
                "count": int(len(nrm)),
                "type": "VEC3",
            })

            bv_idx = self._append_bytes(idx.tobytes(), 34963)
            acc_idx = len(self.accessors)
            self.accessors.append({
                "bufferView": bv_idx,
                "componentType": 5125,
                "count": int(len(idx)),
                "type": "SCALAR",
            })

            gltf_prims.append({
                "attributes": {"POSITION": acc_pos, "NORMAL": acc_nrm},
                "indices": acc_idx,
                "material": mat_idx,
            })

        m_idx = len(self.meshes)
        self.meshes.append({"name": name, "primitives": gltf_prims})
        return m_idx

    def add_node(self, name, mesh_idx=None, translation=None, children=None):
        node = {"name": name}
        if mesh_idx is not None:
            node["mesh"] = mesh_idx
        if translation is not None:
            node["translation"] = [float(v) for v in translation]
        if children:
            node["children"] = list(children)
        n_idx = len(self.nodes)
        self.nodes.append(node)
        return n_idx

    def save(self, out_path, root_children):
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        root_idx = self.add_node("master_car_root", children=root_children)
        gltf = {
            "asset": {"version": "2.0", "generator": "portfolio-6606 build_master_car_glb.py"},
            "scene": 0,
            "scenes": [{"name": "Scene", "nodes": [root_idx]}],
            "nodes": self.nodes,
            "meshes": self.meshes,
            "materials": self.materials,
            "accessors": self.accessors,
            "bufferViews": self.buffer_views,
            "buffers": [{"byteLength": len(self.bin_data)}],
        }
        json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
        json_pad = (-len(json_bytes)) % 4
        if json_pad:
            json_bytes += b" " * json_pad

        bin_bytes = bytes(self.bin_data)
        bin_pad = (-len(bin_bytes)) % 4
        if bin_pad:
            bin_bytes += b"\x00" * bin_pad

        total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_bytes)
        with open(out_path, "wb") as f:
            f.write(struct.pack("<III", 0x46546C67, 2, total_len))
            f.write(struct.pack("<II", len(json_bytes), 0x4E4F534A))
            f.write(json_bytes)
            f.write(struct.pack("<II", len(bin_bytes), 0x004E4942))
            f.write(bin_bytes)


# ---------------------------------------------------------------------------
# Mesh Geometry Helpers
# ---------------------------------------------------------------------------
def compute_smooth_normals(pos, idx):
    pos = np.asarray(pos, dtype=np.float32)
    idx = np.asarray(idx, dtype=np.uint32).reshape(-1, 3)
    nrm = np.zeros_like(pos)
    v0 = pos[idx[:, 0]]
    v1 = pos[idx[:, 1]]
    v2 = pos[idx[:, 2]]
    fn = np.cross(v1 - v0, v2 - v0)
    np.add.at(nrm, idx[:, 0], fn)
    np.add.at(nrm, idx[:, 1], fn)
    np.add.at(nrm, idx[:, 2], fn)
    return nrm


def merge_parts(parts):
    all_p, all_n, all_i = [], [], []
    offset = 0
    for p, n, i in parts:
        p = np.asarray(p, dtype=np.float32)
        n = np.asarray(n, dtype=np.float32)
        i = np.asarray(i, dtype=np.uint32).reshape(-1)
        all_p.append(p)
        all_n.append(n)
        all_i.append(i + offset)
        offset += len(p)
    return np.vstack(all_p), np.vstack(all_n), np.concatenate(all_i)


def make_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    faces = [
        # +X
        ([hx,-hy,-hz],[hx,-hy,hz],[hx,hy,hz],[hx,hy,-hz],[1,0,0]),
        # -X
        ([-hx,-hy,hz],[-hx,-hy,-hz],[-hx,hy,-hz],[-hx,hy,hz],[-1,0,0]),
        # +Y
        ([-hx,hy,-hz],[hx,hy,-hz],[hx,hy,hz],[-hx,hy,hz],[0,1,0]),
        # -Y
        ([-hx,-hy,hz],[hx,-hy,hz],[hx,-hy,-hz],[-hx,-hy,-hz],[0,-1,0]),
        # +Z
        ([hx,-hy,hz],[-hx,-hy,hz],[-hx,hy,hz],[hx,hy,hz],[0,0,1]),
        # -Z
        ([-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],[0,0,-1]),
    ]
    pos, nrm, idx = [], [], []
    for f_i, (a, b, c, d, nn) in enumerate(faces):
        base = f_i * 4
        for v in (a, b, c, d):
            pos.append([cx + v[0], cy + v[1], cz + v[2]])
            nrm.append(nn)
        idx.extend([base, base + 2, base + 1, base, base + 3, base + 2])
    return np.array(pos, np.float32), np.array(nrm, np.float32), np.array(idx, np.uint32)


def make_cylinder_z(cx, cy, cz, radius, width, segs=36, cap=True):
    """Cylinder aligned along Z axis (wheel axle axis)."""
    hz = width * 0.5
    pos, nrm, idx = [], [], []
    for side in (-1, 1):
        z = cz + side * hz
        for k in range(segs):
            ang = 2.0 * math.pi * k / segs
            ca, sa = math.cos(ang), math.sin(ang)
            pos.append([cx + ca * radius, cy + sa * radius, z])
            nrm.append([ca, sa, 0.0])
    for k in range(segs):
        kn = (k + 1) % segs
        a, b = k, kn
        c, d = segs + kn, segs + k
        idx.extend([a, b, c, a, c, d])
    if cap:
        for side in (-1, 1):
            z = cz + side * hz
            center_idx = len(pos)
            pos.append([cx, cy, z])
            nrm.append([0.0, 0.0, float(side)])
            ring_start = len(pos)
            for k in range(segs):
                ang = 2.0 * math.pi * k / segs
                pos.append([cx + math.cos(ang) * radius, cy + math.sin(ang) * radius, z])
                nrm.append([0.0, 0.0, float(side)])
            for k in range(segs):
                kn = (k + 1) % segs
                if side > 0:
                    idx.extend([center_idx, ring_start + k, ring_start + kn])
                else:
                    idx.extend([center_idx, ring_start + kn, ring_start + k])
    return np.array(pos, np.float32), np.array(nrm, np.float32), np.array(idx, np.uint32)


def make_cylinder_x(cx, cy, cz, radius, length, segs=24, cap=True):
    """Cylinder aligned along X axis (exhausts / tail lamps)."""
    p, n, i = make_cylinder_z(0, 0, 0, radius, length, segs=segs, cap=cap)
    # Rotate +Z -> +X around Y axis
    rot_p = np.column_stack([p[:, 2] + cx, p[:, 1] + cy, -p[:, 0] + cz])
    rot_n = np.column_stack([n[:, 2], n[:, 1], -n[:, 0]])
    return rot_p.astype(np.float32), rot_n.astype(np.float32), i


def make_torus_z(radius_major, rx, ry, segs_u=44, segs_v=20):
    """Profiled racing tyre lying around the Z axle axis."""
    pos, nrm, idx = [], [], []
    for iu in range(segs_u):
        u = 2.0 * math.pi * iu / segs_u
        cu, su = math.cos(u), math.sin(u)
        for iv in range(segs_v):
            v = 2.0 * math.pi * iv / segs_v
            cv, sv = math.cos(v), math.sin(v)
            # Squared-shoulder racing slick profile
            cv_sh = math.copysign(abs(cv) ** 0.72, cv)
            sv_sh = math.copysign(abs(sv) ** 0.78, sv)
            r = radius_major + rx * cv_sh
            x = r * cu
            y = r * su
            z = ry * sv_sh
            pos.append([x, y, z])
            nx = cv * cu
            ny = cv * su
            nz = sv
            nrm.append([nx, ny, nz])
    for iu in range(segs_u):
        iun = (iu + 1) % segs_u
        for iv in range(segs_v):
            ivn = (iv + 1) % segs_v
            a = iu * segs_v + iv
            b = iun * segs_v + iv
            c = iun * segs_v + ivn
            d = iu * segs_v + ivn
            idx.extend([a, b, c, a, c, d])
    return np.array(pos, np.float32), np.array(nrm, np.float32), np.array(idx, np.uint32)


def make_sphere(cx, cy, cz, rx, ry, rz, segs_u=24, segs_v=14):
    pos, idx = [], []
    for iv in range(segs_v + 1):
        phi = math.pi * iv / segs_v
        sp, cp = math.sin(phi), math.cos(phi)
        for iu in range(segs_u):
            theta = 2.0 * math.pi * iu / segs_u
            ct, st = math.cos(theta), math.sin(theta)
            pos.append([cx + rx * sp * ct, cy + ry * cp, cz + rz * sp * st])
    for iv in range(segs_v):
        for iu in range(segs_u):
            iun = (iu + 1) % segs_u
            a = iv * segs_u + iu
            b = (iv + 1) * segs_u + iu
            c = (iv + 1) * segs_u + iun
            d = iv * segs_u + iun
            idx.extend([a, b, c, a, c, d])
    pos = np.array(pos, np.float32)
    idx = np.array(idx, np.uint32)
    nrm = compute_smooth_normals(pos, idx)
    return pos, nrm, idx


def make_box_rot_z(cx, cy, cz, sx, sy, sz, angle_rad):
    p, n, i = make_box(0, 0, 0, sx, sy, sz)
    ca, sa = math.cos(angle_rad), math.sin(angle_rad)
    rp = np.column_stack([p[:, 0] * ca - p[:, 1] * sa + cx, p[:, 0] * sa + p[:, 1] * ca + cy, p[:, 2] + cz])
    rn = np.column_stack([n[:, 0] * ca - n[:, 1] * sa, n[:, 0] * sa + n[:, 1] * ca, n[:, 2]])
    return rp.astype(np.float32), rn.astype(np.float32), i


def make_sphere_rot_z(cx, cy, cz, rx, ry, rz, angle_rad, segs_u=24, segs_v=14):
    p, n, i = make_sphere(0, 0, 0, rx, ry, rz, segs_u=segs_u, segs_v=segs_v)
    ca, sa = math.cos(angle_rad), math.sin(angle_rad)
    rp = np.column_stack([p[:, 0] * ca - p[:, 1] * sa + cx, p[:, 0] * sa + p[:, 1] * ca + cy, p[:, 2] + cz])
    rn = np.column_stack([n[:, 0] * ca - n[:, 1] * sa, n[:, 0] * sa + n[:, 1] * ca, n[:, 2]])
    return rp.astype(np.float32), rn.astype(np.float32), i


# ---------------------------------------------------------------------------
# Sculpted 1970s Endurance Prototype Body Loft
# ---------------------------------------------------------------------------
def build_body_loft(x_rear=-2.04, x_front=2.04, nx=76, ns=44):
    xs = np.linspace(x_rear, x_front, nx)

    def wheel_arch_info(x):
        """Returns (arch_top_y, recess_blend) for front (1.20) & rear (-1.18) wheel wells."""
        best_h = 0.0
        best_b = 0.0
        r_well = 0.405
        for xw in (-1.18, 1.20):
            dx = abs(x - xw)
            if dx < r_well:
                u = dx / r_well
                arch_h = 0.34 + r_well * math.sqrt(max(0.0, 1.0 - u * u))
                # Smooth blend so longitudinal transitions have zero harsh step
                b = math.sin(math.pi * 0.5 * (1.0 - u * u)) ** 0.75
                if arch_h > best_h:
                    best_h = arch_h
                if b > best_b:
                    best_b = b
        return best_h, best_b

    def profile_at(x):
        # Half-width (wide muscular haunches, slight waist, tapered nose)
        w_base = 0.88
        rear_haunch = 0.075 * math.exp(-((x + 1.18) / 0.56) ** 2)
        front_fender = 0.055 * math.exp(-((x - 1.20) / 0.52) ** 2)
        waist_pinch = -0.045 * math.exp(-((x + 0.05) / 0.65) ** 2)
        nose_taper = 1.0 - 0.33 * max(0.0, (x - 1.48) / 0.56) ** 1.85
        tail_taper = 1.0 - 0.14 * max(0.0, (-1.65 - x) / 0.39) ** 1.7
        half_w = (w_base + rear_haunch + front_fender + waist_pinch) * nose_taper * tail_taper

        # Lower underbody floor height
        y_bot = 0.115
        if x > 1.56:
            y_bot += 0.115 * ((x - 1.56) / 0.48) ** 1.85
        elif x < -1.56:
            y_bot += 0.145 * ((-1.56 - x) / 0.48) ** 1.7

        # Centerline deck height (hood -> cockpit tub -> engine cover -> Kurzheck lip)
        if x > 0.35:
            u = (x - 0.35) / (x_front - 0.35)
            y_center = 0.62 - 0.32 * (u ** 1.42)
        elif x > -0.95:
            u = (-0.95 - x) / (-0.95 - 0.35)
            y_center = 0.65 - 0.03 * u
        else:
            u = (-0.95 - x) / (-0.95 - x_rear)
            y_center = 0.65 - 0.08 * u + 0.095 * max(0.0, (u - 0.65) / 0.35) ** 1.8

        # Fender shoulder crest above front & rear wheels (clears tyre tops cleanly)
        crest_rear = 0.175 * math.exp(-((x + 1.18) / 0.48) ** 2)
        crest_front = 0.165 * math.exp(-((x - 1.20) / 0.46) ** 2)
        shoulder_boost = crest_rear + crest_front

        # Cockpit base tub rises gently ONLY up to canopy beltline (no white peak poking through glass!)
        cab_tub = 0.0
        if -0.86 < x < 0.72:
            u = (x + 0.86) / 1.58
            cab_tub = 0.14 * (math.sin(math.pi * u) ** 1.15)

        arch_h, arch_b = wheel_arch_info(x)
        return half_w, y_bot, y_center, shoulder_boost, cab_tub, arch_h, arch_b

    pos = []
    for x in xs:
        half_w, y_bot, y_center, shoulder_boost, cab_tub, arch_h, arch_b = profile_at(x)
        for j in range(ns):
            ang = 2.0 * math.pi * j / ns
            cz_norm = math.cos(ang)  # +1 right, -1 left
            sy_norm = math.sin(ang)  # +1 top, -1 bottom
            abs_z = abs(cz_norm)

            if sy_norm >= 0:
                fender_shape = math.exp(-((abs_z - 0.73) / 0.25) ** 2)
                cab_shape = max(0.0, 1.0 - (abs_z / 0.56) ** 2) ** 0.8
                top_h = y_center + shoulder_boost * fender_shape + cab_tub * cab_shape
                blend = sy_norm ** 0.55
                y = y_bot + (top_h - y_bot) * blend
            else:
                blend = abs(sy_norm) ** 0.45
                y = y_bot

            # Real lateral wheel-well cutout: pull body inward strictly inside inner tyre sidewalls
            z_mag = abs_z * half_w
            if arch_b > 0.0 and y < arch_h + 0.02:
                # Smooth fade near top of arch lip so fender rolls cleanly over tyre
                v_clear = max(0.0, min(1.0, (arch_h + 0.02 - y) / 0.08))
                target_w = 0.605  # strictly inside front (0.685) & rear (0.688) inner sidewalls
                if z_mag > target_w:
                    cut = arch_b * v_clear
                    z_mag = z_mag * (1.0 - cut) + target_w * cut

            pos.append([x, y, math.copysign(z_mag, cz_norm)])

    # Smooth outward CCW winding for body loft
    idx = []
    for i in range(nx - 1):
        for j in range(ns):
            jn = (j + 1) % ns
            a = i * ns + j
            b = (i + 1) * ns + j
            c = (i + 1) * ns + jn
            d = i * ns + jn
            idx.extend([a, b, c, a, c, d])

    # Cap rear tail & front nose cleanly (outward normals)
    for end_i, flip in ((0, False), (nx - 1, True)):
        ring_base = end_i * ns
        cx = xs[end_i]
        cy = float(np.mean([pos[ring_base + j][1] for j in range(ns)]))
        c_idx = len(pos)
        pos.append([cx, cy, 0.0])
        for j in range(ns):
            jn = (j + 1) % ns
            if flip:
                idx.extend([c_idx, ring_base + jn, ring_base + j])
            else:
                idx.extend([c_idx, ring_base + j, ring_base + jn])

    pos = np.array(pos, np.float32)
    idx = np.array(idx, np.uint32)
    nrm = compute_smooth_normals(pos, idx)
    return pos, nrm, idx


def build_wheel_parts():
    """Returns (tyre, rim, hub, disc) mesh tuples centered at origin, axle along Z."""
    # Profiled endurance tyre (outer radius = 0.34m)
    tyre = make_torus_z(radius_major=0.258, rx=0.082, ry=0.145, segs_u=44, segs_v=18)

    # Outer deep-dish metallic barrel + inner dish face + 5 crisp spokes
    rim_parts = [
        make_torus_z(radius_major=0.205, rx=0.022, ry=0.115, segs_u=36, segs_v=12),
        make_cylinder_z(0, 0, -0.025, radius=0.195, width=0.024, segs=32, cap=True),
    ]
    for k in range(5):
        ang = 2.0 * math.pi * k / 5.0
        ca, sa = math.cos(ang), math.sin(ang)
        p, n, i = make_box(0, 0, 0, 0.165, 0.036, 0.022)
        # Shift spoke radially & rotate around Z
        p[:, 0] += 0.105
        rp = np.column_stack([p[:, 0] * ca - p[:, 1] * sa, p[:, 0] * sa + p[:, 1] * ca, p[:, 2] + 0.055])
        rn = np.column_stack([n[:, 0] * ca - n[:, 1] * sa, n[:, 0] * sa + n[:, 1] * ca, n[:, 2]])
        rim_parts.append((rp.astype(np.float32), rn.astype(np.float32), i))
    rim = merge_parts(rim_parts)

    # Center-lock nut + hub cap
    hub = merge_parts([
        make_cylinder_z(0, 0, 0.068, radius=0.054, width=0.036, segs=20),
        make_cylinder_z(0, 0, 0.088, radius=0.026, width=0.026, segs=12),
    ])

    # Vented brake disc behind spokes
    disc = make_cylinder_z(0, 0, -0.005, radius=0.158, width=0.022, segs=28)
    return tyre, rim, hub, disc


def mirror_wheel_z(parts):
    """Flip wheel Z coordinates so right/left outer dish faces outward symmetrically."""
    p, n, i = parts
    mp = p.copy()
    mn = n.copy()
    mp[:, 2] = -mp[:, 2]
    mn[:, 2] = -mn[:, 2]
    # Reverse triangle winding for negative scale
    mi = i.reshape(-1, 3)[:, [0, 2, 1]].reshape(-1)
    return mp, mn, mi


def main():
    g = GlbBuilder()

    m_paint = g.add_material("body_paint", [0.875, 0.867, 0.843, 1.0], metallic=0.28, roughness=0.34, double_sided=True)
    m_trim = g.add_material("trim_dark", [0.11, 0.115, 0.125, 1.0], metallic=0.22, roughness=0.58)
    m_tyre = g.add_material("tyre_rubber", [0.095, 0.10, 0.11, 1.0], metallic=0.02, roughness=0.86)
    m_rim = g.add_material("rim_alloy", [0.80, 0.81, 0.82, 1.0], metallic=0.68, roughness=0.28)
    m_hub = g.add_material("hub_center", [0.18, 0.19, 0.21, 1.0], metallic=0.78, roughness=0.38)
    m_disc = g.add_material("brake_disc", [0.54, 0.56, 0.58, 1.0], metallic=0.88, roughness=0.34)
    m_glass = g.add_material("cockpit_glass", [0.10, 0.13, 0.16, 0.78], metallic=0.15, roughness=0.08, alpha_mode="BLEND", double_sided=True)
    m_hl = g.add_material("headlight_glass", [0.91, 0.94, 0.97, 0.55], metallic=0.05, roughness=0.06, alpha_mode="BLEND", double_sided=True)
    m_tail = g.add_material("taillight_red", [0.62, 0.11, 0.13, 1.0], metallic=0.10, roughness=0.25)

    root_children = []

    # 1. Main sculpted body shell
    body_p, body_n, body_i = build_body_loft()
    body_mesh = g.add_mesh("body_shell", [(body_p, body_n, body_i, m_paint)])
    root_children.append(g.add_node("body_shell", mesh_idx=body_mesh))

    # 2. Cockpit canopy glass (low-slung sleek teardrop dome above tub)
    glass_p, glass_n, glass_i = make_sphere(-0.06, 0.695, 0.0, 0.78, 0.245, 0.505, segs_u=36, segs_v=18)
    glass_mesh = g.add_mesh("cockpit_glass", [(glass_p, glass_n, glass_i, m_glass)])
    root_children.append(g.add_node("cockpit_glass", mesh_idx=glass_mesh))

    frame_parts = [
        # Tapered low-profile side intake scoops recessed cleanly along rear haunches
        make_box_rot_z(-0.56, 0.545, 0.76, 0.34, 0.095, 0.075, -0.06),
        make_box_rot_z(-0.56, 0.545, -0.76, 0.34, 0.095, 0.075, -0.06),
        # Lower flat floor pan / splitter (narrowed inside wheel track)
        make_box(0.0, 0.11, 0.0, 3.65, 0.032, 1.24),
        # Front radiator mouth intake
        make_box(1.94, 0.20, 0.0, 0.16, 0.095, 0.78),
        # Rear diffuser fins
        make_box(-1.95, 0.20, -0.26, 0.18, 0.12, 0.03),
        make_box(-1.95, 0.20, 0.0, 0.18, 0.12, 0.03),
        make_box(-1.95, 0.20, 0.26, 0.18, 0.12, 0.03),
        # Rear engine deck dark vent strip
        make_box(-1.32, 0.625, 0.0, 0.68, 0.028, 0.52),
        # Side mirrors anchored directly into door shoulders with real stalks
        make_box_rot_z(0.28, 0.635, 0.585, 0.032, 0.085, 0.035, 0.25),
        make_box_rot_z(0.28, 0.635, -0.585, 0.032, 0.085, 0.035, 0.25),
        make_sphere(0.29, 0.675, 0.615, 0.056, 0.032, 0.044, 14, 10),
        make_sphere(0.29, 0.675, -0.615, 0.056, 0.032, 0.044, 14, 10),
        # Rear wing support pylons anchored into rear deck
        make_box(-1.91, 0.64, 0.42, 0.16, 0.13, 0.032),
        make_box(-1.91, 0.64, -0.42, 0.16, 0.13, 0.032),
    ]
    trim_p, trim_n, trim_i = merge_parts(frame_parts)
    trim_mesh = g.add_mesh("trim_and_details", [(trim_p, trim_n, trim_i, m_trim)])
    root_children.append(g.add_node("trim_and_details", mesh_idx=trim_mesh))

    # 3. Rear Kamm endurance wing with endplates attached to pylons
    spoiler_parts = [
        make_box_rot_z(-1.92, 0.71, 0.0, 0.20, 0.032, 1.56, 0.08),
        make_box(-1.92, 0.695, 0.78, 0.24, 0.11, 0.024),
        make_box(-1.92, 0.695, -0.78, 0.24, 0.11, 0.024),
    ]
    spoiler = merge_parts(spoiler_parts)
    sp_mesh = g.add_mesh("rear_spoiler", [(spoiler[0], spoiler[1], spoiler[2], m_paint)])
    root_children.append(g.add_node("rear_spoiler", mesh_idx=sp_mesh))

    # 4. Headlights (flush teardrop glass lenses pitched along nose slope)
    hl_glass = merge_parts([
        make_sphere_rot_z(1.62, 0.415, 0.56, 0.22, 0.058, 0.14, -0.27, 20, 12),
        make_sphere_rot_z(1.62, 0.415, -0.56, 0.22, 0.058, 0.14, -0.27, 20, 12),
    ])
    hl_mesh = g.add_mesh("headlights", [(hl_glass[0], hl_glass[1], hl_glass[2], m_hl)])
    root_children.append(g.add_node("headlights", mesh_idx=hl_mesh))

    # 5. Twin round endurance tail lights
    tails = merge_parts([
        make_cylinder_x(-2.03, 0.49, 0.46, 0.058, 0.05, 20),
        make_cylinder_x(-2.03, 0.49, -0.46, 0.058, 0.05, 20),
        make_cylinder_x(-2.03, 0.49, 0.60, 0.048, 0.05, 20),
        make_cylinder_x(-2.03, 0.49, -0.60, 0.048, 0.05, 20),
    ])
    tail_mesh = g.add_mesh("taillights", [(tails[0], tails[1], tails[2], m_tail)])
    root_children.append(g.add_node("taillights", mesh_idx=tail_mesh))

    # 6. Twin central metallic exhaust pipes
    exhausts = merge_parts([
        make_cylinder_x(-2.05, 0.28, 0.12, 0.042, 0.22, 18),
        make_cylinder_x(-2.05, 0.28, -0.12, 0.042, 0.22, 18),
    ])
    ex_mesh = g.add_mesh("exhaust_pipes", [(exhausts[0], exhausts[1], exhausts[2], m_rim)])
    root_children.append(g.add_node("exhaust_pipes", mesh_idx=ex_mesh))

    # 7. Four independent wheel nodes (exact collinear axle y = 0.34 m, pushed clearly outboard so dishes shine!)
    tyre, rim, hub, disc = build_wheel_parts()
    wheels_spec = [
        ("wheel_fr", [1.20, 0.34, 0.83], False),
        ("wheel_fl", [1.20, 0.34, -0.83], True),
        ("wheel_rr", [-1.18, 0.34, 0.85], False),
        ("wheel_rl", [-1.18, 0.34, -0.85], True),
    ]
    for wname, pos_xyz, flip_z in wheels_spec:
        wt, wr, wh, wd = (
            (mirror_wheel_z(tyre), mirror_wheel_z(rim), mirror_wheel_z(hub), mirror_wheel_z(disc))
            if flip_z
            else (tyre, rim, hub, disc)
        )
        # Rear tyres slightly wider for endurance stance
        scale_z = 1.12 if "r" == wname[6] else 1.0
        def sz(part):
            p, n, i = part
            sp = p.copy()
            sp[:, 2] *= scale_z
            return sp, n, i
        wm = g.add_mesh(wname, [
            (*sz(wt), m_tyre),
            (*sz(wr), m_rim),
            (*sz(wh), m_hub),
            (*sz(wd), m_disc),
        ])
        root_children.append(g.add_node(wname, mesh_idx=wm, translation=pos_xyz))

    out_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../../public/models/master-car.glb"))
    g.save(out_path, root_children)
    size_bytes = os.path.getsize(out_path)

    # Stats
    total_verts = sum(a["count"] for a in g.accessors if a["type"] == "VEC3") // 2
    total_tris = sum(a["count"] for a in g.accessors if a["type"] == "SCALAR") // 3
    print(f"EXPORTED: {out_path}")
    print(f"FILE SIZE: {size_bytes} bytes ({size_bytes/1024:.1f} KB)")
    print(f"VERTICES: {total_verts} | TRIANGLES: {total_tris} | MATERIALS: {len(g.materials)} | NODES: {len(g.nodes)}")


if __name__ == "__main__":
    main()
