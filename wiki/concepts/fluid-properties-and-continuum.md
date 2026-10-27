# Fluid properties and continuum assumption

**Status:** Source-supported introductory concept

Density $\rho$ (kg/m³) is mass per volume; static pressure $p$ (Pa) is normal force per area; velocity $\mathbf{u}$ (m/s) is a vector field. For a Newtonian fluid, dynamic viscosity $\mu$ (Pa·s) connects shear stress to strain rate. These definitions and the distinction between steady and unsteady fields are described in [MIT 16.01 F1, pp. 1–3](../../sources/source-notes/mit-ocw-16-01-f1.md).

The continuum assumption lets these quantities be treated as smoothly varying fields. It requires molecular length scales, such as mean free path, to be small relative to the flow length scale of interest. The MIT notes contrast atmospheric vehicle flow with high-altitude rarefied flow; they do not provide a universal cutoff in the sections reviewed. The assumption must therefore be revisited for very small geometries, high altitude, or locally short scales.

Constant density is a further approximation, distinct from the continuum assumption. [MIT 16.100 lecture 6](../../sources/source-notes/mit-ocw-16-100-lecture-6.md) uses it to reduce the mass equation for incompressible flow.

**Connections:** [Conservation of mass](conservation-of-mass.md), [conservation of momentum](conservation-of-momentum.md), [Reynolds number](reynolds-number.md).
