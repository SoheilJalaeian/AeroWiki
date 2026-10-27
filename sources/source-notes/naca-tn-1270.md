# NACA Technical Note 1270 — Experimental and calculated characteristics of several NACA 44-series wings

- **Source ID:** `naca-tn-1270`
- **Author or organization:** Robert H. Neely, Thomas V. Bollech, Gertrude C. Westrick, and Robert R. Graham; National Advisory Committee for Aeronautics, Langley Memorial Aeronautical Laboratory
- **Publication date:** May 1947
- **Source type:** NACA technical note (NACA-TN-1270), wind-tunnel experiment and lifting-line calculation comparison
- **Original location:** [`raw/technical-reports/19930081871.pdf`](../../raw/technical-reports/19930081871.pdf); NASA Technical Reports Server record <https://ntrs.nasa.gov/citations/19930081871>
- **Accessed:** 2026-10-27
- **Identifier:** NACA-TN-1270; NTRS document ID 19930081871
- **Integrity:** SHA-256 `c68c8c4ed4eee7dc2ece3f8896ff3ec5222116da3199d415fcfc8c6b5b14b748`
- **Sections or pages reviewed:** PDF title page; report pp. 2–5 (purpose, symbols, wing descriptions, and test method); report pp. 8–13 (comparison discussion, conclusions, and cited limitations); Table I on report p. 13; Table II on report p. 14. Figures were not digitized for this pass.

## Key contributions

- Report pp. 2–4 define whole-wing $C_L=L/(qS)$, section $c_l=l/(qc)$, $q=\tfrac12\rho V^2$, Reynolds number based on mean aerodynamic chord $c'$, and angle of attack relative to the wing root chord.
- Report pp. 4–5 describe seven unswept, tapered NACA 44-series wings with no sweep or dihedral, parabolic tips over the outer 5% of semispan, and intentional washout. Table I gives planform geometry, area, mean aerodynamic chord, and washout.
- Report p. 5 states that tests used the Langley 19-foot pressure tunnel, approximately 0.0055 slug/ft³ air density, Reynolds numbers from $1.5\times10^6$ to $7.0\times10^6$, and Mach numbers from 0.06 to 0.25. Lift, drag, and pitching moment were measured from $-4^\circ$ through stall. Support tare/interference and stated tunnel corrections were applied.
- Table II reports calculated and experimental smooth-leading-edge characteristics. For wing `2.5-8-44,16` at $R=4.32\times10^6$, the experimental lift-curve slope is 0.0820 per degree, zero-lift angle is $-2.9^\circ$, and $C_{L,\max}=1.54$.
- Table II provides comparable lift-curve slope, zero-lift angle, and maximum-lift values for all seven wings. These values are transcribed and checked in the [benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md).

## Limits and omissions

- The report is a scanned historical source. Key values were checked visually against Tables I and II; automated OCR is not treated as authoritative.
- Table II gives rounded coefficients but no measurement uncertainty. The benchmark audit therefore cannot make uncertainty-normalized claims.
- The generalized lifting-line calculation and wind-tunnel tests appear in the same report and were assessed by the same research team. Their comparison is experimental evidence for the published method in the tested regime, but it is not an independent validation of AEKS code.
- The report uses US customary geometry and density units; this note preserves those table values. Any dimensional calculation must convert units explicitly.
- Rough-leading-edge Table III, profile-drag surveys, detailed stall progression, figures, unpublished two-dimensional input data, and the full lifting-line algorithm were not transcribed or independently reproduced.
- Applicability is limited to the documented unswept, high-aspect-ratio NACA 44-series wings, surface condition, Reynolds/Mach range, geometry, and tunnel corrections. It does not supply coefficients for an arbitrary wing.

## Related wiki pages

- [Finite-wing aerodynamics](../../wiki/concepts/finite-wing-aerodynamics.md), [lift](../../wiki/concepts/lift.md), [lift equation](../../wiki/equations/lift-equation.md), [Reynolds number](../../wiki/equations/reynolds-number.md), [benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md)
