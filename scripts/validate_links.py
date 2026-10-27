"""Check that local Markdown links point to existing files or directories.

This intentionally does not validate external URLs, anchor fragments, Obsidian
wikilinks, or links inside fenced code blocks.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
LINK = re.compile(r"(?<!!)\[[^\]]+\]\((<[^>]+>|[^\s)]+)(?:\s+[^)]*)?\)")
FENCE = re.compile(r"^\s*(`{3,}|~{3,})")


def local_target(raw: str) -> str | None:
    raw = raw.strip("<>")
    parts = urlsplit(raw)
    if parts.scheme or parts.netloc or raw.startswith("#"):
        return None
    return unquote(parts.path)


def check_file(path: Path) -> list[str]:
    issues: list[str] = []
    fence_char: str | None = None
    fence_len = 0
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        marker = FENCE.match(line)
        if marker:
            run = marker.group(1)
            if fence_char is None:
                fence_char, fence_len = run[0], len(run)
            elif run[0] == fence_char and len(run) >= fence_len:
                fence_char, fence_len = None, 0
            continue
        if fence_char is not None:
            continue
        for match in LINK.finditer(line):
            target = local_target(match.group(1))
            if not target:
                continue
            resolved = (path.parent / target).resolve()
            if not resolved.is_relative_to(ROOT) or not resolved.exists():
                issues.append(f"{path.relative_to(ROOT)}:{number}: {target}")
    return issues


def main() -> int:
    issues = [issue for path in ROOT.rglob("*.md") if ".git" not in path.parts for issue in check_file(path)]
    if issues:
        print("Broken local Markdown links:")
        print("\n".join(issues))
        return 1
    print("Local Markdown links OK.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
