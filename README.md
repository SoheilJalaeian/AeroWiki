# Aerospace Engineering Knowledge System

A local-first aerospace engineering wiki, research notebook, and calculation workspace. Its design follows [the project guide](aerospace_engineering_llm_wiki_complete_guide.md). The current scope is the **Phase 1 foundation** and a small aerodynamics pilot; the full curriculum, source library, and simulation stack are future work.

## Start here

1. Open [index.md](index.md) for the current knowledge map.
2. Read [AGENTS.md](AGENTS.md) before adding sources or technical conclusions.
3. Use [ai_workspace/README.md](ai_workspace/README.md) for intake, plans, and reviews.
4. Put original documents in `raw/` without altering them. Record web sources in `sources/source-notes/`.
5. Use a template from `templates/`, link new knowledge to its evidence, and update `index.md` and `log.md`.

Obsidian can open this repository as a vault; Markdown links also work in GitHub and many editors. Git is initialized locally. No remote or Obsidian configuration is required to read the files.

## Boundaries

The aerodynamics pilot combines NASA Glenn educational pages, reviewed MIT OpenCourseWare notes, and a preserved NACA wind-tunnel report. Its NACA benchmark audit is a retrospective check of published values, not an independently validated aircraft model. Future textbook or paper ingestion requires actual access to those materials. `engineering/` results carry their own verification and validation status.

## Check links

Run `python scripts/audit_repository.py` for local Markdown links and fragments, index coverage, duplicate source IDs, and key record fields. External URLs and technical correctness require separate review. `python scripts/validate_links.py` remains a simpler link-only check.
