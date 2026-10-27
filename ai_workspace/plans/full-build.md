# AEKS full build plan

**Created:** 2026-10-27

**Status:** Proposed execution plan; planning material, not technical evidence

**Basis:** [Project guide](../../aerospace_engineering_llm_wiki_complete_guide.md), [operating rules](../../AGENTS.md), [current phase plan](phase-1-foundation.md), and repository inspection on 2026-10-27.

## 1. Target outcome

Build a local, versioned aerospace engineering knowledge system that can answer source-backed questions, preserve reusable equations and derivations, reproduce calculations, compare models with independent evidence, and show what remains uncertain. It should support learning and design investigation while leaving technical decisions to the user and qualified reviewers.

The system is **complete as a platform** when the workflows below are usable and checked end to end across representative disciplines. A complete encyclopedia is not a practical finish line; breadth grows from user-selected questions, sources, and projects. Do not equate a large page count with reliability.

### Success criteria for the full platform

1. A new source can be registered, checked for duplicates, read to a stated extent, traced through a source note into existing wiki pages, and found from the index.
2. A user question can be answered from the index, wiki, source notes, and originals, with assumptions and unresolved claims visible.
3. An important equation has symbols, SI units, reference conventions, assumptions, regime, provenance or derivation, dimensional checks, limits, and related applications.
4. A calculation can be rerun from saved inputs and code; numerical verification and physical validation have separate evidence and labels.
5. A project can trace a conclusion back through result, model, equation, claim, and source, including any review decision.
6. Routine checks catch broken links, missing metadata, duplicates or orphans, undefined symbols, and unsupported validation language before changes are accepted.
7. Learning records show demonstrated capability separately from general engineering claims.

## 2. Current baseline and gaps

| Area | Present in repository | Gap to close |
|---|---|---|
| Structure | `raw/`, `sources/`, `wiki/`, `engineering/`, `projects/`, `learning/`, and `ai_workspace/` exist; one NACA report is preserved in `raw/` | Most discipline, project, and raw-source folders remain placeholders |
| Technical content | Thirteen source notes, twelve concept pages, and six equation pages cover the introductory aerodynamics pilot | Breadth outside the pilot and deeper method pages remain open |
| Navigation and history | `index.md`, append-only `log.md`, README, local Git, and index-coverage checks for technical/source records | Index grows manually; terminology and broader cross-reference coverage are not audited |
| Quality tools | Repository auditor checks links, fragments, index coverage, source IDs/fields, and selected equation fields; fixture tests exercise failures | It cannot establish citation support, terminology consistency, numerical correctness, or validation adequacy |
| Computation | Reproducible illustrative wing-lift arithmetic and a seven-row NACA published benchmark audit | No independently implemented aerodynamic model, prospective validation, simulation, or applied project |
| Learning | Proposed objectives and study sequence | No user-selected goal or demonstrated mastery record |

These observations describe the repository as inspected on 2026-10-27. They do not assess the correctness of the linked external sources beyond the existing notes.

## 3. Architecture and record contracts

Keep Markdown, LaTeX, local files, and Git as the core. Introduce extra infrastructure only after a measured workflow problem justifies it.

| Record | Purpose and minimum content | Authority boundary |
|---|---|---|
| `raw/` original | Original filename, unmodified bytes; optional checksum in source note | Primary material; access rights and restrictions still apply |
| `sources/source-notes/` | Stable source ID, title, author/organization, known date, type, path/URL, reviewed sections, claims, omissions, limitations, related pages | Records what was actually reviewed; not an independent source |
| `wiki/` | One canonical page per reusable concept, equation, method, component, or synthesis; links to claim-level evidence where practical | Sourced statement, derivation, approximation, hypothesis, and disagreement stay distinguishable |
| `engineering/` | Inputs with units and provenance, environment/dependencies, method, runnable code, outputs, checks, sensitivity, verification, validation status | Code execution and unit checks are not physical validation |
| `projects/` | Question, requirements and decision context, assumptions, options, analyses, trade-offs, review, conclusion | Project outcome applies only to its stated configuration and evidence |
| `learning/` | Goal, exercise, attempted solution, feedback, demonstrated capability | Personal progress; never cited as general technical authority |
| `ai_workspace/` | Intake, plans, operational decisions, review issues, status | Process memory; never technical evidence |

Use relative Markdown links and stable, descriptive filenames. Source IDs and page paths must not be silently reassigned; when a page is renamed, update inbound links and record the change. Keep `index.md` concise with a description for every linked page. Append to `log.md` for substantive changes.

### Evidence chain

For a substantive engineering conclusion, record the chain **original source or data → source note and exact location → wiki claim/equation → model and inputs → reproducible result → verification/validation comparison → project conclusion**. Mark a missing link explicitly rather than filling it by inference. For calculations, record the coordinate frame, sign convention, reference area or length, unit system, valid regime, and uncertainty where relevant.

## 4. Build sequence

The phases are ordered by dependency. A phase can continue in a narrow domain while later work starts in another, but its exit checks must be met before relying on its outputs for consequential conclusions.

