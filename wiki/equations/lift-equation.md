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
- Use a consistent reference area, force convention, and flow condition. The source's $C_l$ and $A$ have been written here as $C_L$ and $S$ for a stated wing area; no numerical coefficient was transferred.
- The coefficient can depend on geometry, inclination, viscosity, and compressibility. A fixed-coefficient speed scaling applies only where that coefficient remains suitable.

## Source and checks

See [NASA Glenn: Lift Equation](../../sources/source-notes/nasa-glenn-lift-equation.md). Units: $(\mathrm{Pa})(\mathrm{m^2})(1)=\mathrm{N}$. This checks dimensions, not coefficient accuracy or physical validation.

## Applications and connections

Useful for calculating lift from a suitable coefficient and flow condition. See [lift](../concepts/lift.md) and the [drag equation](drag-equation.md). A wing-sizing calculation additionally needs a justified target force and suitable coefficient data.
