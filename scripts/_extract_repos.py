import json
from pathlib import Path

p = Path(
    r"C:\Users\Shaik Firoz\.cursor\projects\c-Users-Shaik-Firoz-Downloads-night-desk-portfolio-template\agent-tools\a7dd3c3d-524c-4bdd-8c52-00aadd693d91.txt"
)
out = Path(r"C:\Users\Shaik Firoz\Downloads\night-desk-portfolio-template\night-desk-portfolio\scripts\_repos.txt")
data = json.loads(p.read_text(encoding="utf-8"))
lines = []
for r in data:
    lines.append(
        f"{r['name']}|{r.get('language')}|{r.get('description')}|{r['html_url']}|stars={r['stargazers_count']}"
    )
out.write_text("\n".join(lines), encoding="utf-8")
print("\n".join(lines))
