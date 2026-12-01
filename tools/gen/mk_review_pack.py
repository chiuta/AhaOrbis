#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
# SPDX-License-Identifier: MPL-2.0
"""Teacher-review pack generator: one Markdown file per discipline, index.md, review-tracker.csv.
Reads curriculum/ro/*/programa.yaml and content/*/*/*/*.yaml; writes OUTSIDE the repo (default: a `ahaorbis-review-pack` folder next to the repository).
Usage: /tmp/venv/bin/python -I tools/gen/mk_review_pack.py [outdir]"""
import sys, csv, collections, re
from pathlib import Path
from ruamel.yaml import YAML

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "ahaorbis-review-pack"
Y = YAML(typ="safe")
DISC = re.compile(r"^[a-z0-9]{2,8}$")  # discipline codes become file names: nothing else may reach the file system
if OUT.resolve() == ROOT or ROOT in OUT.resolve().parents or OUT.resolve() in ROOT.parents:
    sys.exit("refusing to write the review pack inside the repository or over one of its parent folders")

# disciplines whose lessons need a native speaker / practitioner (code -> reason)
NEED = {
    "lmt": "vorbitor nativ / profesor de limba maternă", "lmo": "vorbitor nativ / profesor de limbi moderne",
    "lcl": "vorbitor nativ / profesor de limbi clasice", "rmm": "profesor de română pentru minorități",
    "rel": "cadru didactic autorizat de cult", "ped": "practician din formarea cadrelor didactice",
    "prf": "profesor / maistru din meseria respectivă", "tec": "profesor de educație tehnologică",
    "arv": "profesor de arte vizuale", "mus": "profesor de muzică", "ins": "profesor de instrument",
    "tmz": "profesor de teorie muzicală", "dan": "profesor de coregrafie / dans", "tea": "profesor de teatru",
    "crr": "restaurator / profesor de specialitate", "imn": "profesor de arte",
    "stia": "practician din formarea cadrelor didactice / profesor de specialitate",
    "emd": "profesor de informatică / educație digitală",
    "ppv": "învățător / profesor consilier școlar (educație pentru viață)",
}
CHECK = ["Corectitudine factuală", "Concordanță cu competențele specifice (CS)", "Limbă și ortografie (diacritice, virgulă zecimală)",
         "Dificultate potrivită clasei", "Accesibilitate (text clar, fără dependență de culoare)", "Licență (CC BY-SA 4.0; fără texte protejate)"]

def load(p):
    with open(p, encoding="utf-8") as f:
        return Y.load(f)

def esc(s):
    return str(s).replace("|", "\\|").replace("\n", " ").strip()

progs, discs = {}, collections.defaultdict(list)
for p in sorted((ROOT / "curriculum/ro").glob("*/programa.yaml")):
    d = load(p); pr = d["programme"]
    progs[pr["id"]] = d; discs[pr["discipline"]].append(pr["id"])
lessons = collections.defaultdict(list)
for p in sorted(ROOT.glob("content/*/*/*/*.yaml")):
    if "schema" in p.parts: continue
    try: l = load(p)
    except Exception as e:
        print(f"skipped (unreadable): {p.relative_to(ROOT)}: {type(e).__name__}", file=sys.stderr); continue
    if not isinstance(l, dict) or l.get("schema", "").split("@")[0] != "ahaorbis/lesson": continue
    pid = l.get("programme"); disc = progs[pid]["programme"]["discipline"] if pid in progs else p.parts[-3]
    if not DISC.match(str(disc)): sys.exit(f"unsafe discipline code {disc!r} in {p.relative_to(ROOT)}")
    lessons[disc].append((p, l))

def render_step(s):
    t = s.get("type"); o = [f"**{s['id']}** · `{t}` · faza *{s.get('phase','')}* · CS: {', '.join(s.get('serves', []))}", "", f"> {s.get('prompt','')}", ""]
    ans = s.get("answer", {})
    if t == "choice":
        corr = set(ans.get("correct", []))
        for op in s.get("options", []):
            o.append(f"- {'✔' if op['id'] in corr else '✘'} ({op['id']}) {op['text']}" + (f" — *{op['feedback']}*" if op.get("feedback") else ""))
    elif t == "numeric":
        o.append(f"- Răspuns: **{ans.get('value')}**" + (f" (verificare sympy: `{s['verify']['sympy']}`)" if s.get("verify") else ""))
        for h in s.get("hints", []): o.append(f"- Indiciu: {h}")
        for w in s.get("on_wrong", []): o.append(f"- La răspuns greșit ({w.get('match')}): {w.get('feedback')}")
    elif t == "reorder":
        names = {i["id"]: i["text"] for i in s.get("items", [])}
        o.append("Ordinea corectă: " + " → ".join(names.get(i, i) for i in ans.get("order", [])))
    elif t == "match":
        L = {i["id"]: i["text"] for i in s.get("left", [])}; R = {i["id"]: i["text"] for i in s.get("right", [])}
        for pr in ans.get("pairs", []): o.append(f"- {L.get(pr['left'])} ⇄ {R.get(pr['right'])}")
    elif t == "categorize":
        it = {i["id"]: i["text"] for i in s.get("items", [])}; ct = {c["id"]: c["text"] for c in s.get("categories", [])}
        for a, c in ans.get("assign", {}).items(): o.append(f"- {it.get(a)} → {ct.get(c)}")
    elif t != "explain":
        o.append(f"- (tip `{t}`: vezi fișierul YAML)")
    if s.get("on_correct"): o += ["", f"Mesaj la răspuns corect: {s['on_correct']}"]
    return "\n".join(o) + "\n"

