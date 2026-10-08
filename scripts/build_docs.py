#!/usr/bin/env python3
import os
import re
import subprocess
import sys

DOCS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs")

DOCUMENTS = [
    "01_Muraciet_Erizesi",
    "02_Esasname",
    "03_Teshkilati_Struktur",
    "04_Illik_Fealiyyet_Plani_ve_Sillabus",
    "05_Uzvluk_Formasi",
    "WCU_Bioinformatika_Klubu_Tam_Paket",
]

TABLE_STYLING = """
#set page(paper: "a4", margin: (x: 1.8cm, top: 2.2cm, bottom: 2.2cm))
#set text(size: 9.5pt)
#set par(justify: true, leading: 0.6em)

#show table.cell: it => {
  set text(size: 8pt)
  set par(leading: 0.52em)
  block(breakable: false, it)
}
#set table(
  stroke: (x, y) => if y == 0 { (bottom: 1.2pt + rgb("#0f766e")) } else { (bottom: 0.4pt + rgb("#e2e8f0")) },
  fill: (col, row) => if row == 0 { rgb("#f0fdfa") } else if calc.even(row) { rgb("#f8fafc") } else { none },
  inset: (x: 4.5pt, y: 5.5pt),
)
"""

def build_doc(doc_name):
    md_path = os.path.join(DOCS_DIR, f"{doc_name}.md")
    pdf_path = os.path.join(DOCS_DIR, f"{doc_name}.pdf")
    docx_path = os.path.join(DOCS_DIR, f"{doc_name}.docx")
    typ_path = os.path.join(DOCS_DIR, f"{doc_name}.typ")

    print(f"[*] Processing {doc_name}...")

    # 1. Generate typst via pandoc
    subprocess.run(["pandoc", md_path, "-t", "typst", "-s", "-o", typ_path], check=True)

    with open(typ_path, "r", encoding="utf-8") as f:
        typst_content = f.read()

    # 2. Fix 5-column curriculum table column widths
    typst_content = typst_content.replace(
        "columns: (23.81%, 19.05%, 19.05%, 19.05%, 19.05%),",
        "columns: (7%, 23%, 25%, 27%, 18%),"
    )

    # 3. Unwrap #figure( align(center)[#table(...) ] , kind: table )
    # This prevents atomic figure overflow that stacks rows into an unreadable smudge
    def unwrap_fig(match):
        return match.group(1)

    fixed_typst = re.sub(
        r"#figure\(\s*align\(center\)\[(#table\(.+?\))\s*\]\s*,\s*kind:\s*table\s*\)",
        unwrap_fig,
        typst_content,
        flags=re.DOTALL
    )

    # 4. Repeat table headers when table breaks across pages
    fixed_typst = fixed_typst.replace("table.header(", "table.header(repeat: true, ")

    # 5. Clean pagebreak before Section V (Semester II)
    fixed_typst = re.sub(r"(=== V\. II SEMESTR)", r"#pagebreak()\n\1", fixed_typst)

    # 6. Inject elegant table styling and layout
    if "#table(" in fixed_typst:
        fixed_typst = TABLE_STYLING + fixed_typst

    with open(typ_path, "w", encoding="utf-8") as f:
        f.write(fixed_typst)

    # 5. Compile PDF with typst
    subprocess.run(["typst", "compile", typ_path, pdf_path], check=True)
    os.remove(typ_path)
    print(f"  [✓] PDF created: {pdf_path}")

    # 6. Generate docx via pandoc
    subprocess.run(["pandoc", md_path, "-o", docx_path], check=True)
    print(f"  [✓] DOCX created: {docx_path}")

def main():
    for doc in DOCUMENTS:
        build_doc(doc)
    print("\nAll documents built successfully with clean, page-splittable tables!")

if __name__ == "__main__":
    main()
