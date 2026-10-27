# Drag equation

**Status:** Sourced coefficient relation, with wiki notation adapted from source

**Validation:** Dimensional check only; no coefficient model validated

## Relation

$$
D=qS_{\mathrm{ref}}C_D=\frac{1}{2}\rho V^2S_{\mathrm{ref}}C_D.
$$

## Symbols and units

| Symbol | Meaning | SI unit |
|---|---|---|
| $D$ | Drag magnitude under the chosen drag convention | N |
| $q$ | [Dynamic pressure](dynamic-pressure.md) | Pa |
| $\rho$ | Fluid density | kg/m³ |
| $V$ | Speed relative to the fluid | m/s |
| $S_{\mathrm{ref}}$ | Explicitly stated reference area | m² |
| $C_D$ | Drag coefficient paired with that area and flow condition | 1 |

## Assumptions and conventions

- This relation does not determine $C_D$; its value requires an appropriate model or measurement.
- State the area convention. Frontal, wetted, and wing areas produce different coefficient values for the same drag force.
- The coefficient depends on the body and flow conditions; do not transfer it blindly across regimes.

## Source and checks

See [NASA Glenn: Drag Equation](../../sources/source-notes/nasa-glenn-drag-equation.md). The source's $C_d$ and $A$ are written here as $C_D$ and $S_{\mathrm{ref}}$. Units: $(\mathrm{Pa})(\mathrm{m^2})(1)=\mathrm{N}$. This is not physical validation.

## Limits, applications, and connections

Useful for estimating drag when a coefficient is justified. See [drag](../concepts/drag.md) and the [lift equation](lift-equation.md).
