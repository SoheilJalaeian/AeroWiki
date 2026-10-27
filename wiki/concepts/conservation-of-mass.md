# Conservation of mass

**Status:** Source-supported equation with stated continuum assumptions

Mass cannot be created by a flow description. The local continuum statement is

$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf{u})=0.$$

Here $\rho$ is density (kg/m³), $t$ is time (s), and $\mathbf{u}$ is velocity (m/s). Each term has units kg/(m³·s). [MIT 16.100 lecture 6, p. 1](../../sources/source-notes/mit-ocw-16-100-lecture-6.md) gives the component form. With constant density, division by nonzero $\rho$ gives $\nabla\cdot\mathbf{u}=0$. This reduction does not imply that viscous effects vanish.

Coordinates are any consistent Cartesian frame; a positive divergence denotes net local outflow. A control-volume or streamline calculation additionally needs boundaries and flux directions. This relation alone does not determine a velocity field.

**Connections:** [Fluid properties and continuum](fluid-properties-and-continuum.md), [conservation of momentum](conservation-of-momentum.md), [Bernoulli equation](../equations/bernoulli-equation.md).
