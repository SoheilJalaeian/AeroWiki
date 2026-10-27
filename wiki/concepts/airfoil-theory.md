# Airfoil theory

**Status:** Source-supported model overview

An airfoil is a two-dimensional section model. Its lift $L'$ has units N/m of span and its section coefficient uses a reference chord $c$: $c_l=L'/(q_\infty c)$. This differs from a whole-wing $C_L=L/(q_\infty S)$; see [MIT 16.100 lecture 8, pp. 3–4](../../sources/source-notes/mit-ocw-16-100-lecture-8.md).

[MIT 16.100 lecture 15, pp. 1–4](../../sources/source-notes/mit-ocw-16-100-lecture-15.md) constructs thin-airfoil theory by replacing a thin airfoil with a camber line and vortex distribution, enforcing tangency and a trailing-edge condition. It supplies an idealized relation between section lift and angle of attack in its regime. Its leading-edge singularity is a visible limit of the idealization. Viscous [boundary layers](boundary-layers.md), separation, and stall require other models or data.

No section coefficient from this theory has been transferred into the [wing-lift example](../../engineering/calculations/wing-lift/README.md); that example labels its coefficient as illustrative.

**Connections:** [Finite-wing aerodynamics](finite-wing-aerodynamics.md), [lift](lift.md), [Bernoulli relation](bernoulli-equation.md).
