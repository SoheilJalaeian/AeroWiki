# Aerodynamics pilot review

**Date:** 2026-10-27

**Status:** Technical pilot completion criteria met; qualified review pending for engineering use.

**Scope:** Guide section 13 tests A–C; repository state on this date.

## Test A — two-source knowledge integration

[NASA Glenn's lift note](../../sources/source-notes/nasa-glenn-lift-equation.md) and [MIT OCW lecture 8](../../sources/source-notes/mit-ocw-16-100-lecture-8.md) are independent organizations and both express whole-wing lift through freestream dynamic pressure and a paired reference area. The [canonical lift concept](../../wiki/concepts/lift.md) and [equation](../../wiki/equations/lift-equation.md) were updated in place. No second lift concept page was made. MIT distinguishes $C_L$ for a wing from $c_l$ for an airfoil section; NASA's $C_l$ is paired with wing area on its educational page. The notation difference is recorded without interpreting NASA's symbol as a section coefficient. **Result:** Integration check passed for definition and notation. Predictive agreement between two coefficient models was not assessed because no coefficient data was ingested.

## Test B — mathematical reliability

The [Bernoulli equation page](../../wiki/equations/bernoulli-equation.md) derives the restricted pressure–speed relation by projecting steady, inviscid, constant-density momentum along a streamline, citing [MIT lecture 12](../../sources/source-notes/mit-ocw-16-100-lecture-12.md). It specifies when one constant applies across streamlines, the omitted body-force/work terms, units, and failure conditions. The existing [lift](../../wiki/equations/lift-equation.md), [drag](../../wiki/equations/drag-equation.md), [dynamic-pressure](../../wiki/equations/dynamic-pressure.md), [Mach](../../wiki/equations/mach-number.md), and [Reynolds](../../wiki/equations/reynolds-number.md) pages were checked for symbols, units, conventions, sources, and limits. **Result:** The shown derivation and dimensional checks are internally consistent; no experimental validation follows from them. An independent technical reviewer has not signed off.

## Test C — practical engineering

The [wing-lift calculation](../../engineering/calculations/wing-lift/README.md) saves inputs, code, and [results](../../engineering/calculations/wing-lift/results.json). It gives $q=540$ Pa and $L=2700$ N for deliberately illustrative inputs. Algebraic grouping, zero-speed and zero-coefficient limiting cases, input validation, dimensional reasoning, and one-at-a-time ±10% sensitivity are documented. **Result:** Reproducibility and analytical checks passed on 2026-10-27 with Python; no physical validation has been performed. The supplied $C_L$ has no measured or predictive basis.

## Phase 0 repository audit

The [auditor](../../scripts/audit_repository.py) checks local links and heading fragments, index coverage for technical pages and calculation readmes, duplicate source IDs, and selected source/equation fields. [Fixture tests](../../scripts/test_audit_repository.py) include passing and intentionally broken cases. A clean auditor run is required before treating this draft as mechanically complete. It does not establish factual correctness, external URL availability, actual figure review, or experimental agreement.

## Benchmark extension — specified whole-wing data

[NACA TN 1270](../../sources/source-notes/naca-tn-1270.md) adds wind-tunnel geometry and lift quantities for seven unswept NACA 44-series wings. The [benchmark audit](../../engineering/validation/naca-tn-1270-lifting-line/README.md) transcribes Tables I and II and recomputes discrepancies between the report's generalized lifting-line calculations and experiments. Across seven smooth wings, mean absolute discrepancies are 1.61% for lift-curve slope, 2.69% for maximum lift coefficient, and 0.14° for zero-lift angle. **Result:** the coefficient evidence gap is closed for these documented configurations and conditions only. This is a retrospective audit of a published comparison, not an independent reimplementation or a prospective validation; Table II gives no measurement uncertainty.

## Open decisions

- For the first applied model, select independent evidence and define metrics, uncertainty handling, and acceptance criteria before comparison.
- Obtain qualified human review before design or safety-critical application.
- Select the first applied project and target regime before extending beyond this pilot.
