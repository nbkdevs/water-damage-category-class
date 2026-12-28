import argparse, json
from .classifier import classify_water_damage

def main() -> None:
    p = argparse.ArgumentParser(description="Classify water damage Category (1-3) and Class (1-4).")
    p.add_argument("--source", required=True)
    p.add_argument("--hours", type=float, default=6.0)
    p.add_argument("--wet-pct", type=float, default=20.0)
    p.add_argument("--wicking", type=float, default=6.0)
    p.add_argument("--bound-materials", default="")
    a = p.parse_args()
    mats = [m.strip() for m in a.bound_materials.split(",") if m.strip()]
    print(json.dumps(classify_water_damage(a.source, a.hours, a.wet_pct, a.wicking, mats), indent=2))
