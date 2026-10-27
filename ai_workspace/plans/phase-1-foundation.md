# Phase 1: knowledge foundation

**Source:** [AEKS guide](../../aerospace_engineering_llm_wiki_complete_guide.md), especially sections 10 and 13.

**Status:** Technical pilot completion criteria met 2026-10-27; qualified review and prospective validation remain open.

## Goal

Establish a source-aware, navigable aerospace wiki and test it on fundamental aerodynamics before adding broader disciplines or automation.

## Work sequence

1. **Repository foundation — done.** Create the guide's main folders, `AGENTS.md`, README, templates, index, log, learning records, and AI workspace.
2. **First source ingestion — done for five introductory NASA Glenn pages.** Record provenance and limitations; create connected dynamic-pressure, lift, drag, Reynolds-number, and Mach-number pages.
3. **Independent evidence — done for definitions and a bounded dataset.** MIT OCW lecture 8 was integrated with the NASA Glenn lift page; notation and reference-area distinctions are recorded. NACA TN 1270 supplies geometry and experimental lift quantities for seven specified wings.
4. **Remaining pilot knowledge — introductory coverage done.** Fluid properties, continuum, conservation, Bernoulli, boundary layers, airfoil theory, and finite-wing aerodynamics now have source-linked pages.
5. **Practical check — done as an illustrative example.** The wing-lift calculation saves inputs, code, outputs, checks, and unvalidated status.
6. **Pilot evaluation — done within stated scope.** Tests A–C and the later NACA benchmark extension are recorded in [the pilot review](../reviews/aerodynamics-pilot.md). The published comparison is retrospective and is not an independent validation of AEKS code. Prospective validation and qualified engineering review remain open.

## Completion criteria

- Every technical page links to a source note or is clearly marked as a derivation/hypothesis.
- Important equations define symbols, units, assumptions, reference conventions, and limits.
- Cross-links, index entries, and local Markdown links resolve.
- At least two independent sources on lift are integrated without duplicate concept pages.
- The wing-lift example is reproducible and its verification and validation status are explicit.
