# Finite-wing aerodynamics

**Status:** Source-supported model overview

A finite wing has span $b$, planform area $S=\int_{-b/2}^{b/2}c(y)\,dy$, and aspect ratio $A=b^2/S$, where $c(y)$ is local chord. These definitions appear in [MIT 16.100 lecture 8, p. 5](../../sources/source-notes/mit-ocw-16-100-lecture-8.md). Total wing lift integrates local force per span; a section $c_l$ is not interchangeable with whole-wing $C_L$.

[MIT 16.100 lecture 17, pp. 1–2](../../sources/source-notes/mit-ocw-16-100-lecture-17.md) introduces lifting-line theory for steady, incompressible, high-aspect-ratio, low-sweep wings with small spanwise crossflow. Trailing-vortex downwash changes effective local angle of attack. In that model $C_{D_i}=C_L^2/(\pi e_i A)$, with induced-drag efficiency $e_i$ requiring a suitable solution or evidence. The relation is a model result, not a measured value for an arbitrary wing.

[NACA TN 1270](../../sources/source-notes/naca-tn-1270.md) reports wind-tunnel measurements and generalized lifting-line calculations for seven unswept, tapered NACA 44-series wings of aspect ratio about 8–12. The [reproducible benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md) finds small discrepancies in the report's rounded lift quantities, but it does not independently implement the method or generalize beyond the tested geometries and regime.

For force magnitude with a supplied whole-wing coefficient, use the [lift equation](../equations/lift-equation.md). It does not predict $C_L$, downwash, or induced drag. Low aspect ratio, strong sweep, stall, compressibility, and viscous effects can exceed this introductory lifting-line scope.

**Connections:** [Airfoil theory](airfoil-theory.md), [lift](lift.md), [drag](drag.md).
