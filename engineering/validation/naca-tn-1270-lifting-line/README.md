# NACA TN 1270 lifting-line benchmark audit

**Status:** Reproducible transcription and retrospective comparison; published experimental evidence, but not independent validation of AEKS code.

## Question

How closely do the generalized lifting-line calculations published in [NACA TN 1270](../../../sources/source-notes/naca-tn-1270.md) match that report's smooth-wing wind-tunnel measurements for lift-curve slope, zero-lift angle, and maximum lift coefficient?

This audit closes the pilot's lack of a specified whole-wing coefficient dataset. It does **not** implement the source's generalized lifting-line method, independently repeat the tunnel experiment, or validate the separate illustrative [wing-lift arithmetic](../../calculations/wing-lift/README.md).

## Evidence and conventions

[`table-ii-data.json`](table-ii-data.json) manually transcribes all seven wing rows from report Tables I and II. The PDF was preserved without modification at [`raw/technical-reports/19930081871.pdf`](../../../raw/technical-reports/19930081871.pdf) and its checksum is recorded in the source note. Key values were visually checked on rendered pages rather than accepted from OCR.

- $C_L=L/(qS)$ uses whole-wing area $S$.
- $\alpha$ is the angle between the wing root chord and freestream, in degrees.
- $dC_L/d\alpha$ is reported per degree.
- Reynolds number uses mean aerodynamic chord.
- The comparison uses the report's smooth-leading-edge condition.

For `2.5-8-44,16`, the source gives aspect ratio 8.04, area 27.994 ft², mean aerodynamic chord 1.990 ft, 4.5° washout, and $R=4.32\times10^6$. Its experimental values are $dC_L/d\alpha=0.0820$ per degree, $\alpha_{L=0}=-2.9^\circ$, and $C_{L,\max}=1.54$. These values apply only to the documented geometry and test regime.

## Method and reproduction

Run:

```text
python engineering/validation/naca-tn-1270-lifting-line/analyze.py
```

The script validates the seven-row structure and positive physical inputs and checks each tabulated aspect ratio against $b^2/S$ within 0.2% relative tolerance, then writes [`results.json`](results.json). For lift-curve slope and $C_{L,\max}$, it calculates signed percent error relative to experiment. For zero-lift angle, it calculates the signed difference in degrees. It summarizes mean absolute, maximum absolute, and root-mean-square discrepancies.

## Result and interpretation

Across the seven reported smooth wings, the published generalized method has a mean absolute lift-curve-slope discrepancy of 1.61% and maximum of 3.84%; a mean absolute $C_{L,\max}$ discrepancy of 2.69% and maximum of 4.55%; and a mean absolute zero-lift-angle discrepancy of 0.14° and maximum of 0.20°. These are recomputations from rounded Table II values, not new tunnel results.

No pass/fail criterion is applied. The source was selected after its outcomes were visible, measurement uncertainties are not stated in Table II, and the published calculation used underlying two-dimensional data that were not reproduced here. The result is useful experimental comparison evidence for the documented model and regime, but it is insufficient for a general validation claim or a consequential design decision. A future prospective validation should define its metric, uncertainty treatment, and acceptance criterion before comparison.

## Scope and review

The report covers unswept, tapered NACA 44-series wings with aspect ratios about 8–12, Reynolds numbers $1.5\times10^6$–$7.0\times10^6$, and Mach numbers 0.06–0.25. Low-aspect-ratio, swept, separated, compressible, or differently roughened configurations require other evidence. Qualified review remains required before engineering use.
