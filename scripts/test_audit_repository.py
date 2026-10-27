"""Intentional passing and failing cases for the repository auditor.

Run: python -m unittest discover -s scripts -p 'test_*.py'
"""

import unittest

from audit_repository import ROOT, audit, link_issue, slug, source_field_issues


class AuditFixtures(unittest.TestCase):
    def test_repository_is_clean(self):
        self.assertEqual(audit(), [])

    def test_broken_link_is_detected_without_writing_a_fixture(self):
        issue = link_issue(ROOT, ROOT / "index.md", "deliberately-absent.md", 1)
        self.assertIn("broken local link", issue)

    def test_bad_fragment_is_detected(self):
        issue = link_issue(ROOT, ROOT / "index.md", "README.md#deliberately-absent", 1)
        self.assertIn("missing fragment", issue)

    def test_missing_source_metadata_is_detected(self):
        issues = source_field_issues("fixture.md", "# Deliberately incomplete source\n")
        self.assertTrue(any("missing Author or organization" in item for item in issues))
        self.assertTrue(any("missing reviewed scope" in item for item in issues))

    def test_heading_slug(self):
        self.assertEqual(slug("Lift & Drag"), "lift-drag")


if __name__ == "__main__":
    unittest.main()