### Phase 0 — Make the foundation dependable

**Work**

- Review current pages against `AGENTS.md` and templates; preserve the original guide as planning context.
- Define a short contributor checklist for source ingestion, wiki edits, equations, calculations, and log/index updates. Give every new record a clear status.
- Extend repository checks incrementally: local links and fragments, index reachability/orphans, duplicate source IDs, required source-note fields, and required equation fields. Report findings without silently inventing missing content.
- Add a small set of intentional checker fixtures so failures and passes are meaningful. Run checks locally before each content batch; add CI only if a remote repository and runner become useful.
- Choose a reproducible Python environment for calculation tooling when the first calculation needs packages; pin direct dependencies and document the run command.

**Deliverables:** workflow checklist, stronger lint/check commands, documented tooling, baseline review report.

**Exit check:** a clean check run; a deliberately broken link/metadata example is detected; current content has no unreviewed blocking findings.

### Phase 1 — Finish the aerodynamics pilot and prove ingestion

**Work**

1. Select an accessible, independent technical source on lift. Register exact bibliographic details and reviewed sections. Compare its force definition, coefficient notation, reference area, flow assumptions, and limits with the existing NASA Glenn pages. Update the canonical lift pages and record disagreements rather than creating a second lift page.
2. Add source-backed material in dependency order: fluid properties and continuum assumption; conservation of mass and momentum; Bernoulli and its conditions; boundary layers; airfoil theory; finite-wing effects. Create separate equation pages only when the relation needs explicit assumptions or recurring use.
3. Review the existing dynamic-pressure, Reynolds-number, Mach-number, lift, and drag pages against the new context. Distinguish a force coefficient identity from a model that predicts its coefficient.
4. Implement a simple wing-lift calculation in `engineering/calculations/` with saved inputs, unit and limiting-case checks, a sensitivity check for uncertain inputs, and a rerun command. Use a justified coefficient input; do not present the coefficient relation as a predictor of coefficient values.
5. Run the guide's three pilot evaluations: two-source knowledge integration, checked derivation, and reproducible practical calculation. Save outcomes and unresolved issues in `ai_workspace/reviews/`.

**Deliverables:** independent lift source note, integrated pilot pages, reproducible wing-lift example, pilot review report.

**Exit check:** each technical claim is linked to evidence or labeled as derivation/hypothesis; equations have conventions and limits; no disconnected duplicate lift page; computation reruns and its validation status is explicit; links/index/log pass review.

### Phase 2 — Build mathematical and engineering methods

**Work**

- Establish reusable foundations only as driven by real analyses: vector calculus, differential equations, conservation laws, dimensional analysis, numerical error, uncertainty, reference frames, and sign conventions.
- Add canonical equation and method pages for relations repeatedly used in the pilot and later projects. Derivations must show each assumption and where it enters.
- Create reusable calculation conventions: SI input representation, unit conversions at boundaries, input provenance, parameter ranges, deterministic output paths, and clear exception handling.
- Add focused tests for transformations and numerical methods where failure would change a result. Include dimensional checks, limiting cases, and independent analytical or published examples; state what each test proves.
- Maintain a comparison page when sources use different definitions or normalizations, with a resolution status and reviewer decision if needed.

**Deliverables:** mathematical foundation pages, method pages, reusable calculation pattern, verification examples.

**Exit check:** at least one complete source-to-equation-to-calculation trail can be followed without guessing units, frames, or reference dimensions.

### Phase 3 — Integrate models, simulation, and validation

**Work**

- Build a small aircraft performance model from stated steady, level-flight assumptions. Separate the lift requirement, coefficient inputs, drag polar, geometry, and atmosphere; use sourced or explicitly illustrative values only. Save configuration, code, environment, outputs, and plots together.
- Verify implementation against hand calculations, limiting cases, and an independent implementation or published benchmark where available. For iterative numerical methods, check convergence and parameter sensitivity.
- Establish a validation record format: target quantity and regime, external experiment/benchmark and its provenance, comparison metric, uncertainty, acceptance criterion set before comparing, result, and applicability limits. If appropriate evidence is absent, label the model unvalidated.
- Add further models only when they answer a user-selected question. Keep CFD, finite element, MATLAB/Simulink, and CAD integrations as adapters to this same evidence and reproducibility pattern, not parallel stores of untraceable output.

**Deliverables:** aircraft performance example, verification report, validation record or explicit evidence gap, reusable model template.

**Exit check:** a reader can reproduce the result and tell exactly which parts were analytically checked, numerically verified, compared with data, or left unvalidated.

### Phase 4 — Expand across disciplines through projects

Use a **vertical slice** for each new discipline: one bounded question, a small set of accessible authoritative sources, canonical concepts and equations, a worked calculation or comparison, and a review. Suggested order follows dependencies and user interest rather than page-count targets:

1. Flight mechanics and aircraft performance, building on aerodynamics.
2. Propulsion and thermodynamics.
3. Structures and materials, including loads and failure modes.
4. Guidance, navigation, and control, including frames and dynamic models.
5. Orbital mechanics and spacecraft systems.
6. Systems engineering and multidisciplinary trade-offs across the previous slices.

