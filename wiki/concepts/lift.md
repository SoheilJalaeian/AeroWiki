# Lift

**Status:** Source-supported introductory concept

**Domains:** Aerodynamics, flight mechanics

## Meaning

Lift is an aerodynamic force represented in the [lift equation](../equations/lift-equation.md) as $L=qSC_L$. This form packages effects beyond density, speed, and reference area into a lift coefficient. The coefficient must come from an appropriate model, calculation, or measurement; the equation alone does not supply it.

## Conditions and use

State the wing reference area, relative flow speed, and the conditions used to obtain $C_L$. The [NASA Glenn source](../../sources/source-notes/nasa-glenn-lift-equation.md) identifies geometry, inclination, viscosity, and compressibility as influences. Reusing one $C_L$ at a different condition without checking applicability can be misleading.

## Evidence and limits

[MIT 16.100 lecture 8, pp. 3–4](../../sources/source-notes/mit-ocw-16-100-lecture-8.md) independently defines the whole-wing coefficient with freestream density, speed, and problem-dependent area. It distinguishes whole-wing $C_L$ from section $c_l$ based on force per span and chord. NASA Glenn writes $C_l$ with wing area $A$ on its educational lift page; the symbols alone should not be used to identify a section coefficient. The two sources agree on the whole-wing force normalization once reference area and freestream state are matched.

[NACA TN 1270](../../sources/source-notes/naca-tn-1270.md) supplies measured whole-wing coefficients and geometry for seven specific unswept NACA 44-series wings. Its [benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md) compares the report's own generalized lifting-line calculations with its wind-tunnel values. That evidence is configuration- and regime-specific; it does not validate an arbitrary coefficient or the illustrative lift calculation below.

## Connections

- [Dynamic pressure](dynamic-pressure.md)
- [Drag](drag.md)
- [Airfoil theory](airfoil-theory.md) and [finite-wing aerodynamics](finite-wing-aerodynamics.md)
- [Illustrative wing-lift calculation](../../engineering/calculations/wing-lift/README.md)
- [NACA TN 1270 benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md)
