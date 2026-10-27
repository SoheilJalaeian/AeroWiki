# Phase 1: knowledge foundation

**Source:** [AEKS guide](../../aerospace_engineering_llm_wiki_complete_guide.md), especially sections 10 and 13.

**Status:** In progress.

## Goal

Establish a source-aware, navigable aerospace wiki and test it on fundamental aerodynamics before adding broader disciplines or automation.

## Work sequence

1. **Repository foundation — done.** Create the guide's main folders, `AGENTS.md`, README, templates, index, log, learning records, and AI workspace.
2. **First source ingestion — done for five introductory NASA Glenn pages.** Record provenance and limitations; create connected dynamic-pressure, lift, drag, Reynolds-number, and Mach-number pages.
3. **Independent evidence — next.** Add at least one independent authoritative reference on lift and review the existing pages against it. Record any notation or scope differences.
4. **Remaining pilot knowledge.** Cover fluid properties and continuum assumption, conservation of mass and momentum, Bernoulli's equation, boundary layers, airfoil theory, and finite-wing aerodynamics. Add equation pages where their assumptions matter.
5. **Practical check.** Implement a simple wing-lift calculation with recorded inputs, units, assumptions, dimensional and sanity checks, and explicit validation status.
6. **Pilot evaluation.** Test source integration, mathematical reliability, and practical engineering as specified in the guide. Record findings in `reviews/`.

## Completion criteria

- Every technical page links to a source note or is clearly marked as a derivation/hypothesis.
- Important equations define symbols, units, assumptions, reference conventions, and limits.
- Cross-links, index entries, and local Markdown links resolve.
- At least two independent sources on lift are integrated without duplicate concept pages.
- The wing-lift example is reproducible and its verification and validation status are explicit.
