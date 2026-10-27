# Bernoulli equation — restricted steady form

**Status:** Derived from the sourced inviscid momentum relation

**Validation:** Analytical derivation and dimensional check only

## Relation

$$p+\frac12\rho V^2= B$$

along a streamline for steady, inviscid, constant-density flow with body-force potential and shaft-work terms omitted. For irrotational flow $B$ is uniform in a connected region; rotational flow can have a different $B$ on different streamlines.

## Symbols and units

| Symbol | Meaning | SI unit |
|---|---|---|
| $p$ | Static pressure | Pa |
| $\rho$ | Constant density | kg/m³ |
| $V=|\mathbf{u}|$ | Local speed | m/s |
| $B$ | Constant under stated conditions | Pa |

## Assumptions and conventions

$V$ is a magnitude, so the scalar equation needs no directional sign. Pressures must share a datum. There is no reference area or length. The coordinates can be any consistent inertial frame for the steady flow. Density is constant, viscosity and body-force terms are neglected, and the flow is steady.

## Derivation, Source, and checks

From steady inviscid momentum without body force, $\rho(\mathbf{u}\cdot\nabla)\mathbf{u}=-\nabla p$. Project on a streamline and use $\mathbf{u}\cdot\nabla V=V\,dV/ds$ to obtain $dp+\rho V\,dV=0$. Integrating with constant $\rho$ gives the relation above. [MIT 16.100 lecture 12, pp. 1–2](../../sources/source-notes/mit-ocw-16-100-lecture-12.md) provides the source derivation and rotational-flow distinction. Both terms have pressure units; if speed increases along a streamline, static pressure decreases within the assumptions. These checks do not validate a real-flow model.

## Limits and connections

Do not use across losses, work input, appreciable density change, or unsteady flow without an appropriate extension. See [conservation of momentum](../concepts/conservation-of-momentum.md), [dynamic pressure](dynamic-pressure.md), and [the concept page](../concepts/bernoulli-equation.md).
