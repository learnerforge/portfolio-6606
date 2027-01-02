"""
Blender parity script for portfolio-6606 Phase K.
Run inside Blender (when installed):
  blender --background --python user/visual-redesign/3d-car/blender/build_car_blender.py

Imports the exported GLB, configures studio monochrome presentation lighting,
sets clean scene units (metric), and saves a native editable .blend source file.
"""

import os
import sys

try:
    import bpy
except ImportError:
    print("Run this script inside Blender: blender --background --python build_car_blender.py")
    sys.exit(1)

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
GLB_PATH = os.path.abspath(os.path.join(SCRIPT_DIR, "../../../../public/models/master-car.glb"))
BLEND_OUT = os.path.join(SCRIPT_DIR, "master-car.blend")

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.unit_settings.system = "METRIC"
bpy.ops.import_scene.gltf(filepath=GLB_PATH)

# Ensure smooth shading on imported car meshes
for obj in bpy.context.scene.objects:
    if obj.type == "MESH":
        for poly in obj.data.polygons:
            poly.use_smooth = True

bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)
print(f"Saved editable Blender project: {BLEND_OUT}")
