import json
import os

DOCS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs")
TARGET_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "js", "doc-contents.js")

DOC_NAMES = [
    "01_Muraciet_Erizesi",
    "02_Esasname",
    "03_Teshkilati_Struktur",
    "04_Illik_Fealiyyet_Plani_ve_Sillabus",
    "05_Uzvluk_Formasi",
    "WCU_Bioinformatika_Klubu_Tam_Paket",
]

contents = {}
for name in DOC_NAMES:
    md_file = os.path.join(DOCS_DIR, f"{name}.md")
    with open(md_file, "r", encoding="utf-8") as f:
        contents[name] = f.read()

js_code = "// Embedded document texts for offline / direct in-app reading\nwindow.DOCUMENT_CONTENTS = " + json.dumps(contents, ensure_ascii=False, indent=2) + ";\n"

with open(TARGET_JS, "w", encoding="utf-8") as f:
    f.write(js_code)

print(f"Successfully generated {TARGET_JS} with {len(contents)} documents.")
