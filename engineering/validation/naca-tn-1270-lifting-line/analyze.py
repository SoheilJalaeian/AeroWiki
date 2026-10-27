"""Audit the published NACA TN 1270 generalized-method comparison.

This script compares values already published in Table II. It does not
implement lifting-line theory or independently reproduce the experiment.
"""

from __future__ import annotations

import json
import math
from pathlib import Path
from statistics import fmean


HERE = Path(__file__).resolve().parent
RELATIVE_QUANTITIES = ("lift_curve_slope_per_deg", "cl_max")
ABSOLUTE_QUANTITIES = ("zero_lift_angle_deg",)


def summarize(values: list[float]) -> dict[str, float]:
    return {
        "mean_absolute": round(fmean(abs(value) for value in values), 6),
        "maximum_absolute": round(max(abs(value) for value in values), 6),
        "root_mean_square": round(math.sqrt(fmean(value * value for value in values)), 6),
    }


def main() -> None:
    data = json.loads((HERE / "table-ii-data.json").read_text(encoding="utf-8"))
    rows = data["rows"]
    if len(rows) != 7 or len({row["wing"] for row in rows}) != 7:
        raise ValueError("Expected seven uniquely named Table II wings")

    comparisons = []
    collected: dict[str, list[float]] = {name: [] for name in (*RELATIVE_QUANTITIES, *ABSOLUTE_QUANTITIES)}
    aspect_ratio_differences = []
    for row in rows:
        if row["reynolds_number"] <= 0 or row["area_ft2"] <= 0 or row["aspect_ratio"] <= 0:
            raise ValueError(f"Nonpositive physical input for {row['wing']}")
        aspect_ratio_from_geometry = row["span_ft"] ** 2 / row["area_ft2"]
        aspect_ratio_difference = aspect_ratio_from_geometry - row["aspect_ratio"]
        if not math.isclose(aspect_ratio_from_geometry, row["aspect_ratio"], rel_tol=0.002):
            raise ValueError(f"Aspect ratio is inconsistent with span and area for {row['wing']}")
        aspect_ratio_differences.append(aspect_ratio_difference)
        calculated = row["generalized_calculation"]
        experimental = row["experiment"]
        item: dict[str, object] = {"wing": row["wing"]}
        for name in RELATIVE_QUANTITIES:
            reference = float(experimental[name])
            prediction = float(calculated[name])
            if not all(math.isfinite(value) for value in (reference, prediction)) or reference == 0:
                raise ValueError(f"Invalid comparison value {name} for {row['wing']}")
            signed_percent = 100.0 * (prediction - reference) / reference
            collected[name].append(signed_percent)
            item[f"{name}_signed_percent_error"] = round(signed_percent, 6)
        for name in ABSOLUTE_QUANTITIES:
            signed_difference = float(calculated[name]) - float(experimental[name])
            collected[name].append(signed_difference)
            item[f"{name}_signed_difference_deg"] = round(signed_difference, 6)
        comparisons.append(item)

    result = {
        "status": "retrospective audit of a published calculation-to-experiment comparison; not an independent implementation validation",
        "source_id": data["source_id"],
        "sample_count": len(rows),
        "metrics": {
            "relative_quantities": "signed percent error = 100*(published generalized calculation - experiment)/experiment",
            "zero_lift_angle": "signed difference = published generalized calculation - experiment, degrees",
        },
        "summary": {name: summarize(values) for name, values in collected.items()},
        "geometry_check": {
            "relation": "aspect ratio = span^2/area",
            "maximum_absolute_difference_from_tabulated_aspect_ratio": round(
                max(abs(value) for value in aspect_ratio_differences), 6
            ),
            "status": "all seven rows consistent within 0.2% relative tolerance",
        },
        "comparisons": comparisons,
        "acceptance": "No pass/fail criterion: the comparison was selected after the published results were known and Table II reports no measurement uncertainty.",
    }
    (HERE / "results.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
