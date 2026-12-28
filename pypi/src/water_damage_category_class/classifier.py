"""IICRC S500-style water damage Category (1-3) and Evaporation Class (1-4) classifier."""
from __future__ import annotations
from typing import Any, Dict, Iterable, List

SOURCE_BASE_CATEGORY = {
    "supply_line": 1,
    "rain_roof_clean": 1,
    "appliance_drain": 2,
    "sump_overflow": 2,
    "toilet_urine": 2,
    "lake_creek_rain": 3,
    "sewage_backup": 3,
    "groundwater_seepage": 3,
}

BOUND_WATER_MATERIALS = {"hardwood", "plaster", "concrete", "subfloor", "crawlspace_soil", "masonry"}


def classify_water_damage(
    source: str = "supply_line",
    hours_standing: float = 6.0,
    wet_surface_pct: float = 20.0,
    wicking_height_inches: float = 6.0,
    bound_materials: Iterable[str] = (),
) -> Dict[str, Any]:
    if source not in SOURCE_BASE_CATEGORY:
        raise ValueError(f"Unsupported water source: {source}")
    if hours_standing < 0:
        raise ValueError("hours_standing must be >= 0")
    if not (0 <= wet_surface_pct <= 100):
        raise ValueError("wet_surface_pct must be between 0 and 100")

    category = SOURCE_BASE_CATEGORY[source]
    escalated = False
    if category == 1 and hours_standing >= 48:
        category = 2
        escalated = True
    elif category == 2 and hours_standing >= 48:
        category = 3
        escalated = True

    has_bound = any(m in BOUND_WATER_MATERIALS for m in bound_materials)
    if has_bound and hours_standing >= 12:
        loss_class = 4
    elif wet_surface_pct > 40 or wicking_height_inches >= 24:
        loss_class = 3
    elif wet_surface_pct >= 5 or wicking_height_inches >= 12:
        loss_class = 2
    else:
        loss_class = 1

    diy_suitable = category == 1 and loss_class == 1 and hours_standing < 24
    return {
        "category": category,
        "category_escalated_by_time": escalated,
        "loss_class": loss_class,
        "diy_suitable": diy_suitable,
        "disclaimer": "General classification estimate based on IICRC S500-style definitions. Not a substitute for an on-site professional inspection.",
    }
