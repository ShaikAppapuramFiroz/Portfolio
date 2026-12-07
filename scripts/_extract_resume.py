from pathlib import Path
import pymupdf

p = Path(r"C:\Users\Shaik Firoz\Downloads\Shaik_Appapuram_Firoz_Resume.pdf")
out = Path(r"C:\Users\Shaik Firoz\Downloads\night-desk-portfolio-template\night-desk-portfolio\scripts\_resume_text.txt")
doc = pymupdf.open(p)
texts = []
texts.append(f"PAGES {doc.page_count}")
for i, page in enumerate(doc):
    texts.append(f"==== PAGE {i+1} ====")
    texts.append(page.get_text())
out.write_text("\n".join(texts), encoding="utf-8")
print(f"wrote {out} chars={out.stat().st_size}")
