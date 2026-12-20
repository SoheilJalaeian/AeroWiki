# Contributor checklist

**Status:** Operational process; not technical evidence.

1. Start from [the index](../index.md) and inspect existing pages before creating a new one. Check source URL, identifier, edition, and file against existing source notes.
2. For a source, preserve any permitted original under `raw/` without changing its filename or bytes. Record its source ID, actual reviewed pages or sections, unknown dates as unknown, claims, limits, inaccessible material, and related wiki pages.
3. For a technical page, distinguish source statements, derivations, approximations, hypotheses, and computed results. Link claims to a source note and exact section where practical; state a draft/source-supported/disputed status.
4. For an important equation, record symbols and SI units, area or length reference, frame and sign, assumptions and regime, source or derivation, dimensional check, limits, and uses. A unit check is not physical validation.
5. For a calculation, save inputs with provenance, units, method, runnable code, outputs, checks, sensitivity or convergence where relevant, and validation status. Link it from the wiki. Flag consequential conclusions for qualified review.
6. Update [the index](../index.md) and run any changed calculation. Refresh the offline reader with `python scripts/build_dashboard.py`. Run `python scripts/audit_repository.py` and `python -m unittest discover -s scripts -p "test_*.py"`, inspect the diff, append [the log](../log.md), and keep [status](status.md) and [open issues](reviews/open-issues.md) current.
