# Change log

Append new dated entries below. Preserve previous entries.

## 2026-10-27 — Initialize AEKS

- **Operation:** Built the repository structure and initialized Git; added operating rules, templates, navigation, learning trackers, AI workflow files, and a local-link checker.
- **Sources involved:** Project guide; NASA Glenn Research Center web pages on dynamic pressure, lift equation, drag equation, similarity parameters, and the role of the Mach number (see source notes).
- **Pages created:** Five source notes, five concept pages, five equation pages, `index.md`, and supporting workflow documents.
- **Pages updated:** None; this is the initial state.
- **Technical decisions:** Keep the pilot limited to source-supported coefficient relations. Use relative Markdown links, SI units, and explicit validation status. Treat NASA Glenn's educational pages as introductory sources, not validation evidence.
- **Unresolved issues:** No independent second source, textbook chapters, experimental data, or numerical validation has been ingested. The remaining pilot topics and initial wing-lift calculation are queued.

## 2026-10-27 — Plan the full AEKS build

- **Operation:** Analyzed the project guide and repository baseline; created a phased full build plan with architecture, deliverables, exit checks, quality gates, and decision points.
- **Sources involved:** Internal project guide, operating rules, status, phase-1 plan, and existing repository files. No new technical source was ingested.
- **Pages created:** `ai_workspace/plans/full-build.md`.
- **Pages updated:** `index.md`, `ai_workspace/status.md`, and this log.
- **Technical decisions:** Keep Markdown, local files, and Git as the core; require source-to-result traceability and separate verification from validation; add automation after the pilot demonstrates a need.
- **Unresolved issues:** User priorities, first applied project, source access, and review authority remain to be chosen when they affect execution.

## 2026-10-27 — Complete aerodynamics pilot draft and repository checks

- **Operation:** Audited the baseline and prior uncommitted planning work; added a contributor checklist, a stronger repository auditor with intentional fixtures, independent lift evidence, introductory remaining pilot topics, and a reproducible illustrative wing-lift calculation.
- **Sources involved:** MIT OpenCourseWare 16.01 F1 and 16.100 lectures 6, 8, 12, 15, and 17; NASA Glenn Boundary Layer; existing NASA Glenn lift and dynamic-pressure pages. Each new source has a note stating the actual reviewed scope and limits. No raw original was downloaded or modified.
- **Pages created:** Seven source notes; seven concept pages; one Bernoulli equation page; wing-lift calculation inputs, code, results, and README; foundation audit, contributor checklist, and aerodynamics pilot review; repository auditor and fixture tests.
- **Pages updated:** Canonical lift and dynamic-pressure pages, NASA Glenn lift source note, existing equation limits, index, README, full-build and phase-1 plans, status, source queue, open issues, and this log.
- **Technical decisions:** Treat MIT's wing $C_L$ and section $c_l$ distinctly; interpret NASA's $C_l$ in the context of its stated wing area. Keep calculation inputs illustrative and label outputs physically unvalidated. Use the restricted Bernoulli form with explicit assumptions.
- **Checks:** `python scripts/audit_repository.py`, `python -m unittest discover -s scripts -p 'test_*.py'`, `python engineering/calculations/wing-lift/calculate.py`, and `git diff --check` were run; see pilot review for engineering scope.
- **Unresolved issues:** No measured wing coefficient dataset, predictive validation, or qualified review; first applied project and user research priority remain unspecified.

## 2026-10-27 — Add bounded NACA wing benchmark and close Phase 1 technical criteria

- **Operation:** Preserved and reviewed NACA Technical Note 1270; transcribed its seven smooth-wing lift comparison rows; added a reproducible retrospective benchmark audit; integrated the evidence into the lift and finite-wing pages; updated the repository auditor to require validation-record index coverage.
- **Sources involved:** NACA-TN-1270, *Experimental and Calculated Characteristics of Several NACA 44-Series Wings with Aspect Ratios of 8, 10, and 12 and Taper Ratios of 2.5 and 3.5* (May 1947). The original NTRS PDF is stored unchanged under `raw/technical-reports/`; its SHA-256 is recorded in the source note.
- **Pages created:** NACA source note; benchmark data, analysis script, results, and README under `engineering/validation/naca-tn-1270-lifting-line/`.
- **Pages updated:** Lift and finite-wing concepts, index, README, Phase 1 and full-build plans, project status, source queue, open issues, pilot review, repository auditor, and this log.
- **Technical decisions:** Treat Table II values as configuration-specific experimental evidence. Report discrepancy metrics without a pass/fail threshold because the source was selected after results were visible and the table does not state measurement uncertainty. Do not present the audit as an independent implementation validation.
- **Checks:** Visually inspected rendered title, method, Table I, and Table II pages; ran the benchmark script, repository audit and unit fixtures, both engineering calculations, and `git diff --check`.
- **Unresolved issues:** The illustrative wing-lift output remains physically unvalidated; no AEKS lifting-line implementation or prospectively defined validation exists; qualified review, a first applied project, and a personal learning assessment remain open.

## 2026-12-20 — AeroWiki v1.0 offline dashboard

- Added a searchable reader for the 33 indexed technical records, an interactive map of Markdown links, an equation carousel, bookmarks and a local study checklist.
- Connected the lift calculator and NACA comparison to the existing engineering records. Preserved the source documents and retained the limits on interpretation. The generated aircraft illustration is decorative.
- Added a dashboard data generator, regression tests, setup instructions and a preview. Updated the index, project status and contributor checklist.
- Checked desktop and mobile layouts in headless Chrome, opened all 33 pages, compared the calculator with the saved baseline and eight sensitivity results, and checked all seven wings across three metrics. Re-ran the Python examples, repository audit, dashboard freshness check and unit tests.
- The release covers navigation and reproducibility. Physical validation, qualified review and the first applied project remain open.
