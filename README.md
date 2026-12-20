# AeroWiki

AeroWiki is a local-first aerospace engineering knowledge system (AEKS). Follow an aerodynamic concept to its equations, check the original sources, and reproduce the calculations.

**[Download v1.0](https://github.com/SoheilJalaeian/AeroWiki/releases/tag/v1.0)** · [Browse the Markdown index](index.md) · [Read the project guide](aerospace_engineering_llm_wiki_complete_guide.md)

![AeroWiki dashboard with a linked knowledge map and the lift equation](dashboard/preview.png)

## Open the dashboard

Extract the full release ZIP or clone this repository. Open [index.html](index.html) in a modern browser with JavaScript and MathML support. Keep the folder together. The dashboard runs offline without a server or installation. External source websites and GitHub links require a connection.

- Press **Ctrl K** or **⌘ K** to search 12 concepts, 6 equations, 13 source notes and 2 studies.
- Try **Lift** on the knowledge map. Open its equation, check the reference area, then use the calculator to see how speed changes lift at a fixed coefficient.
- Open **Benchmark** to compare the published calculation and wind-tunnel values for seven wings in NACA TN 1270.
- Use bookmarks, dark mode and the study roadmap. Preferences and reading progress stay in the current browser when storage is available. Moving the folder or clearing browser data may reset them.

## Work with the wiki

1. Open [index.md](index.md) for the current knowledge map.
2. Read [AGENTS.md](AGENTS.md) before adding sources or technical conclusions.
3. Use [ai_workspace/README.md](ai_workspace/README.md) for intake, plans, and reviews.
4. Put original documents in `raw/` without altering them. Record web sources in `sources/source-notes/`.
5. Use a template from `templates/`, link new knowledge to its evidence, and update `index.md` and `log.md`.

Obsidian can open this repository as a vault. Markdown links also work in GitHub and many editors.

After editing indexed technical records or engineering inputs and results, run `python scripts/build_dashboard.py` with Python 3.10 or newer and commit the updated `dashboard/data.js`. The generator reads technical entries formatted as `- [Lift](wiki/concepts/lift.md) — summary` in the index. The overview shows a selection of links. The expanded map can center on any library record.

## Boundaries

The aerodynamics pilot combines NASA Glenn educational pages, reviewed MIT OpenCourseWare notes, and a preserved NACA wind-tunnel report. Its NACA benchmark audit is a retrospective check of published values, not an independently validated aircraft model. Future textbook or paper ingestion requires actual access to those materials. `engineering/` results carry their own verification and validation status.

## Check the repository

```sh
python scripts/audit_repository.py
python scripts/build_dashboard.py --check
python -m unittest discover -s scripts -p "test_*.py"
```

These checks cover local links, record structure, dashboard freshness and data coverage. External URLs and technical correctness require separate review.

The offline client bundles Marked 15.0.12, DOMPurify 3.5.2, KaTeX 0.16.47, Inter from Fontsource 5.3.2 and selected Lucide 0.468.0 icons. Their licenses are in [dashboard/vendor](dashboard/vendor/). The aircraft illustration is AI-generated artwork for navigation and has no engineering significance.
