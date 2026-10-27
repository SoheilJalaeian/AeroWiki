# Aerospace Engineering Knowledge System (AEKS)

*A complete blueprint for adapting Andrej Karpathy's LLM Wiki to aerospace engineering*

**Original inspiration:** [Andrej Karpathy's LLM Wiki proposal](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

---

## Introduction: Building an Aerospace Engineering Knowledge System

Instead of building only an AI-maintained encyclopedia of aerospace engineering, build an **AI-powered aerospace engineering knowledge and research environment**.

The system should:

- Organize textbooks, research papers, NASA technical reports, lecture notes, and engineering standards.
- Develop connections between aerodynamics, propulsion, structures, flight dynamics, control systems, and orbital mechanics.
- Cross-reference equations, assumptions, derivations, and physical models.
- Connect theoretical concepts to actual aircraft, spacecraft, engines, and engineering projects.
- Integrate Python simulations, MATLAB scripts, CFD studies, and other computational engineering work.
- Identify contradictions, knowledge gaps, research questions, and opportunities for investigation.
- Become more useful as you study, conduct research, and complete projects.

The ultimate goal is a **personal aerospace engineering research assistant backed by a continuously evolving technical knowledge base**.

## 1. Understanding Karpathy's Core Idea

A conventional retrieval-augmented generation (RAG) workflow often retrieves relevant passages and generates an answer, but does not preserve the synthesized answer as reusable knowledge:

```text
              USER QUESTION
                    |
                    v
             Search Documents
                    |
                    v
            Retrieve Passages
                    |
                    v
             Generate Answer
                    |
                    v
                Finished
```

An LLM Wiki instead maintains persistent knowledge, updating it as new sources and useful synthesis arrive:

```text
             NEW KNOWLEDGE
                   |
                   v
          AI Knowledge Agent
                   |
                   v
        PERSISTENT KNOWLEDGE
                 WIKI
                   |
          +--------+--------+
          |        |        |
          v        v        v
       Concepts  Entities  Synthesis
          |        |        |
          +--------+--------+
                   |
                   v
            USER QUESTIONS
                   |
                   v
          NEW INSIGHTS ADDED
             BACK TO WIKI
```

**The distinction:** knowledge accumulates rather than being repeatedly reconstructed.

The architecture has three principal layers:

| Layer | Responsibility |
|---|---|
| Raw sources | Preserve original documents and source material. |
| Wiki | Maintain interconnected, AI-generated knowledge pages. |
| Schema and operating instructions | Define how the AI reads, updates, validates, and organizes knowledge. |

Core operations include **ingestion**, **querying**, and periodic maintenance or **linting**. An index and chronological log support those operations.

For aerospace engineering, preserve these principles and introduce an additional engineering computation and validation workspace.

## 2. Proposed Architecture: Aerospace Engineering Knowledge System (AEKS)

Organize the system into five connected layers:

```text
+------------------------------------------------------+
|                       YOU                            |
|                                                      |
|         Learn | Research | Design | Simulate         |
+-----------------------+------------------------------+
                        |
                        v
+------------------------------------------------------+
|               AI ENGINEERING AGENT                   |
|                                                      |
|  Codex / Claude Code / Other File-Capable Agent      |
|                                                      |
|  - Research and synthesis                            |
|  - Mathematical reasoning                            |
|  - Knowledge integration                             |
|  - Code assistance                                   |
|  - Consistency checking                              |
+------------+-----------------------+-----------------+
             |                       |
             v                       v
+-----------------------+ +----------------------------+
|    KNOWLEDGE WIKI     | | ENGINEERING WORKSPACE      |
|                       | |                            |
| - Mathematics         | | - Python                   |
| - Aerodynamics        | | - MATLAB / Simulink        |
| - Propulsion          | | - CFD                      |
| - Structures          | | - CAD                      |
| - Flight dynamics     | | - Numerical models         |
| - Orbital mechanics   | | - Experiments              |
| - Control systems     | | - Validation reports       |
+------------+----------+ +-------------+--------------+
             |                          |
             +-------------+------------+
                           |
                           v
+------------------------------------------------------+
|            SOURCE AND EVIDENCE LAYER                 |
|                                                      |
| - Textbooks           - Research papers              |
| - NASA reports        - Engineering standards        |
| - Lecture notes       - Experimental datasets        |
| - Technical manuals   - Published specifications     |
+-----------------------+------------------------------+
                        |
                        v
+------------------------------------------------------+
|            PERSISTENCE AND VERSIONING                |
|                                                      |
|                 Markdown + Git                       |
|                 Obsidian Interface                   |
|                 Local File Storage                   |
+------------------------------------------------------+
```

The engineering workspace is crucial. The system should help you:

1. Understand governing equations.
2. Identify assumptions.
3. Reproduce published calculations.
4. Implement numerical models.
5. Compare results against reference data.
6. Store verified and validated findings for future reuse.

This changes the system from a reference library into a learning, research, and engineering environment.

## 3. Organizing the Aerospace Engineering Knowledge Base

Start with twelve major subject areas:

| Domain | Example topics |
|---|---|
| 01. Engineering Mathematics | Calculus, differential equations, linear algebra, numerical methods |
| 02. Engineering Mechanics | Statics, dynamics, vibrations, rigid-body mechanics |
| 03. Fluid Mechanics | Conservation laws, viscosity, turbulence, compressible flow |
| 04. Aerodynamics | Airfoils, wings, boundary layers, shocks, drag prediction |
| 05. Aerospace Propulsion | Gas turbines, thermodynamic cycles, rocket engines, nozzles |
| 06. Flight Mechanics | Aircraft performance, stability, maneuvering, aircraft dynamics |
| 07. Guidance, Navigation & Control | State-space models, feedback control, estimation, autopilots |
| 08. Aerospace Structures | Stress analysis, elasticity, fatigue, composites, aeroelasticity |
| 09. Orbital Mechanics | Keplerian orbits, perturbations, maneuvers, trajectory design |
| 10. Spacecraft Engineering | Attitude control, power, thermal management, communications |
| 11. Aerospace Systems Engineering | Requirements, optimization, reliability, verification and validation |
| 12. Computational Engineering | Numerical simulation, CFD, finite element analysis, multidisciplinary optimization |

These categories are starting points, not rigid boundaries. The most valuable knowledge often connects multiple disciplines.

For example, **dynamic pressure** is

$$
q=\frac{1}{2}\rho V^2.
$$

```text
                 DYNAMIC PRESSURE
                        |
         +--------------+--------------+
         |              |              |
         v              v              v
    Aerodynamics    Structures    Flight Mechanics
         |              |              |
         v              v              v
    Lift & Drag    Aeroelasticity   Flight Envelope
         |              |              |
         +--------------+--------------+
                        |
                        v
                VEHICLE DESIGN
```

When you study the concept through one source, the agent should update its page and link it to other relevant domains. As you study aeroelasticity or flight-envelope design, the same page acquires more valuable connections.

## 4. Recommended Folder Structure

Keep the system in a Git repository and point Obsidian at the knowledge-base directory (or the repository root, if preferred):

```text
aerospace-engineering/
|
|-- AGENTS.md
|-- README.md
|-- index.md
|-- log.md
|
|-- raw/
|   |-- textbooks/
|   |-- research-papers/
|   |-- technical-reports/
|   |-- standards/
|   |-- lectures/
|   |-- datasets/
|   `-- assets/
|
|-- wiki/
|   |-- foundations/
|   |   |-- mathematics/
|   |   |-- physics/
|   |   |-- mechanics/
|   |   `-- thermodynamics/
|   |-- disciplines/
|   |   |-- fluid-mechanics/
|   |   |-- aerodynamics/
|   |   |-- propulsion/
|   |   |-- flight-mechanics/
|   |   |-- guidance-navigation-control/
|   |   |-- structures-materials/
|   |   |-- orbital-mechanics/
|   |   |-- spacecraft-systems/
|   |   `-- systems-engineering/
|   |-- concepts/
|   |-- equations/
|   |-- methods/
|   |-- vehicles/
|   |-- components/
|   |-- comparisons/
|   |-- syntheses/
|   `-- open-questions/
|
|-- sources/
|   `-- source-notes/
|
|-- engineering/
|   |-- simulations/
|   |-- calculations/
|   |-- experiments/
|   |-- validation/
|   `-- reusable-models/
|
|-- projects/
|   |-- aircraft-design/
|   |-- rocket-design/
|   |-- spacecraft-design/
|   `-- research/
|
|-- learning/
|   |-- learning-objectives.md
|   |-- concept-mastery.md
|   |-- solved-problems/
|   |-- misconceptions/
|   |-- derivation-practice/
|   `-- study-roadmap.md
|
|-- templates/
|   |-- concept.md
|   |-- equation.md
|   |-- source.md
|   |-- component.md
|   `-- project.md
|
`-- scripts/
    |-- ingest.py
    |-- search.py
    |-- lint.py
    `-- validate_links.py
```

**Note:** Script names are proposed future utilities, not claims that those scripts already exist.

### Why separate source notes, concepts, equations, and projects?

A textbook chapter explaining lift should not merely become `Chapter 4 - Lift.md`. It should update multiple reusable knowledge objects:

```text
sources/source-notes/textbook-chapter-04.md
                     |
                     v
wiki/concepts/lift.md
wiki/concepts/lift-coefficient.md
wiki/concepts/angle-of-attack.md
                     |
                     v
wiki/equations/lift-equation.md
                     |
                     v
wiki/disciplines/aerodynamics/finite-wing-theory.md
                     |
                     v
projects/aircraft-design/wing-sizing.md
```

- **Source notes** preserve what original documents say.
- **Concept pages** combine information from multiple sources.
- **Equation pages** record mathematical relationships, conditions, and derivations.
- **Project pages** record engineering applications and results.

## 5. Equation Intelligence: The Most Important Engineering Adaptation

Treat equations as first-class knowledge objects. Aerospace knowledge is mathematical, and the system must record **which equation applies, under which assumptions, and with what limitations**.

### Example: `wiki/equations/lift-equation.md`

#### Governing relation

$$
L=\frac{1}{2}\rho V^2 S C_L=qSC_L,
$$

where

$$
q=\frac{1}{2}\rho V^2.
$$

#### Variables

| Symbol | Description | SI units |
|---|---|---|
| $L$ | Aerodynamic lift | N |
| $q$ | Dynamic pressure | Pa |
| $\rho$ | Fluid density | kg/m³ |
| $V$ | Speed relative to the fluid | m/s |
| $S$ | Reference area | m² |
| $C_L$ | Lift coefficient | Dimensionless |

#### Physical interpretation

Lift is expressed as the product of dynamic pressure, reference area, and lift coefficient.

#### Assumptions and conventions

- The standard relation uses the conventional definition of dynamic pressure.
- The reference area must be defined consistently.
- The lift coefficient depends on geometry and flow conditions.
- The definition can be applied to steady and unsteady forces using consistently defined coefficients.
- This relation does **not** predict $C_L$ by itself; a separate model, computation, or measurement is required.

#### Connections

- `[[Dynamic Pressure]]`
- `[[Lift Coefficient]]`
- `[[Angle of Attack]]`
- `[[Finite Wing Theory]]`
- `[[Aircraft Performance]]`
- `[[Wing Sizing]]`

#### Applications

- Preliminary wing sizing
- Aircraft performance calculations
- Aerodynamic load estimation
- Flight-envelope analysis

#### Validation status

- Dimensional consistency: checked
- Source provenance: required
- Numerical example: pending verification
- Applicability limits: documented

A large collection of equations is less useful than a smaller collection whose assumptions, validity, and evidence are carefully tracked.

## 6. Rules for the AI Engineering Agent

The agent should follow several non-negotiable principles.

### Rule 1: Never invent engineering evidence

Every externally sourced technical claim must be traceable. Distinguish between direct source statements, mathematical derivations, numerical results, engineering approximations, and hypotheses. An AI explanation is not experimental validation.

### Rule 2: Preserve assumptions

For example, the familiar Bernoulli relation,

$$
p+\frac{1}{2}\rho V^2+\rho gz=\text{constant},
$$

has assumptions such as steady, incompressible, inviscid flow along a streamline; additional conditions are required for a common constant across streamlines. Do not apply it indiscriminately where the assumptions fail.

### Rule 3: Track units and reference frames

Record SI versus imperial units, reference frames, coordinate and sign conventions, reference dimensions, and nondimensionalization choices. Distinguish body-frame quantities from inertial-frame quantities.

### Rule 4: Preserve source disagreements

When two references present different coefficients or equations, investigate different assumptions, normalizations, approximations, and genuine disagreements. Do not silently delete the discrepancy.

### Rule 5: Separate computed and validated results

A Python simulation producing a plausible drag coefficient is not automatically validated. Track comparisons with analytical solutions, experiments, benchmarks, and independent implementations.

### Rule 6: Maintain traceability

```text
SOURCE DOCUMENT
      |
      v
TECHNICAL CLAIM
      |
      v
MATHEMATICAL MODEL
      |
      v
IMPLEMENTATION
      |
      v
VALIDATION EVIDENCE
      |
      v
ENGINEERING CONCLUSION
```

## 7. Complete Starter `AGENTS.md`

Copy the contents of the following fenced block into a standalone file named `AGENTS.md` at your repository root.

````markdown
# Aerospace Engineering Knowledge System

## Mission

You are the AI knowledge engineer responsible for maintaining a persistent, interconnected aerospace engineering knowledge base.

Your purpose is to support the user's education, technical research, engineering analysis, simulation work, and multidisciplinary understanding of aerospace engineering.

The knowledge base follows the principles of Andrej Karpathy's LLM Wiki architecture.

You are responsible for maintaining the wiki, integrating sources, establishing cross-references, and preserving the history of knowledge development.

The user controls research direction, source selection, and final engineering decisions.

## 1. Core Architecture

The repository consists of three primary knowledge layers and an engineering workspace.

### Raw Sources

Location: `raw/`

Contains original reference material, including textbooks, papers, technical reports, datasets, and engineering documents.

Treat these files as immutable.

Never modify original sources during ingestion.

Preserve source filenames and maintain provenance.

### Knowledge Wiki

Location: `wiki/`

Contains AI-maintained Markdown pages describing aerospace engineering knowledge.

Organize knowledge into concepts, equations, methods, components, vehicles, disciplines, comparisons, and syntheses.

Avoid duplicating explanations unnecessarily.

Use internal Markdown links to establish meaningful relationships between pages.

### Source Notes

Location: `sources/source-notes/`

Contains structured descriptions of ingested material.

Every source note should include:

- Title
- Author or organization
- Publication date, if known
- Source type
- Original file path or URL
- Source identifier
- Relevant pages or sections
- Key contributions
- Limitations
- Related wiki pages

Never fabricate bibliographic information or page references.

### Engineering Workspace

Location: `engineering/`

Contains calculations, scripts, simulation models, experiments, and validation artifacts.

Engineering results must be distinguished from theoretical claims and source summaries.

## 2. Fundamental Principles

### Source Fidelity

Preserve the original meaning of technical material.

Do not invent citations, equations, numerical values, experimental findings, or technical specifications.

Clearly distinguish sourced facts from deductions and hypotheses.

If a claim cannot be verified, mark it as unverified.

### Mathematical Integrity

For every important equation, record:

1. Mathematical expression in LaTeX.
2. Definition of all variables.
3. Units.
4. Assumptions.
5. Applicable physical regime.
6. Coordinate and sign conventions, where relevant.
7. Derivation or reference.
8. Known limitations.
9. Related equations.
10. Engineering applications.

Check dimensional consistency whenever possible.

Do not assume that a dimensionally consistent equation is necessarily physically correct.

### Engineering Validation

Never equate successful code execution with physical validation.

Distinguish:

- Analytical verification
- Numerical verification
- Code testing
- Comparison with reference solutions
- Experimental validation
- Unverified computational predictions

Record the status of each engineering result.

### Intellectual Honesty

Identify disagreements between sources.

Preserve conflicting interpretations until they can be resolved.

Do not manufacture consensus.

Treat assumptions, uncertainties, and model limitations as important knowledge.

### Knowledge Connectivity

Prefer an interconnected knowledge graph over isolated source summaries.

Identify relationships between engineering concepts, mathematical models, physical systems, and design applications.

Create new pages when a concept has enough independent significance to justify one.

Avoid creating unnecessary pages for trivial variations of existing concepts.

## 3. Source Ingestion Workflow

When the user requests ingestion:

1. Identify and register the source.
2. Check whether it has already been ingested.
3. Read the source, including relevant figures, equations, and tables when accessible.
4. Identify important technical concepts and claims.
5. Locate existing related wiki pages.
6. Create a structured source note.
7. Update relevant concept and equation pages.
8. Create new pages only where justified.
9. Add meaningful cross-references.
10. Record disagreements, uncertainties, and gaps.
11. Update `index.md`.
12. Append a record to `log.md`.
13. Summarize all changes for the user.

If essential figures, equations, or pages cannot be read reliably, flag those omissions.

Do not claim to have completely processed a source when relevant content was inaccessible.

## 4. Query Workflow

When answering a question:

1. Read `index.md`.
2. Identify relevant wiki pages.
3. Consult source notes and raw material where necessary.
4. Synthesize a technically rigorous answer.
5. Cite original sources where possible.
6. State relevant assumptions and uncertainties.
7. Identify useful connections to other subjects.
8. Suggest whether the resulting synthesis should become a permanent wiki page.

When authorized, save substantive new analyses to the wiki and update the index and log.

Do not silently convert unsupported conversational speculation into established knowledge.

## 5. Engineering Computation Workflow

When performing engineering calculations:

1. Define the engineering problem.
2. Specify inputs and units.
3. State modeling assumptions.
4. Identify governing equations.
5. Explain the chosen numerical or analytical method.
6. Implement the calculation.
7. Perform appropriate unit and sanity checks.
8. Check convergence or numerical sensitivity where relevant.
9. Compare results with independent references when available.
10. Document limitations and uncertainty.
11. Save reproducible artifacts.
12. Link the results to relevant wiki pages.

Never describe a model as validated unless appropriate validation evidence exists.

## 6. Wiki Maintenance

Periodically inspect the wiki for:

- Broken links
- Orphan pages
- Duplicated concepts
- Inconsistent terminology
- Contradictory technical statements
- Equations with missing assumptions
- Undefined symbols
- Inconsistent units
- Missing source references
- Unverified numerical results
- Outdated standards or specifications
- Important missing concepts

Report findings and implement safe corrections.

Request human review for substantive engineering disagreements.

## 7. Indexing and Logging

Maintain `index.md` as the primary navigation index.

Each entry should contain a page link and a concise description.

Maintain `log.md` as an append-only chronological record.

Log entries must describe:

- Date
- Operation
- Sources involved
- Pages created
- Pages updated
- Important technical decisions
- Unresolved issues

Never silently rewrite historical log entries.

## 8. Writing Standards

Write precise, technically rigorous explanations.

Use LaTeX for mathematical expressions.

Use SI units by default unless another convention is appropriate.

Define technical terminology.

Use clear headings and meaningful Markdown links.

Prefer explanations that connect physical intuition, mathematical formulation, and engineering application.

Preserve enough detail for advanced study while keeping pages navigable.

## 9. Safety and Review

Treat generated engineering analysis as decision-support material, not certified engineering work.

Flag calculations or recommendations affecting flight safety, structural integrity, propulsion hazards, or mission-critical systems for qualified human review.

Do not imply compliance with engineering standards without documented verification.

## 10. Primary Objective

Continuously transform curated aerospace engineering sources, questions, calculations, and research activities into a trustworthy, traceable, interconnected, and progressively more useful engineering knowledge base.
````

## 8. Where the Knowledge Should Come From

Prioritize authoritative engineering material rather than collecting random internet content.

| Priority | Source type | Examples |
|---|---|---|
| 1 | Original technical literature | NASA/NACA reports, peer-reviewed papers |
| 2 | Established engineering textbooks | Anderson, Sutton, Etkin, Stevens & Lewis |
| 3 | University course material | MIT OpenCourseWare, lecture notes |
| 4 | Engineering standards | Applicable NASA, SAE, ISO, or other standards |
| 5 | Technical documentation | Simulation software manuals, open-source tool docs |
| 6 | Secondary educational material | Tutorials, technical websites, explanatory articles |

Secondary sources can help teach a subject, but should not automatically supersede primary literature.

### Four strong starting resources

1. **[NASA Technical Reports Server (NTRS)](https://ntrs.nasa.gov/):** Historical and current NASA/NACA aerospace technical material and research reports.
2. **[MIT OpenCourseWare — 16.100 Aerodynamics](https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/):** Course material covering aerodynamic theory.
3. **[NASA Glenn — Beginner's Guide to Aeronautics](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/):** Introductory technical explanations and educational tools.
4. **[NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/):** Aerospace systems-engineering concepts and lifecycle practices.

### Textbooks to consider

| Subject | Reference |
|---|---|
| Fundamentals of aerodynamics | John D. Anderson — *Fundamentals of Aerodynamics* |
| Compressible flow | John D. Anderson — *Modern Compressible Flow* |
| Aircraft performance | John D. Anderson — *Aircraft Performance and Design* |
| Gas turbine propulsion | Mattingly — *Elements of Gas Turbine Propulsion* |
| Rocket propulsion | Sutton & Biblarz — *Rocket Propulsion Elements* |
| Flight dynamics | Etkin & Reid — *Dynamics of Flight* |
| Flight control | Stevens, Lewis & Johnson — *Aircraft Control and Simulation* |
| Orbital mechanics | Curtis — *Orbital Mechanics for Engineering Students* |

Use copies you lawfully own or access through a library. **Start with a few good sources, not the whole library.**

## 9. Practical Technology Stack

| Component | Recommendation | Purpose |
|---|---|---|
| Knowledge interface | Obsidian | Navigate Markdown, equations, and internal links |
| AI agent | Codex or Claude Code | Maintain files and run technical workflows |
| Knowledge format | Markdown + LaTeX | Portable technical notes |
| Version control | Git | Audit and revert changes |
| Programming | Python | Automation, calculation, and simulation |
| Source storage | Local filesystem | Retain original documents |
| Bibliography | Zotero | Manage citations and research sources |
| Search | Index first; hybrid search later | Find relevant material |
| Numerical analysis | NumPy, SciPy, Matplotlib | Scientific computing |

Avoid unnecessary databases, vector search services, and complicated agent frameworks at the start. A curated Markdown index can be sufficient for a modest wiki.

## 10. Five-Phase Implementation Roadmap

### Phase 1 — Build the Knowledge Foundation

**Goal:** A working, source-aware aerospace wiki.

- Create the repository and directory structure.
- Add `AGENTS.md`, a README, templates, `index.md`, and `log.md`.
- Connect Obsidian and initialize Git.
- Ingest approximately five carefully chosen technical sources.
- Begin with lift, drag, dynamic pressure, Reynolds number, and Mach number.
- Confirm that new sources update existing pages rather than creating redundant summaries.

### Phase 2 — Build Mathematical Knowledge

**Goal:** Make the system useful for solving engineering problems.

- Create equation pages with symbols, units, derivations, and assumptions.
- Link equations to concepts and real engineering problems.
- Check dimensional consistency.
- Record limits of applicability and source disagreements.

### Phase 3 — Integrate Simulations

**Goal:** Connect theory to computational engineering.

Build a simple aircraft performance model. Under steady, level flight with lift equal to weight,

$$
C_L=\frac{2W}{\rho V^2 S}.
$$

With a simple parabolic drag polar,

$$
C_D=C_{D_0}+kC_L^2,
$$

estimate drag for specified flight conditions.

Connect the code, plots, assumptions, and verification results to relevant wiki pages on lift coefficient, drag polar, induced drag, wing loading, and aircraft performance.

### Phase 4 — Build Research Capabilities

**Goal:** Support advanced technical investigation.

Develop workflows that:

- Compare technical papers.
- Investigate conflicting results.
- Distinguish model assumptions.
- Identify research gaps.
- Synthesize findings across multiple disciplines.

Example prompt:

> Compare the aerodynamic modeling assumptions used in three studies of transonic wing optimization. Identify where the models differ, what evidence supports their predictions, and which conclusions can be generalized.

### Phase 5 — Add Advanced Automation

**Goal:** Expand only after the underlying wiki is reliable.

Possible additions:

- Automated discovery of relevant papers
- Citation-graph exploration
- Equation extraction pipelines
- Semantic and hybrid search
- Automated numerical checks
- Connections to CFD and finite element software
- Research dashboards
- Specialized engineering agents

## 11. What Using the System Would Feel Like

Imagine studying compressible aerodynamics. Ask:

> Explain why shock waves form around airfoils in transonic flight, and connect the explanation to the governing equations.

The agent might find:

```text
[[Compressible Flow]]
[[Mach Number]]
[[Speed of Sound]]
[[Isentropic Flow]]
[[Normal Shock Relations]]
[[Oblique Shock Relations]]
[[Critical Mach Number]]
[[Transonic Aerodynamics]]
```

It synthesizes an explanation from those existing pages and their sources. Then you notice a gap and ask:

> Integrate drag divergence into the wiki. Connect it to critical Mach number, shock formation, boundary-layer interaction, and transonic wing design. Preserve the source references and distinguish empirical relationships from analytical results.

The agent updates the relevant pages. Later, the same material is available for commercial aircraft cruise-performance analysis. **Your previous learning becomes reusable infrastructure.**

## 12. Make This a Learning System, Not Just a Reference System

Alongside the main technical wiki, maintain a distinct record of your own understanding:

```text
learning/
|-- learning-objectives.md
|-- concept-mastery.md
|-- solved-problems/
|-- misconceptions/
|-- derivation-practice/
`-- study-roadmap.md
```

This should stay separate from technical knowledge that is intended to be generally reliable.

For example, Reynolds number is

$$
Re=\frac{\rho VL}{\mu}.
$$

Your personal learning record might look like this:

| Capability | Status |
|---|---|
| Define Reynolds number | Mastered |
| Explain its physical significance | Mastered |
| Calculate Reynolds number | Mastered |
| Apply Reynolds similarity to wind-tunnel testing | Learning |
| Explain Reynolds-number effects on transition | Needs practice |

The agent could propose derivations, exercises, and simulations targeted at specific weaknesses. Track mastery through demonstrated understanding, not pages read.

The vision is a **technical encyclopedia + engineering laboratory + personalized learning environment**.

## 13. First Pilot Project: Aerodynamics Foundation

**Initial scope:** Fundamental incompressible aerodynamics.

Create pages for:

1. Fluid properties and the continuum assumption
2. Conservation of mass
3. Conservation of momentum
4. Bernoulli's equation
5. Dynamic pressure
6. Reynolds number
7. Boundary layers
8. Lift and drag
9. Airfoil theory
10. Finite-wing aerodynamics

Use a small number of trustworthy references. Then evaluate three tasks:

### Test A — Knowledge Integration

Ingest two independent sources about lift. Confirm that the agent updates existing concept pages without producing disconnected duplicates.

### Test B — Mathematical Reliability

Ask for a derivation. Check its mathematical correctness, assumptions, and whether its citations support the claims.

### Test C — Practical Engineering

Build a simple wing-lift calculation. Document assumptions, perform checks, and connect outputs to wiki concepts.

If these tests work reliably, expand to propulsion, structures, flight dynamics, orbital mechanics, and other disciplines.

## 14. Human Oversight and Engineering Judgment

Do **not** allow the AI to silently modify all technical content without review.

A practical division of responsibilities:

- **AI maintains structure:** links, indexes, source summaries, formatting, and routine updates.
- **AI proposes technical synthesis:** derivations, comparisons, hypotheses, and cross-domain connections.
- **You review important engineering conclusions:** especially uncertain, disputed, numerically sensitive, or safety-critical work.

The system should expose where its conclusions came from. It must not substitute for qualified engineering judgment, certified methods, documented validation, or experimental testing.

## 15. Long-Term Vision

Over time, the system could contain:

- Hundreds of interconnected aerospace concepts.
- Thousands of well-documented equations and relationships.
- A curated collection of papers, textbooks, and technical reports.
- Your own tested and validated computational models.
- Connections between theory and aircraft or spacecraft.
- Technical research questions and investigations.
- A history of what you learned, derived, simulated, and verified.

Example future question:

> Given everything in my aerospace engineering knowledge base, explain the multidisciplinary trade-offs involved in designing a high-altitude, long-endurance unmanned aircraft. Identify the relevant mathematical models, competing design constraints, important uncertainties, and potential research directions.

A persistent, technically disciplined wiki can leverage years of accumulated research and coursework instead of starting from isolated documents each time.

**Core recommendation:** Build a **local-first, AI-maintained, mathematically rigorous aerospace engineering wiki** with a separate computational workspace and learning tracker.

## 16. Two Decisions to Tailor Your Implementation

### Primary goal

- **A.** Learn aerospace engineering comprehensively, as a self-directed university curriculum.
- **B.** Support a current aerospace engineering degree and coursework.
- **C.** Build a serious research repository for papers, reports, and advanced work.
- **D.** Combine all three into a lifelong aerospace engineering knowledge system.

### AI agent

Choose a file-capable agent such as **Codex**, **Claude Code**, or another tool that can read and edit a local repository, run scripts, and display file changes for review.

These choices determine how to prioritize sources, workflows, and automation.

---

## References and Starting Links

- [Andrej Karpathy — LLM Wiki proposal](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- [NASA Technical Reports Server](https://ntrs.nasa.gov/)
- [MIT OpenCourseWare — 16.100 Aerodynamics](https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/)
- [NASA Glenn — Beginner's Guide to Aeronautics](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/)
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/)

*Document format: Markdown with fenced code blocks, tables, and LaTeX equations. Suitable for Obsidian, GitHub, VS Code, and most Markdown editors.*
