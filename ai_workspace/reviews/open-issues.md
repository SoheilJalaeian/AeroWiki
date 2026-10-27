# Open review issues

| Issue | Why it matters | Next action |
|---|---|---|
| NACA benchmark is retrospective and not an AEKS model reproduction | It supplies a specified wing dataset and published experiment comparison, but no criterion was fixed before seeing results and the underlying model was not reimplemented | Use it as scoped evidence only; define prospective metrics and criteria before validating the first applied model |
| Aerodynamic coefficients depend on reference conventions and conditions | A coefficient value cannot be reused blindly | Record area, flow state, and geometry with each future numeric value |
| Illustrative wing-lift output remains physically unvalidated | NACA TN 1270 does not justify the example's arbitrary geometry, flow state, or $C_L=0.5$ | Keep the example illustrative or replace its inputs only within a fully matched source regime |
| No qualified engineering review | The pilot is educational and the example uses illustrative inputs | Obtain review before consequential design use |
