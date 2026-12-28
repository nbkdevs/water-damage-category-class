import pytest
from water_damage_category_class import classify_water_damage

def test_creek_flood_is_cat3():
    r = classify_water_damage(source="lake_creek_rain", hours_standing=10, wet_surface_pct=55)
    assert r["category"] == 3
    assert r["loss_class"] == 3
    assert r["diy_suitable"] is False

def test_time_escalation():
    r = classify_water_damage(source="supply_line", hours_standing=50, wet_surface_pct=12)
    assert r["category"] == 2
    assert r["category_escalated_by_time"] is True
