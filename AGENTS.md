# Aerospace Engineering Knowledge System (AEKS)

## Mission and layout

Maintain a local, source-aware aerospace engineering wiki for learning, research, and reproducible calculation. The user chooses research direction and makes final engineering decisions.

- `raw/`: original documents and datasets. Treat as immutable; keep original filenames.
- `sources/source-notes/`: one provenance record per ingested source.
- `wiki/`: reusable concepts, equations, methods, discipline pages, comparisons, and syntheses.
- `engineering/`: calculations, simulations, experiments, reusable models, and validation evidence.
- `projects/`: applications and design investigations.
- `learning/`: personal objectives and demonstrated understanding, separate from general technical claims.
- `ai_workspace/`: task intake, working plans, decisions, and review notes. This is process memory, not technical authority.
- `index.md`: navigation. `log.md`: append-only change history.

## Evidence and mathematical integrity

1. Never invent citations, page numbers, equations, numerical values, specifications, or test results. Mark unsupported claims as unverified.
2. Keep source statements separate from derivations, computed outputs, engineering approximations, and hypotheses. Record disagreements without forcing consensus.
3. For important equations, define symbols and SI units, reference area or length, coordinate and sign conventions, assumptions, regime, derivation or source, limitations, applications, and related equations. Check dimensions where possible; dimensional consistency alone does not prove physical correctness.
4. Preserve raw sources. A source note records title, author or organization, publication date if known, source type, path or URL, identifier, sections or pages actually reviewed, key contributions, limitations, and related wiki pages. Say when material was inaccessible.
5. Distinguish code execution and numerical verification from physical validation. State what comparison, benchmark, or experiment supports a validation claim.
6. Engineering analysis is decision support. Flag safety-critical, disputed, or numerically sensitive conclusions for qualified human review. Do not imply standards compliance without documented verification.

## Workflow

### Ingest a source

Register the source and check for duplicates. Read accessible text, figures, equations, and tables. Create a source note, then update existing wiki pages before creating new ones. Link claims to the source note and, where practical, the precise source section or URL. Record omissions and disagreements. Update `index.md` and append to `log.md`.

### Answer a question

Start at `index.md`, inspect relevant wiki pages, and return to source notes or originals when needed. State assumptions and uncertainty. Save substantive reusable synthesis when the user's request covers wiki work; update the index and log.

### Perform a calculation

Define inputs and units, assumptions, governing equations, and method. Run unit and sanity checks, plus sensitivity or convergence checks where relevant. Save reproducible inputs, code, and results in `engineering/`; link them from relevant wiki pages. Label unvalidated predictions clearly.

### Maintain the wiki

Inspect broken links, orphans, duplicates, terminology, undefined symbols, inconsistent units, missing sources, and unsupported validation claims. Fix routine issues. Surface substantive technical disagreements for human review.

## Writing and navigation

Use clear Markdown headings, relative Markdown links, and LaTeX math. Prefer SI units. Keep source notes, reusable technical knowledge, project outcomes, and personal learning records distinct. Add a concise description for each page in `index.md`. Append dated entries to `log.md`; never rewrite earlier entries to hide history.
