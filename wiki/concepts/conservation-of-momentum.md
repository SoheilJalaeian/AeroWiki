# Conservation of momentum

**Status:** Source-supported governing relation with wiki vector notation

For a Newtonian continuum, [MIT 16.100 lecture 6, p. 1](../../sources/source-notes/mit-ocw-16-100-lecture-6.md) presents a local momentum balance between inertial change, pressure gradient, and viscous stress divergence. In vector notation, with body force omitted as in the reviewed expression:

$$\frac{\partial(\rho\mathbf{u})}{\partial t}+\nabla\cdot(\rho\mathbf{u}\otimes\mathbf{u})=-\nabla p+\nabla\cdot\boldsymbol{\tau}.$$

$\mathbf{u}$ is velocity (m/s), $\rho$ density (kg/m³), $p$ static pressure (Pa), and $\boldsymbol{\tau}$ viscous stress (Pa). Each term has units N/m³. Directions and signs follow a Cartesian coordinate frame with pressure force directed down the pressure gradient. Gravity or other body force requires an added force-per-volume term.

An inviscid approximation drops viscous stress only where it is small compared with the other terms; [lecture 6, p. 2](../../sources/source-notes/mit-ocw-16-100-lecture-6.md) states this comparison. The approximation is unsafe across a wall boundary layer. Boundary and initial conditions, material properties, and a stress law are needed for a solution. See [boundary layers](boundary-layers.md) and [Bernoulli's restricted integration of momentum](../equations/bernoulli-equation.md).