OUT.mkdir(parents=True, exist_ok=True)
for pr in progs.values():
    if not DISC.match(str(pr["programme"]["discipline"])): sys.exit(f"unsafe discipline code in {pr['programme']['id']}")
# remove only files this script itself writes (a former run's outputs); never other *.md in a folder the user chose
_old = {"index.md", "review-tracker.csv"} | {f"{d}.md" for d in set(discs) | set(lessons)}
for name in _old:
    (OUT / name).unlink(missing_ok=True)
rows, per = [], {}
stat = collections.Counter(pr["programme"]["status"] for pr in progs.values())
for disc in sorted(set(discs) | set(lessons)):
    need = NEED.get(disc)
    L = sorted(lessons.get(disc, []), key=lambda x: x[1].get("id", ""))
    md = [f"# Disciplina `{disc}` — pachet de verificare", ""]
    if need: md += [f"> ⚠️ **NECESITĂ RECENZENT**: {need}. Lecțiile de mai jos sunt schițe generate cu AI, nerecenzate.", ""]
    md += ["## Programe", "", "| id | titlu | stare | ediție sursă | verificare | sursă |", "|---|---|---|---|---|---|"]
    for pid in sorted(discs.get(disc, [])):
        pr = progs[pid]["programme"]; s = pr.get("source", {})
        md.append(f"| `{pid}` | {esc(pr.get('title',''))} | {pr.get('status')} | {s.get('edition_label','')} | {s.get('verified','')} | {esc(s.get('url',''))} |")
    md += ["", "### Note de verificare", ""]
    for pid in sorted(discs.get(disc, [])):
        n = progs[pid]["programme"].get("verification_note", "")
        md.append(f"- `{pid}`: {esc(n)[:400]}{'…' if len(esc(n)) > 400 else ''}")
    md += ["", f"## Lecții ({len(L)})", ""]
    for path, l in L:
        pid = l.get("programme"); cs = {c["id"]: c["text"] for c in progs.get(pid, {}).get("competente_specifice", [])}
        md += [f"### `{l.get('id')}` — {l.get('title','')}", "",
               f"Program: `{pid}` · clasa {l.get('grade')} · stare: {l.get('status')} · fișier: `{path.relative_to(ROOT)}`",
               "" + (f"**⚠️ Necesită recenzent: {need}**" if need else ""), ""]
        for s in l.get("steps", []): md += [render_step(s)]
        md += ["#### Listă de verificare", ""] + [f"- [ ] {c}" for c in CHECK] + [""]
        md += ["#### Comparație cu textul aprobat", "", "| CS id | formularea din AhaOrbis | formularea din Monitorul Oficial / textul aprobat | corespunde? | observații |", "|---|---|---|---|---|"]
        for c in l.get("serves", []): md.append(f"| {c} | {esc(cs.get(c,''))} | | | |")
        md += ["", "---", ""]
        rows.append([l.get("id"), disc, pid, l.get("grade"), l.get("status"), "da" if need else "nu", need or "", f"{disc}.md", "", "", "", ""])
    per[disc] = (len(discs.get(disc, [])), len(L), bool(need))
    (OUT / f"{disc}.md").write_text("\n".join(md), encoding="utf-8")

ix = ["# Pachet de verificare AhaOrbis pentru cadre didactice", "",
      "Fiecare fișier `<disciplină>.md` conține programele, lecțiile (schițe generate cu AI, nerecenzate), o listă de verificare și un tabel de comparație cu textul aprobat.", "",
      "## Stări ale programelor", ""] + [f"- {k}: {v}" for k, v in sorted(stat.items())] + ["", "## Discipline", "", "| disciplină | programe | lecții | recenzent necesar |", "|---|---:|---:|---|"]
for d, (a, b, n) in sorted(per.items(), key=lambda x: (not x[1][2], x[0])):
    ix.append(f"| [{d}]({d}.md) | {a} | {b} | {'⚠️ ' + NEED[d] if n else ''} |")
ix += ["", "## Recenzent necesar (lecții prioritare)", ""] + [f"- **{d}** — {NEED[d]} ({per[d][1]} lecții)" for d in sorted(NEED) if d in per and per[d][1]]
ix += ["", "## Cum trimiți observațiile", "",
       "1. Completează `review-tracker.csv` (coloanele recenzent, decizie, dată, observații) și bifează lista din fișierul disciplinei.",
       "2. Deschide un *issue* în depozitul GitHub al proiectului (etichetă `review`), cu id-ul lecției și corecturile propuse.",
       "3. Sau trimite un *pull request* cu modificările în fișierul YAML al lecției. Contribuțiile cer semnătura DCO (`git commit -s`); nu există CLA. Conținutul este sub CC BY-SA 4.0.",
       "4. Un recenzent poate fi trecut în câmpul `reviewers` al lecției numai după decizie scrisă; până atunci lecția rămâne `draft`.", ""]
(OUT / "index.md").write_text("\n".join(ix), encoding="utf-8")
with open(OUT / "review-tracker.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(["lesson_id", "disciplina", "program", "clasa", "stare", "recenzent_necesar", "tip_recenzent", "fisier", "recenzent", "decizie", "data", "observatii"])
    for r in sorted(rows, key=lambda r: (r[5] != "da", r[1], r[0])): w.writerow(r)
print(f"discipline files: {len(per)}, lessons: {len(rows)}, programmes: {len(progs)}")
