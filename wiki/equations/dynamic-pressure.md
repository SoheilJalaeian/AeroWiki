# Dynamic-pressure equation

**Status:** Sourced definition

**Validation:** Dimensional check only; no physical validation artifact

## Relation

$$
q=\frac{1}{2}\rho V^2.
$$

## Symbols and units

| Symbol | Meaning | SI unit |
|---|---|---|
| $q$ | Dynamic pressure | Pa = N/m² |
| $\rho$ | Fluid mass density | kg/m³ |
| $V$ | Speed relative to the fluid | m/s |

## Assumptions and conventions

- Use a consistent density and speed for the flow condition being described. Speed is a magnitude, so no coordinate sign convention is needed for this scalar definition.
- The definition is used beyond incompressible flow. The simple derivation $p+q=\text{constant}$ given by NASA Glenn uses one-dimensional, constant-density flow; do not treat that pressure relation as universal.

## Source and checks

The [NASA Glenn source note](../../sources/source-notes/nasa-glenn-dynamic-pressure.md) records the definition and the scope of its displayed derivation. [MIT 16.100 lecture 8, p. 3](../../sources/source-notes/mit-ocw-16-100-lecture-8.md) gives the freestream version. Units: $(\mathrm{kg/m^3})(\mathrm{m^2/s^2})=\mathrm{kg/(m\,s^2)}=\mathrm{Pa}$. At $V=0$, this defined $q$ is zero. Neither check validates a predictive model.

## Limits, applications, and connections

Dynamic pressure appears in the [lift equation](lift-equation.md) and [drag equation](drag-equation.md). See the [concept page](../concepts/dynamic-pressure.md).
