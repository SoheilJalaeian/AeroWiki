# Illustrative wing-lift calculation

**Status:** Reproducible coefficient arithmetic, physically unvalidated.

## Question and method

Given a whole-wing lift coefficient, what lift does the [coefficient relation](../../../wiki/equations/lift-equation.md) produce at a stated freestream condition? The relation $L=\tfrac12\rho V^2SC_L$ is supported by [MIT 16.100 lecture 8, p. 3](../../../sources/source-notes/mit-ocw-16-100-lecture-8.md) and [NASA Glenn's lift page](../../../sources/source-notes/nasa-glenn-lift-equation.md). It defines the coefficient representation; it does not predict $C_L$.

## Inputs and conventions

[`inputs.json`](inputs.json) contains an **illustrative** density of 1.2 kg/m³, relative freestream speed of 30 m/s, wing planform reference area of 10 m², and whole-wing $C_L=0.5$. These are chosen examples, not sourced aircraft specifications, measurements, or a validated operating point. Lift is positive perpendicular to freestream in the chosen convention; speed is a nonnegative magnitude. A real application must establish geometry, coefficient conditions, density, and flight regime independently.

## Reproduce and inspect

Run `python engineering/calculations/wing-lift/calculate.py` from the repository root with Python 3.10 or newer. No external packages are needed. The script writes [`results.json`](results.json) and prints the same JSON. It rejects nonfinite values and invalid density, area, and speed.

The baseline should give $q=540$ Pa and $L=2700$ N. The code checks algebraic regrouping $L=qSC_L$, zero-speed and zero-coefficient limits, and one-at-a-time ±10% changes for each input. Density, area, and coefficient scale linearly; the speed perturbations produce factors $0.9^2$ and $1.1^2$. Units check: Pa·m² = N. These are implementation and analytical checks, not independent physical validation.

## Scope and review

The coefficient value has no measured or predicted basis here. No stall, Reynolds/Mach dependence, finite-wing correction, weight requirement, or uncertainty distribution is evaluated. `results.json` is therefore an illustrative output only. Any aircraft design use requires suitable coefficient evidence and qualified human review.
