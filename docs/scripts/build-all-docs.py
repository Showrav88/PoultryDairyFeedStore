#!/usr/bin/env python3
"""
Build DOCX exports from docs/individual/*.md and PDF from executive summary.

Requirements:
  pip install python-docx
  npm package md-to-pdf (npx) for PDF — run from repo root after npm install

Usage (repo root):
  python3 docs/scripts/build-all-docs.py
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
DOCS = REPO_ROOT / "docs"
INDIVIDUAL = DOCS / "individual"
EXPORT = DOCS / "export"
EXEC_MD = DOCS / "00-EXECUTIVE-SUMMARY.md"


def md_to_docx(md_path: Path, docx_path: Path) -> None:
    from docx import Document
    from docx.shared import Pt

    doc = Document()
    text = md_path.read_text(encoding="utf-8")
    lines = text.splitlines()

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith("# "):
            doc.add_heading(stripped[2:].strip(), level=1)
        elif stripped.startswith("## "):
            doc.add_heading(stripped[3:].strip(), level=2)
        elif stripped.startswith("### "):
            doc.add_heading(stripped[4:].strip(), level=3)
        elif stripped.startswith("|") and stripped.endswith("|"):
            # table row as monospace paragraph
            p = doc.add_paragraph(stripped)
            p.style = "Intense Quote"
        elif stripped.startswith("- ") or stripped.startswith("* "):
            doc.add_paragraph(stripped[2:].strip(), style="List Bullet")
        elif re.match(r"^\d+\.\s", stripped):
            doc.add_paragraph(re.sub(r"^\d+\.\s", "", stripped), style="List Number")
        elif stripped.startswith("```"):
            continue
        else:
            p = doc.add_paragraph(stripped)
            for run in p.runs:
                run.font.size = Pt(11)

    docx_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(docx_path))
    print(f"Wrote {docx_path.relative_to(REPO_ROOT)}")


def build_pdf() -> None:
    if not EXEC_MD.exists():
        print("Skip PDF: missing executive summary markdown", file=sys.stderr)
        return
    EXPORT.mkdir(parents=True, exist_ok=True)
    out_pdf = EXPORT / "00-EXECUTIVE-SUMMARY.pdf"
    try:
        subprocess.run(
            ["npx", "--yes", "md-to-pdf", str(EXEC_MD)],
            cwd=str(REPO_ROOT),
            check=True,
            capture_output=True,
            text=True,
        )
        generated = DOCS / "00-EXECUTIVE-SUMMARY.pdf"
        if generated.exists():
            generated.rename(out_pdf)
        print(f"Wrote {out_pdf.relative_to(REPO_ROOT)}")
    except subprocess.CalledProcessError as e:
        print("PDF build failed (install deps: npm install md-to-pdf):", e.stderr, file=sys.stderr)
    except FileNotFoundError:
        print("Skip PDF: npx not found", file=sys.stderr)


def main() -> int:
    try:
        import docx  # noqa: F401
    except ImportError:
        print("Install python-docx: pip install python-docx", file=sys.stderr)
        return 1

    EXPORT.mkdir(parents=True, exist_ok=True)

    md_files = sorted(INDIVIDUAL.glob("*.md"))
    if not md_files:
        print("No files in docs/individual/", file=sys.stderr)
        return 1

    for md in md_files:
        docx_name = md.stem + ".docx"
        md_to_docx(md, EXPORT / docx_name)

    build_pdf()
    print("Done. See docs/export/ and docs/DOCUMENTATION-RULES.md")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
