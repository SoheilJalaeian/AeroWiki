"""Regression checks for the offline reader and engineering data."""
import json
import unittest

from build_dashboard import OUTPUT, ROOT, build


class DashboardTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.content = build()
        cls.data = json.loads(cls.content.split("const wiki = ", 1)[1].removesuffix(";\n"))

    def test_generated_snapshot_is_current(self):
        self.assertEqual(OUTPUT.read_text(encoding="utf-8"), self.content)

    def test_reader_covers_all_technical_records(self):
        pages = self.data["pages"]
        expected = {p.relative_to(ROOT).as_posix()
                    for pattern in ("wiki/**/*.md", "sources/source-notes/*.md",
                                    "engineering/calculations/*/README.md",
                                    "engineering/validation/*/README.md")
                    for p in ROOT.glob(pattern)}
        self.assertEqual({page["path"] for page in pages.values()}, expected)
        self.assertIn("equations/lift-equation", pages["concepts/lift"]["links"])
        for key, page in pages.items():
            if key.startswith("equations/"):
                self.assertTrue(page["formula"])
            self.assertTrue(set(page["links"]) <= pages.keys())

    def test_benchmark_has_one_result_per_wing(self):
        measurements = self.data["measurements"]
        wings = {row["wing"] for row in measurements}
        audit = self.data["audit"]
        self.assertEqual(len(wings), len(measurements))
        self.assertEqual(len(wings), audit["sample_count"])
        self.assertEqual(len(wings), len(audit["comparisons"]))
        self.assertEqual(wings, {row["wing"] for row in audit["comparisons"]})
