"""Reproduce an illustrative wing-lift coefficient calculation; standard library only."""

from __future__ import annotations

import json
import math
from pathlib import Path


HERE = Path(__file__).resolve().parent


def lift_newtons(density_kg_m3: float, speed_m_s: float,
                 wing_reference_area_m2: float, whole_wing_lift_coefficient: float) -> float:
    values = (density_kg_m3, speed_m_s, wing_reference_area_m2, whole_wing_lift_coefficient)
    if not all(math.isfinite(value) for value in values):
        raise ValueError("All inputs must be finite")
    if density_kg_m3 <= 0 or wing_reference_area_m2 <= 0 or speed_m_s < 0:
        raise ValueError("Density and area must be positive; speed cannot be negative")
    return 0.5 * density_kg_m3 * speed_m_s ** 2 * wing_reference_area_m2 * whole_wing_lift_coefficient


def main() -> None:
    data = json.loads((HERE / "inputs.json").read_text(encoding="utf-8"))
    names = ("density_kg_m3", "speed_m_s", "wing_reference_area_m2", "whole_wing_lift_coefficient")
    inputs = {name: float(data[name]) for name in names}
    fraction = float(data["sensitivity_fraction"])
    if not math.isfinite(fraction) or not 0 < fraction < 1:
        raise ValueError("sensitivity_fraction must be between zero and one")
    baseline = lift_newtons(**inputs)
    sensitivity = {}
    for name in names:
        varied = dict(inputs)
        varied[name] *= 1 - fraction
        low = lift_newtons(**varied)
        varied[name] = inputs[name] * (1 + fraction)
        high = lift_newtons(**varied)
        sensitivity[name] = {"minus_10_percent_N": round(low, 6), "plus_10_percent_N": round(high, 6)}
    # Independent algebraic grouping and limiting cases check the implementation.
    q_pa = inputs["density_kg_m3"] * inputs["speed_m_s"] ** 2 / 2
    assert math.isclose(baseline, q_pa * inputs["wing_reference_area_m2"] * inputs["whole_wing_lift_coefficient"])
    assert lift_newtons(inputs["density_kg_m3"], 0, inputs["wing_reference_area_m2"], inputs["whole_wing_lift_coefficient"]) == 0
    assert lift_newtons(inputs["density_kg_m3"], inputs["speed_m_s"], inputs["wing_reference_area_m2"], 0) == 0
    result = {
        "status": "analytically checked illustrative output; physically unvalidated",
        "dynamic_pressure_Pa": q_pa,
        "lift_N": baseline,
        "sensitivity": sensitivity,
        "checks": "q*S*CL identity and zero-speed/zero-coefficient limits passed"
    }
    (HERE / "results.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
