# Lift equation

**Status:** Sourced coefficient relation, with wiki notation adapted from source

**Validation:** Dimensional check only; no coefficient model validated

## Relation

$$
L=qSC_L=\frac{1}{2}\rho V^2SC_L.
$$

## Symbols and units

| Symbol | Meaning | SI unit |
|---|---|---|
| $L$ | Lift magnitude under the chosen lift convention | N |
| $q$ | [Dynamic pressure](dynamic-pressure.md) | Pa |
| $\rho$ | Fluid density | kg/m³ |
| $V$ | Speed relative to the fluid | m/s |
| $S$ | Stated wing reference area | m² |
| $C_L$ | Lift coefficient paired with $S$ and the flow condition | 1 |

## Assumptions and conventions

- This is a coefficient representation, not an independent formula for $C_L$.
- Use freestream density and relative speed, a consistent wing planform reference area, and positive lift perpendicular to the freestream. The NASA source's $C_l$ and $A$ have been written here as whole-wing $C_L$ and $S$; no numerical coefficient was transferred. MIT explicitly separates whole-wing $C_L$ from section $c_l$.
- The coefficient can depend on geometry, inclination, viscosity, and compressibility. A fixed-coefficient speed scaling applies only where that coefficient remains suitable.

## Source and checks

See [NASA Glenn: Lift Equation](../../sources/source-notes/nasa-glenn-lift-equation.md) and [MIT 16.100 lecture 8, pp. 3–4](../../sources/source-notes/mit-ocw-16-100-lecture-8.md). Units: $(\mathrm{Pa})(\mathrm{m^2})(1)=\mathrm{N}$. This checks dimensions, not coefficient accuracy or physical validation.

## Limits, applications, and connections

Useful for calculating lift from a suitable coefficient and flow condition. See [lift](../concepts/lift.md), [finite-wing aerodynamics](../concepts/finite-wing-aerodynamics.md), the [drag equation](drag-equation.md), and the [illustrative calculation](../../engineering/calculations/wing-lift/README.md). A wing-sizing calculation additionally needs a justified target force and suitable coefficient data.