For every slice, define the regime, quantities, sources, model limits, and review questions before writing pages. Create comparisons and syntheses when at least two sources or domains contribute something distinct. Keep standards and specifications versioned and time-scoped; do not claim compliance from a summary alone.

**Deliverables:** a bounded project and traceable knowledge trail for each selected slice, plus cross-domain synthesis where supported.

**Exit check:** the same ingestion, equation, computation, review, index, and log workflow works outside aerodynamics, with no source-note duplication or unsupported validation claims.

### Phase 5 — Research workflows, learning, and selective automation

**Work**

- Add a paper-comparison workflow recording research question, methods, assumptions, datasets, uncertainty, conflicts, and what can or cannot generalize. Use `wiki/comparisons/`, `wiki/syntheses/`, and `wiki/open-questions/` only for reusable outputs.
- Tie personal learning objectives to derivations, solved problems, and corrections in `learning/`. Record mastery after demonstrated work, not after reading or page creation.
- Measure search friction and maintenance burden. If the index and text search are inadequate, add a generated metadata catalog and search CLI; consider semantic/hybrid search only after testing retrieval quality against a small query set with known relevant pages.
- Consider automated paper discovery, equation extraction, citation graphs, dashboards, or specialist agents only when a manual workflow is established and there is a clear review step for generated claims. Keep original sources and Markdown usable without the automation.
- Periodically audit stale links and external references, source coverage, unverified claims, unresolved disagreements, reproducibility, and validation scope. Record the audit and corrective actions.

**Deliverables:** research comparison example, evidence-based learning records, measured search evaluation, maintenance report, optional automation chosen from observed needs.

**Exit check:** a source comparison produces a traceable synthesis; a learning activity shows assessed understanding; any added automation improves a measured task and leaves human review visible.

## 5. Work packages that apply to every phase

### Source intake

Check for duplicate URLs, identifiers, editions, and files. Preserve originals and filenames. Record access date for web material, actual reviewed pages/sections, unreadable material, figures/tables inspected, license or access restrictions when relevant, and exact claim locations where feasible. Prefer authoritative original literature for technical decisions and use educational sources with their scope stated. Do not infer publication dates or page numbers.

### Wiki integration

Start at `index.md`; update a canonical page before creating another. Separate direct source claims, derivations, approximations, computed outputs, and hypotheses. Record source disagreements with the conditions behind each statement. Link concepts to equations, methods, projects, and source notes, but avoid links that add no useful navigation.

### Engineering evidence

For each calculation, write the problem statement, inputs and units, assumptions, governing equations, method, run command, outputs, checks, sensitivity or convergence as appropriate, and a result status. For validation, use an independent experiment or benchmark in the relevant regime and state the comparison and uncertainty. Flag safety-critical or numerically sensitive conclusions for qualified review.

### Review and release

Before accepting a content batch: run repository checks; inspect diff and source pointers; rerun changed calculations; review numerical outputs and plots when applicable; update index and append log. Put unresolved technical issues in `ai_workspace/reviews/` with an owner or next decision. Git commits should group coherent changes so evidence and conclusions can be reviewed together.

## 6. Decision gates and scope controls

The user should choose research priorities and final engineering conclusions. The build can proceed with the aerodynamics pilot while these preferences remain open:

| Decision | Needed when | Default until chosen |
|---|---|---|
| Primary emphasis: study, coursework, research, or a combination | Prioritizing sources and discipline slices | Finish the aerodynamics pilot; keep learning and research records separate |
| First applied project and target vehicle/regime | Selecting a model and validation data | Use a clearly illustrative, bounded aircraft performance example |
| Source access and copyright constraints | Ingesting textbooks, standards, or restricted datasets | Use accessible materials; preserve originals only when permitted |
| Technical review authority and acceptance criteria | Publishing or relying on safety-critical or disputed conclusions | Mark as pending qualified review; do not claim compliance or validation |
| Obsidian, remote Git, CI, and search tooling | Convenience and collaboration needs become concrete | Keep the local Markdown + Git workflow |

## 7. Near-term execution backlog

The original five tasks were completed as an introductory technical draft on 2026-10-27; see the [pilot review](../reviews/aerodynamics-pilot.md). The remaining gates are:

1. Select the first applied project and its target vehicle or configuration, regime, and source set.
2. Define prospective comparison metrics, uncertainty handling, and acceptance criteria before examining model results.
3. Obtain qualified review before applying pilot results to a consequential design.

Do not start bulk source ingestion, broad auto-generated pages, semantic search, or advanced simulation infrastructure before the pilot demonstrates reliable evidence handling.

## 8. Plan maintenance

Use [project status](../status.md) for the current phase and immediate actions; keep this file as the full build reference. Update this plan when a decision changes sequencing, a phase exit check fails, or a new project supplies a stronger priority. Log each substantive revision in [`log.md`](../../log.md). The [phase-1 plan](phase-1-foundation.md) remains the detailed pilot checklist.
