# Dynamic pressure

**Status:** Source-supported introductory concept

**Domains:** Fluid mechanics, aerodynamics, flight mechanics

## Meaning

Dynamic pressure is the flow quantity $q=\tfrac12\rho V^2$. It scales with density and the square of speed and is used to normalize aerodynamic forces. See the [equation page](../equations/dynamic-pressure.md) for symbols, units, and the distinction between this definition and a simplified Bernoulli pressure relation.

## Engineering use

For a stated flow condition and reference area, lift and drag can be represented as a coefficient times dynamic pressure times area. Holding the coefficient and area fixed, doubling speed multiplies $q$ by four. In a real flow the coefficient may also change with conditions, so that scaling is conditional.

## Evidence and limits

The [NASA Glenn source note](../../sources/source-notes/nasa-glenn-dynamic-pressure.md) documents the definition and teaching derivation. [MIT 16.100 lecture 8, p. 3](../../sources/source-notes/mit-ocw-16-100-lecture-8.md) independently uses freestream $q_\infty=\rho_\infty V_\infty^2/2$ to normalize aerodynamic forces. Neither provides measured validation data. The simple equality between dynamic pressure and a static-to-total pressure difference must not be carried into arbitrary compressible flow without an appropriate flow model.

## Connections

- [Lift](lift.md) and [lift equation](../equations/lift-equation.md)
- [Drag](drag.md) and [drag equation](../equations/drag-equation.md)
