from pathlib import Path
import pymupdf

p = Path(r"C:\Users\Shaik Firoz\Downloads\Night-Desk-Portfolio-Ebook.pdf")
out = Path(r"C:\Users\Shaik Firoz\Downloads\night-desk-portfolio-template\night-desk-portfolio\scripts\_ebook_text.txt")
doc = pymupdf.open(p)
texts = [f"PAGES {doc.page_count}"]
for i, page in enumerate(doc):
    texts.append(f"==== PAGE {i+1} ====")
    texts.append(page.get_text())
out.write_text("\n".join(texts), encoding="utf-8")
print(f"pages={doc.page_count} wrote={out}")
