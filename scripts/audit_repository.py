"""Audit local links, fragments, index coverage, and record metadata.

Run from any directory: python scripts/audit_repository.py
External URLs and semantic accuracy are outside this mechanical audit.
"""

from __future__ import annotations

import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
LINK = re.compile(r"(?<!!)\[[^\]]+\]\((<[^>]+>|[^\s)]+)(?:\s+[^)]*)?\)")
FENCE = re.compile(r"^\s*(`{3,}|~{3,})")
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$")
SOURCE_FIELDS = ("Source ID", "Author or organization", "Publication date", "Source type", "Original location", "Accessed")
EQUATION_FIELDS = ("Status", "Validation", "Symbols", "Assumptions", "Source", "Limits")


def prose_lines(path: Path):
    marker = None
    length = 0
    for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        fence = FENCE.match(line)
        if fence:
            run = fence.group(1)
            if marker is None:
                marker, length = run[0], len(run)
            elif run[0] == marker and len(run) >= length:
                marker, length = None, 0
            continue
        if marker is None:
            yield line_no, line


def slug(heading: str) -> str:
    heading = re.sub(r"<[^>]*>|[`*_]", "", heading).lower()
    heading = "".join(c for c in heading if c in " -_" or c.isalnum())
    return re.sub(r"\s+", "-", heading.strip())


def anchors(path: Path) -> set[str]:
    found = set()
    counts = Counter()
    for _, line in prose_lines(path):
        match = HEADING.match(line)
        if match:
            base = slug(match.group(1))
            suffix = counts[base]
            found.add(base if suffix == 0 else f"{base}-{suffix}")
            counts[base] += 1
            found.update(re.findall(r'<a\s+(?:id|name)=["\']([^"\']+)["\']', line))
    return found


def link_issue(root: Path, path: Path, raw: str, line_no: int) -> str | None:
    parsed = urlsplit(raw)
    if parsed.scheme or parsed.netloc:
        return None
    rel = path.relative_to(root).as_posix()
    target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
    if not target.is_relative_to(root) or not target.exists():
        return f"{rel}:{line_no}: broken local link {raw}"
    if parsed.fragment and target.suffix.lower() == ".md":
        fragment = unicodedata.normalize("NFC", unquote(parsed.fragment))
        if fragment not in anchors(target):
            return f"{rel}:{line_no}: missing fragment #{fragment} in {target.relative_to(root).as_posix()}"
    return None


def source_field_issues(rel: str, body: str) -> list[str]:
    issues = []
    for field in SOURCE_FIELDS:
        if not re.search(rf"\*\*{re.escape(field)}:\*\*\s*\S", body):
            issues.append(f"{rel}: missing {field}")
    if not re.search(r"\*\*Sections(?: or pages)? reviewed:\*\*\s*\S", body):
        issues.append(f"{rel}: missing reviewed scope")
    for section in ("Key contributions", "Limits and omissions", "Related wiki pages"):
        if f"## {section}" not in body:
            issues.append(f"{rel}: missing {section}")
    return issues


def audit(root: Path = ROOT) -> list[str]:
    issues = []
    pages = sorted(path for path in root.rglob("*.md") if ".git" not in path.parts)
    source_ids = Counter()
    indexed = set()
    for path in pages:
        body = path.read_text(encoding="utf-8")
        rel = path.relative_to(root).as_posix()
        if rel.startswith("sources/source-notes/"):
            issues.extend(source_field_issues(rel, body))
            found = re.search(r"\*\*Source ID:\*\*\s*`([^`]+)`", body)
            if found:
                source_ids[found.group(1)] += 1
        if rel.startswith("wiki/equations/"):
            for field in EQUATION_FIELDS:
                if field not in body:
                    issues.append(f"{rel}: missing equation field containing {field}")
        for line_no, line in prose_lines(path):
            for match in LINK.finditer(line):
                raw = match.group(1).strip("<>")
                parsed = urlsplit(raw)
                finding = link_issue(root, path, raw, line_no)
                if finding:
                    issues.append(finding)
                target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
                if path == root / "index.md" and target.suffix.lower() == ".md":
                    indexed.add(target)
    for identifier, count in source_ids.items():
        if count > 1:
            issues.append(f"duplicate source ID: {identifier} ({count} notes)")
    for path in pages:
        rel = path.relative_to(root).as_posix()
        engineering_record = rel.startswith(("engineering/calculations/", "engineering/validation/")) and path.name == "README.md"
        if rel.startswith(("wiki/", "sources/source-notes/")) or engineering_record:
            if path not in indexed:
                issues.append(f"{rel}: absent from index.md")
    return issues


if __name__ == "__main__":
    failures = audit()
    if failures:
        print("\n".join(failures))
        sys.exit(1)
    print("Repository audit OK: links, fragments, index coverage, source IDs/fields, equation fields.")
