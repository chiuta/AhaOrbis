# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
import json, html, os, re, hashlib, base64, pathlib
from ruamel.yaml import YAML
ROOT = pathlib.Path(__file__).resolve().parents[2]
# Set AHAORBIS_REPO_URL (e.g. https://github.com/<owner>/ahaorbis/blob/main/) when the pages are hosted
# away from the repository; by default links are repo-relative ("../").
REPO = os.environ.get("AHAORBIS_REPO_URL", "../")
if not re.fullmatch(r"(\.\./|https://[A-Za-z0-9._~:/%@+-]+/)", REPO):  # the value lands inside href="..."
    raise SystemExit("AHAORBIS_REPO_URL must be '../' or an https URL ending in '/'")
def L(path): return REPO + path
reg = YAML(typ="safe").load(open(ROOT / "curriculum/disciplines.yaml", encoding="utf-8"))
LESSONS = len([f for f in (ROOT / "content").glob("*/*/*/*.yaml") if "schema" not in f.parts])
N = dict(
    lessons=LESSONS,
    spec=len(list((ROOT / "spec").glob("[0-9][0-9]-*.md"))),
    adr=len([f for f in (ROOT / "spec/adr").glob("[0-9][0-9][0-9][0-9]-*.md") if not f.name.startswith("0000")]),
    disc=len(reg["disciplines"]),
    neg=len(list((ROOT / "content/schema/fixtures").glob("invalid-*.yaml"))),
)
_st = {}
for _f in (ROOT / "curriculum").glob("*/*/programa.yaml"):
    _m = re.search(r"^  status: ([a-z-]+)\s*$", _f.read_text(encoding="utf-8"), re.M)
    _st[_m.group(1) if _m else "?"] = _st.get(_m.group(1) if _m else "?", 0) + 1
assert "?" not in _st, "a programme file has no top-level 'status:' line"
N.update(prog=sum(_st.values()), official=_st.get("official", 0), consult=_st.get("draft-consultation", 0))
# Romanian numerals: "de" before the noun for 20 and above, and for round hundreds (39 de discipline, 908 programe, 1011 lecții)
for _k in ("prog", "lessons", "disc", "neg", "spec", "adr"):
    N["de_" + _k] = "de " if (N[_k] % 100 == 0 or N[_k] % 100 >= 20) else ""
areas = {a["id"]: a for a in reg["areas"]}

T = {
"en": dict(
 lang="en", file="index.html", other="ro.html", other_name="Română", other_lang="ro", dname="en", aname="en",
 title="AhaOrbis · Discover to understand",
 desc="An open-source, offline-first, trade-free learning app with courses built on the Romanian national curriculum, for every school discipline.",
 skip="Skip to content", nav=["The idea","Try a step","User guide","Disciplines","How it works","Status","Languages","Join"], navlabel="Main",
 badge="Specification v0.3 · app drafts",
 h1="Discover to <em>understand</em>.",
 lead="AhaOrbis is a free, open-source learning app that works offline, without accounts or tracking. Its courses follow the Romanian national curriculum, for <strong>every</strong> school discipline.",
 cta1="Read the specification", cta2="Help review a lesson",
 note_status="Drafts you can try today: a web app, an Android APK and an iPhone IPA. The lessons are AI-drafted and not yet reviewed by teachers.",
 idea_h="The courses matter more than the app",
 idea=[("Problem first","A pupil tries before being told. The explanation arrives after the struggle, so it has something to attach to."),
       ("Faithful to the programă","Every step points to the competențe specifice it serves. A coverage gate shows what is covered and what is not, instead of claiming it."),
       ("Trade-free","No accounts, no telemetry, no ads, no paid tier. Progress stays on the device; moving it is an export you choose to make."),
       ("Checked by people","A teacher signs off every released lesson. AI may help draft; it never releases. Numeric answer keys are derived independently and recomputed.")],
 try_h="Try one step", try_p="This is the lesson format at work (a draft step, not the app). Try it before reading the hints.",
 q="In a theatre, the first row has 12 seats and every next row has 2 seats more than the one before. How many seats does <strong>row 5</strong> have?",
 lab="Your answer", check="Check", hint="Show a hint", again="Try another answer", ok="Correct. You added 2 seats four times to the 12 in the first row.",
 wrong={"22":"22 would be row 6. Between row 1 and row 5 there are only 4 steps of 2 seats.","10":"10 = 5 · 2 forgets the 12 seats you start from.","_":"Not yet. Look at how the number changes from one row to the next."},
 hints=["By how many seats does each row grow?","Write the first rows under each other: 12, 14, …"],
 empty="Type a number first.", nohints="No more hints. Try writing out the first five rows.",
 disc_h="Every discipline, one by one", disc_p="All of the national curriculum is in the registry. A discipline moves forward only when a qualified teacher is ready to review it. Today the registry has {prog} programmes and {lessons} lesson drafts; none is reviewed, piloted or released.",
 st={"seeded":"seed lesson (draft)","planned":"next","later":"later"},
 how_h="How a lesson works", how_p="Every lesson follows the same short arc, in any discipline.",
 phases=[("Hook","A concrete problem to try, with nothing explained yet."),("Discover","Guided exploration of a pattern, with hints and feedback aimed at the likely mistake."),("Formalize","The idea gets its name and a short rule."),("Transfer","A new context, rising difficulty."),("Review","Spaced return of the key steps, never a punishing streak.")],
 types_h="Fifteen kinds of step", types_p="From numbers and formulas to maps, sorting, cloze, code and open reflection that is never auto-graded.",
 types=["explain","numeric","expression","choice","reorder","match","categorize","fill","text","select-text","hotspot","manipulate","plot","code","reflect"],
 stat_h="Where it stands", stat_p="An honest list.",
 done_h="Done", done=["Specification: {spec} sections, {adr} recorded decisions","Licences decided: MPL-2.0 for code, CC BY-SA 4.0 for content, DCO sign-off, no CLA","Curriculum model with release gates R1–R6","{prog} programmes ({official} official, {consult} consultation drafts) across primary, lower secondary and upper secondary","Registry of {disc} disciplines and {lessons} AI-drafted, unreviewed seed lessons","Content format with 15 step types","Validator with {neg} negative tests that must fail for their declared reason","Signed, reproducible lesson packs (Ed25519, k-of-n signatures)","Two adversarial reviews and their fixes","Draft apps: a web app with all {lessons} lessons and every step type, an Android APK and an iPhone IPA"],
 open_h="Still open", open=["Name clearance: official trademark search (TMview), handle and domain checks, native-speaker checks","Legal notes (official texts, DCO and GDPR) confirmed by counsel","Verbatim wording of the seed programă compared with the original","Reviewers and signing keys: real people, not yet recruited","The apps beyond the draft: reviewed lessons, accessibility audit with real users, device tests, store releases"],
 lang_h="Many languages, five scripts", lang_p="Romanian first. Then the languages of Romania's national minorities and more: 27 target languages, each offered only once a native-speaking teacher has reviewed it.",
 langs=["Romanian","English","French","Italian","Spanish","Portuguese","German","Hungarian","Albanian","Armenian","Bulgarian","Croatian","Czech","Greek","Hebrew / Yiddish","Macedonian","Polish","Romani","Lipovan Russian","Ruthenian","Serbian","Slovak","Tatar","Turkish","Ukrainian","Esperanto","Latin"],
 scripts="Latin · Cyrillic · Greek · Armenian · Hebrew",
 join_h="Join in", join_p="Teachers, translators, accessibility reviewers, designers and developers are welcome. Contributions are accepted under the licence of the file they change, signed off with the DCO.",
 join=[("Teachers","Review or write lessons for your subject."),("Translators","Native-speaking teachers for each language."),("Developers","Engine, player, widgets: code is accepted under MPL-2.0 with a DCO sign-off.")],
 lic="Code: MPL-2.0. Lessons, curriculum data, specification and these pages: CC BY-SA 4.0. The name and logo follow the trade-free trademark policy.",
 foot="AhaOrbis is a working name and is not yet cleared as a trademark. Not affiliated with any company that uses a similar word.", repo="Repository files", readme="README",
 sources="Programme facts checked on 2026-11-30 against the Monitorul Oficial, Partea I, nr. 4 bis / 8.I.2026; approving order OMEC 6.930/2025 per Ministry press releases."),
"ro": dict(
 lang="ro", file="ro.html", other="index.html", other_name="English", other_lang="en", dname="ro", aname="ro",
 title="AhaOrbis · Descoperă ca să înțelegi",
 desc="O aplicație de învățare open-source, offline și fără comerț cu datele, cu cursuri construite pe programele școlare naționale din România, pentru toate disciplinele.",
 skip="Sari la conținut", nav=["Ideea","Încearcă un pas","Ghid de utilizare","Discipline","Cum funcționează","Stadiu","Limbi","Alătură-te"], navlabel="Principal",
 badge="Specificație v0.3 · ciorne de aplicații",
 h1="Descoperă ca să <em>înțelegi</em>.",
 lead="AhaOrbis este o aplicație de învățare gratuită și open-source, care funcționează offline, fără conturi și fără urmărire. Cursurile urmează programele școlare naționale din România, pentru <strong>toate</strong> disciplinele.",
 cta1="Citește specificația", cta2="Ajută la recenzia unei lecții",
 note_status="Ciorne pe care le poți încerca azi: o aplicație web, un APK Android și un IPA pentru iPhone. Lecțiile sunt schițe scrise cu AI, încă nerevizuite de profesori.",
 idea_h="Cursurile contează mai mult decât aplicația",
 idea=[("Problema întâi","Elevul încearcă înainte să i se spună. Explicația vine după efort, deci are de ce să se agațe."),
       ("Fidel programei","Fiecare pas indică competențele specifice pe care le servește. O poartă de acoperire arată ce e acoperit și ce nu, în loc să afirme."),
       ("Fără comerț cu datele","Fără conturi, telemetrie, reclame sau variantă plătită. Progresul rămâne pe dispozitiv; mutarea lui e un export pe care îl alegi tu."),
       ("Verificat de oameni","Un profesor aprobă fiecare lecție publicată. AI poate ajuta la redactare, dar nu publică. Cheile numerice sunt deduse independent și recalculate.")],
 try_h="Încearcă un pas", try_p="Așa arată formatul de lecție în acțiune (un pas-schiță, nu aplicația). Încearcă înainte să citești indiciile.",
 q="Într-o sală de spectacole, primul rând are 12 locuri, iar fiecare rând următor are cu 2 locuri mai mult decât cel dinaintea lui. Câte locuri are <strong>rândul 5</strong>?",
 lab="Răspunsul tău", check="Verifică", hint="Arată un indiciu", again="Încearcă alt răspuns", ok="Corect. Ai adăugat de patru ori câte 2 locuri la cele 12 din primul rând.",
 wrong={"22":"22 ar fi rândul 6. Între rândul 1 și rândul 5 sunt doar 4 salturi de câte 2 locuri.","10":"10 = 5 · 2 ignoră cele 12 locuri de la început.","_":"Încă nu. Uită-te cum se schimbă numărul de la un rând la următorul."},
 hints=["Cu câte locuri crește fiecare rând?","Scrie primele rânduri unul sub altul: 12, 14, …"],
 empty="Scrie întâi un număr.", nohints="Nu mai sunt indicii. Încearcă să scrii primele cinci rânduri.",
 disc_h="Toate disciplinele, pe rând", disc_p="Tot curriculumul național e în registru. O disciplină înaintează doar când un profesor calificat e gata să o recenzeze. Astăzi registrul are {prog} {de_prog}programe și {lessons} {de_lessons}lecții-schiță; niciuna nu e recenzată, pilotată sau publicată.",
 st={"seeded":"lecție-sămânță (draft)","planned":"urmează","later":"mai târziu"},
 how_h="Cum funcționează o lecție", how_p="Fiecare lecție urmează același arc scurt, la orice disciplină.",
 phases=[("Cârlig","O problemă concretă de încercat, încă fără nimic explicat."),("Descoperire","Explorare ghidată a unui tipar, cu indicii și feedback pe greșeala probabilă."),("Formalizare","Ideea primește un nume și o regulă scurtă."),("Transfer","Un context nou, cu dificultate crescândă."),("Recapitulare","Revenire eșalonată la pașii-cheie, niciodată o serie care pedepsește.")],
 types_h="Cincisprezece feluri de pași", types_p="De la numere și formule la hărți, sortări, texte lacunare, cod și reflecție deschisă, care nu e notată automat.",
 types=["explain","numeric","expression","choice","reorder","match","categorize","fill","text","select-text","hotspot","manipulate","plot","code","reflect"],
 stat_h="Unde suntem", stat_p="O listă sinceră.",
 done_h="Făcut", done=["Specificația: {spec} {de_spec}secțiuni, {adr} {de_adr}decizii consemnate","Licențe decise: MPL-2.0 pentru cod, CC BY-SA 4.0 pentru conținut, semnătură DCO, fără CLA","Modelul de curriculum cu porți de lansare R1–R6","{prog} {de_prog}programe ({official} oficiale, {consult} în consultare), pentru primar, gimnaziu și liceu","Registru de {disc} {de_disc}discipline și {lessons} {de_lessons}lecții-sămânță redactate cu AI (nerecenzate)","Format de lecții cu 15 tipuri de pași","Validator cu {neg} {de_neg}teste negative, fiecare trebuind să pice din motivul declarat","Pachete de lecții semnate și reproductibile (Ed25519, semnături k din n)","Două recenzii adversariale și corecturile lor","Aplicații-ciornă: o aplicație web cu toate cele {lessons} {de_lessons}lecții și toate tipurile de pași, un APK Android și un IPA pentru iPhone"],
 open_h="Încă deschis", open=["Verificarea numelui: căutare oficială de mărci (TMview), identificatori și domenii, verificări cu vorbitori nativi","Notele juridice (texte oficiale, DCO și GDPR) confirmate de un jurist","Formularea textuală a programelor-sămânță comparată cu originalul","Recenzenți și chei de semnare: oameni reali, încă nerecrutați","Aplicațiile dincolo de ciornă: lecții revizuite, audit de accesibilitate cu utilizatori reali, teste pe dispozitive, lansări în magazine"],
 lang_h="Multe limbi, cinci alfabete", lang_p="Întâi româna. Apoi limbile minorităților naționale din România și altele: 27 de limbi țintă, fiecare oferită doar după ce un profesor vorbitor nativ a recenzat-o.",
 langs=["română","engleză","franceză","italiană","spaniolă","portugheză","germană","maghiară","albaneză","armeană","bulgară","croată","cehă","greacă","ebraică / idiș","macedoneană","poloneză","romani","rusă lipovenească","rutenă","sârbă","slovacă","tătară","turcă","ucraineană","esperanto","latină"],
 scripts="latin · chirilic · grecesc · armean · ebraic",
 join_h="Alătură-te", join_p="Profesori, traducători, recenzenți de accesibilitate, designeri și dezvoltatori sunt bineveniți. Contribuțiile se acceptă sub licența fișierului modificat, semnate cu DCO.",
 join=[("Profesori","Recenzează sau scrie lecții la disciplina ta."),("Traducători","Profesori vorbitori nativi pentru fiecare limbă."),("Dezvoltatori","Motor, player, widget-uri: codul se acceptă sub MPL-2.0, cu semnătură DCO.")],
 lic="Cod: MPL-2.0. Lecții, date de curriculum, specificație și aceste pagini: CC BY-SA 4.0. Numele și sigla urmează politica de marcă fără comerț cu datele.",
 foot="AhaOrbis este un nume de lucru și nu este încă verificat ca marcă. Fără legătură cu vreo companie care folosește un cuvânt asemănător.", repo="Fișierele depozitului", readme="README",
 sources="Faptele despre program au fost verificate la 30.11.2026 față de Monitorul Oficial, Partea I, nr. 4 bis din 8.I.2026; ordinul de aprobare OMEC 6.930/2025, după comunicatele Ministerului."),
}

CSS = (ROOT / "tools/gen/site.css").read_text(encoding="utf-8") + (ROOT / "apps/pwa/a11y.css").read_text(encoding="utf-8")

import math
EGG = {"en": ["Aha! You found the centre.", "Every planet here started as a question.", "Curiosity has no offline mode: it just works.", "Thirty-eight worlds, one orbit at a time.", "Mistakes are just data with better manners.", "You pressed the star. The star is pleased."],
       "ro": ["Aha! Ai găsit centrul.", "Fiecare planetă de aici a început ca o întrebare.", "Curiozitatea nu are mod offline: merge oricum.", "Treizeci și opt de lumi, câte o orbită pe rând.", "Greșelile sunt doar date cu maniere mai bune.", "Ai apăsat steaua. Steaua e încântată."]}
EGGL = {"en": "Secret: the star in the centre", "ro": "Secret: steaua din centru"}
MAPT = {
"en": dict(h="Thirty-eight disciplines, seven orbits", p="Each planet is a discipline with seed lessons; its size follows the number of lessons. Hover, focus or tap one to open its lessons.", aria="Map of the disciplines, grouped by area", lessons="lessons", pause="Pause motion", play="Play motion", all="All areas"),
"ro": dict(h="Treizeci și opt de discipline, șapte orbite", p="Fiecare planetă este o disciplină cu lecții-sămânță; mărimea ei urmează numărul de lecții. Trece cu mouse-ul, focalizează sau atinge una ca să-i deschizi lecțiile.", aria="Harta disciplinelor, grupate pe arii", lessons="lecții", pause="Oprește mișcarea", play="Pornește mișcarea", all="Toate ariile"),
}
def orrery(code):
    t, m, e = T[code], MAPT[code], html.escape
    rings, planets_total, maxn = "", 0, max(DISC_N.values())
    groups = ""
    for i, (aid, area) in enumerate(areas.items()):
        ds = sorted([d for d in reg["disciplines"] if d["area"] == aid and DISC_N.get(d["code"])], key=lambda d: d[t["dname"]])
        R = 112 + i * 50; ph = (i * 37) % 360
        rings += f'<circle class="rr k{i}" cx="500" cy="500" r="{R}" pathLength="1"/>'
        pl = ""
        for k, d in enumerate(ds):
            th = math.radians(ph + 360 * k / max(len(ds), 1)); n = DISC_N[d["code"]]
            r = 6 + 14 * math.sqrt(n / maxn)
            nm = d[t["dname"]]; cnt = f'{n} {m["lessons"]}'
            pl += f'<a href="{LP[code]["file"]}#d-{e(d["code"])}" data-n="{e(nm)}" data-c="{e(cnt)}" aria-label="{e(nm)}, {e(cnt)}"><circle class="pl c{i}" cx="{500 + R * math.cos(th):.1f}" cy="{500 + R * math.sin(th):.1f}" r="{r:.1f}"/></a>'
            planets_total += 1
        groups += f'<g class="rg k{i}">{pl}</g>'
    spark = f'<g class="spark" role="button" tabindex="0" aria-label="{e(EGGL[code])}"><circle cx="500" cy="500" r="44" opacity=".18"/><path d="M500 440 L513 487 L560 500 L513 513 L500 560 L487 513 L440 500 L487 487Z"/><circle class="core" cx="500" cy="500" r="9"/></g>'
    return f'<svg class="orrery" viewBox="0 0 1000 1000" role="group" aria-label="{e(m["aria"])}">{rings}{groups}{spark}</svg>'
def legend(code):
    m = MAPT[code]
    items = "".join(f'<li><button type="button" class="d{i}" data-k="{i}" aria-pressed="false">{html.escape(a[T[code]["aname"]])}</button></li>' for i, a in enumerate(areas.values()))
    return f'<ul class="legend">{items}<li><button type="button" class="pause" id="pause" aria-pressed="false">{html.escape(m["pause"])}</button></li></ul>'



GH = "https://github.com/chiuta/AhaOrbis/"
APP_URL = "https://chiuta.github.io/AhaOrbis/app/"
GET = {
"en": ("Get the apps (drafts)", "Web app", "Open the web app", "Android (APK)", "Download the APK", "iPhone (IPA)", "Download the IPA", "Releases page", "The web app is the reference version. The APK is debug-signed and the IPA is unsigned (it needs re-signing before it installs on an iPhone). Both are unreviewed drafts built by a manual workflow and never run on a device."),
"ro": ("Obține aplicațiile (ciorne)", "Aplicația web", "Deschide aplicația web", "Android (APK)", "Descarcă APK-ul", "iPhone (IPA)", "Descarcă IPA-ul", "Pagina de versiuni", "Aplicația web este versiunea de referință. APK-ul e semnat cu cheie de depanare, iar IPA-ul e nesemnat (trebuie re-semnat ca să se instaleze pe iPhone). Ambele sunt ciorne nerevizuite, construite de un workflow rulat manual și niciodată rulate pe un dispozitiv."),
}
GUIDE = {
"en": dict(h="User guide", p="How to use the AhaOrbis apps. Everything below is a draft: the screenshots are captured from the web app (apps/pwa) in a phone-sized browser window. The app contains all {lessons} seed lessons. The Android and iOS apps wrap the same interface; they have not been built or run on a device yet.",
 steps=[("1-list","Pick a lesson","The start screen lists the available lessons. Tap or press a lesson to open it. The button RO / EN switches the interface language."),
 ("2-numeric","Answer a step","Each lesson is a short series of steps. A numeric step asks for a number: type it and press Check. The bar at the top shows how far you are."),
 ("3-wrong","Wrong answer: learn from it","A wrong answer is never just \u201cwrong\u201d. If it matches a known misconception, the app says what went wrong and where to look."),
 ("4-hint","Ask for a hint","Press Hint for a nudge; each press shows the next hint, from gentle to more direct. Hints cost nothing."),
 ("5-correct","Correct answer","The app confirms and explains why it is right. Press Continue for the next step."),
 ("6-expression","Expressions","For formulas, type the expression (for example 2n+10). Any equivalent form is accepted."),
 ("7-explain","Short explanations","Explanation steps introduce the idea you just discovered. Formulas are shown as plain text for now."),
 ("9-choice","Multiple choice","Select an option (it stays outlined) and press Check."),
 ("10-choice-ok","Result of a choice","Feedback appears under the buttons; Continue moves on. At the end of the lesson you see your score and the next lesson.")  ,
 ("11-reorder","Put in order","Move the items with the up and down arrows, then press Check."),
 ("12-categorize","Sort into categories","Choose a category for every item from the menus, then press Check."),
 ("13-match","Match pairs","Pick the matching item for each entry on the left, then press Check.")],
 tips_h="Good to know", tips=["Search a lesson by title, id or grade, or browse by discipline and grade. Finished lessons are marked and your progress stays on this device (Reset progress clears it).","Works offline after the first load; nothing is sent anywhere, no account, no tracking.","Keyboard: Tab to move, Enter or Space to press. A skip link at the top jumps to the content.","Dark mode follows the system setting; animations respect the reduced-motion setting.","Open the web app: serve the folder apps/pwa with any static web server and open it in a browser, or install it from the browser menu as an app.","Mobile: apps/mobile builds Android (debug APK) and iOS (unsigned) from the same interface; see its README. Not yet tested."],
 dark="Dark mode", cap="Screenshot"),
"ro": dict(h="Ghid de utilizare", p="Cum folosești aplicațiile AhaOrbis. Tot ce urmează este o ciornă: capturile sunt făcute din aplicația web (apps/pwa), într-o fereastră de browser de mărimea unui telefon. Aplicația conține toate cele {lessons} lecții-sămânță. Aplicațiile Android și iOS împachetează aceeași interfață; nu au fost încă construite sau rulate pe un dispozitiv.",
 steps=[("1-list","Alege o lecție","Ecranul de start listează lecțiile disponibile. Atinge sau apasă o lecție ca să o deschizi. Butonul RO / EN schimbă limba interfeței."),
 ("2-numeric","Răspunde la un pas","Fiecare lecție e o serie scurtă de pași. Un pas numeric cere un număr: scrie-l și apasă Verifică. Bara de sus arată cât ai parcurs."),
 ("3-wrong","Răspuns greșit: înveți din el","Un răspuns greșit nu e doar „greșit”. Dacă seamănă cu o neînțelegere cunoscută, aplicația spune ce s-a întâmplat și unde să te uiți."),
 ("4-hint","Cere un indiciu","Apasă Indiciu pentru un imbold; fiecare apăsare arată următorul indiciu, de la discret la mai direct. Indiciile nu costă nimic."),
 ("5-correct","Răspuns corect","Aplicația confirmă și explică de ce e corect. Apasă Continuă pentru pasul următor."),
 ("6-expression","Expresii","Pentru formule scrii expresia (de exemplu 2n+10). Orice formă echivalentă este acceptată."),
 ("7-explain","Explicații scurte","Pașii de explicație pun nume ideii pe care tocmai ai descoperit-o. Formulele apar deocamdată ca text simplu."),
 ("9-choice","Alegere multiplă","Selectează o variantă (rămâne conturată) și apasă Verifică."),
 ("10-choice-ok","Rezultatul unei alegeri","Răspunsul apare sub butoane; Continuă te duce mai departe. La finalul lecției vezi scorul și lecția următoare."),
 ("11-reorder","Pune în ordine","Mută elementele cu săgețile sus și jos, apoi apasă Verifică."),
 ("12-categorize","Sortează pe categorii","Alege din meniuri categoria fiecărui element, apoi apasă Verifică."),
 ("13-match","Potrivește perechi","Alege perechea potrivită pentru fiecare element din stânga, apoi apasă Verifică.")],
 tips_h="Bine de știut", tips=["Caută o lecție după titlu, id sau clasă, sau răsfoiește pe discipline și clase. Lecțiile terminate sunt marcate, iar progresul rămâne pe acest dispozitiv („Șterge progresul” îl golește).","Funcționează offline după prima încărcare; nu se trimite nimic nicăieri, fără cont, fără urmărire.","Tastatură: Tab pentru a te muta, Enter sau Spațiu pentru a apăsa. O legătură de salt la început duce direct la conținut.","Modul întunecat urmează setarea sistemului; animațiile respectă setarea de mișcare redusă.","Deschide aplicația web: servește folderul apps/pwa cu orice server web static și deschide-l în browser, sau instalează-l din meniul browserului ca aplicație.","Mobil: apps/mobile construiește Android (APK de depanare) și iOS (nesemnat) din aceeași interfață; vezi README-ul. Netestat încă."],
 dark="Mod întunecat", cap="Captură"),
}
def shot(name, alt):
    b = base64.b64encode((ROOT / "site/guide" / f"{name}.png").read_bytes()).decode()
    return f'<img src="data:image/png;base64,{b}" alt="{html.escape(alt)}" width="260">'
TILES = {
"en": ("No install, works offline after the first visit", "Android, debug-signed, about 460 MB", "iPhone, unsigned: re-sign it before installing"),
"ro": ("Fără instalare, funcționează offline după prima vizită", "Android, semnat de depanare, circa 460 MB", "iPhone, nesemnat: trebuie re-semnat înainte de instalare"),
}
RAIL = {"en": ("Screens of the app", "Scroll sideways to see each step."), "ro": ("Ecranele aplicației", "Derulează lateral ca să vezi fiecare pas.")}
def guide_html(code):
    g, e, k, tl, rl = GUIDE[code], html.escape, GET[code], TILES[code], RAIL[code]
    tiles = (f'<a class="tile big" href="{APP_URL}"><b>{e(k[2])}</b><span>{e(tl[0])}</span></a>'
             f'<a class="tile" href="{GH}releases/download/draft-latest/AhaOrbis-draft.apk"><b>{e(k[4])}</b><span>{e(tl[1])}</span></a>'
             f'<a class="tile" href="{GH}releases/download/draft-latest/AhaOrbis-draft.ipa"><b>{e(k[6])}</b><span>{e(tl[2])}</span></a>')
    shots = [(n, h, d) for n, h, d in g["steps"]]
    items = "".join(f'<li><figure class="phone">{shot(code + "-" + n, h)}</figure><h3>{e(h)}</h3><p>{e(d)}</p></li>' for n, h, d in shots)
    items += f'<li><figure class="phone">{shot("ro-8-dark", g["dark"])}</figure><h3>{e(g["dark"])}</h3><p>{e(g["tips"][2])}</p></li>'
    tips = "".join(f"<li>{e(x)}</li>" for x in g["tips"])
    links = f'<a class="btn s" href="{GH}releases/tag/draft-latest">{e(k[7])}</a> <a class="btn s" href="{LP[code]["file"]}">{e(LP[code]["browse"].format(**N))}</a>'
    return (f'<section id="guide"><div class="wrap"><h2>{e(g["h"])}</h2><p class="sub">{e(g["p"].format(**N))}</p>'
            f'<div class="getapps">{tiles}</div><p class="small">{e(k[8])}</p><p class="cta">{links}</p>'
            f'<div class="railbar mt2"><h3 class="rt">{e(rl[0])}</h3><div class="railbtns"><button type="button" class="ghost" data-rail="-1" aria-label="&larr;">&larr;</button><button type="button" class="ghost" data-rail="1" aria-label="&rarr;">&rarr;</button></div></div>'
            f'<ul class="rail" id="rail" tabindex="0" aria-label="{e(rl[0])}. {e(rl[1])}">{items}</ul>'
            f'<h3 class="mt2 h3d">{e(g["tips_h"])}</h3><ul class="tick">{tips}</ul></div></section>')
LP = {
"en": dict(file="lessons.html", nav="All lessons", browse="Browse all {lessons} seed lessons", title="AhaOrbis · All seed lessons", h="All seed lessons", back="Back to the presentation", home="index.html", other="lectii.html", other_name="Română", other_lang="ro",
  p="Every seed lesson in the repository, grouped by discipline and grade. Each link opens the lesson source (YAML) on GitHub. All lessons are AI-drafted and not yet reviewed by teachers.", src="Source of this lesson (YAML)", search="Filter by title, id or grade", count="{n} lessons shown", none="No lesson matches.", lessons="lessons", skip="Skip to content"),
"ro": dict(file="lectii.html", nav="Toate lecțiile", browse="Răsfoiește toate cele {lessons} lecții-sămânță", title="AhaOrbis · Toate lecțiile-sămânță", h="Toate lecțiile-sămânță", back="Înapoi la prezentare", home="ro.html", other="lessons.html", other_name="English", other_lang="en",
  p="Toate lecțiile-sămânță din depozit, grupate pe discipline și clase. Fiecare legătură deschide sursa lecției (YAML) pe GitHub. Toate lecțiile sunt schițe scrise cu AI și încă nerevizuite de profesori.", src="Sursa acestei lecții (YAML)", search="Filtrează după titlu, id sau clasă", count="{n} lecții afișate", none="Nicio lecție nu se potrivește.", lessons="lecții", skip="Sari la conținut"),
}
GRADES = ["cp","i","ii","iii","iv","v","vi","vii","viii","ix","x","xi","xii"]

def grade_label(code, g):
    g = g.lower()
    if g == "cp": return "Clasa pregătitoare" if code == "ro" else "Preparatory grade"
    if g not in GRADES: return g.upper()
    n = GRADES.index(g)  # cp is 0, so i -> 1
    rom = g.upper()
    if code == "ro": return "Clasa I" if n == 1 else f"Clasa a {rom}-a"
    suf = "th" if 10 <= n % 100 <= 20 else {1: "st", 2: "nd", 3: "rd"}.get(n % 10, "th")
    return f"{n}{suf} Grade"

_ALL = None
def all_lessons():
    global _ALL
    if _ALL is None:
        y = YAML(typ="safe"); _ALL = []
        for f in sorted((ROOT / "content").glob("*/*/*/*.yaml")):
            if "schema" in f.parts: continue
            _ALL.append((f.parts[-3], f.parts[-2], f.relative_to(ROOT).as_posix(), y.load(f.read_text(encoding="utf-8"))))
    return _ALL
EX = {
"en": dict(pre="lessons-", h="Exercises", ans="Answer", hints="Hints", why="Explanation", steps="steps", back="All lessons", yaml="Lesson source (YAML)", type={"explain": "Explanation", "choice": "Multiple choice", "numeric": "Numeric", "expression": "Expression", "reorder": "Put in order", "categorize": "Sort into categories", "match": "Match pairs"}, correct="correct", cats="Categories", items="Items", note="Answers are shown for reviewers. All lessons are AI-drafted and unreviewed."),
"ro": dict(pre="lectii-", h="Exerciții", ans="Răspuns", hints="Indicii", why="Explicație", steps="pași", back="Toate lecțiile", yaml="Sursa lecției (YAML)", type={"explain": "Explicație", "choice": "Alegere multiplă", "numeric": "Numeric", "expression": "Expresie", "reorder": "Pune în ordine", "categorize": "Sortează pe categorii", "match": "Potrivește perechi"}, correct="corect", cats="Categorii", items="Elemente", note="Răspunsurile sunt afișate pentru revizori. Toate lecțiile sunt schițe scrise cu AI, nerevizuite."),
}
_SUB = dict(zip("0123456789+-=()aeoxhklmnpst", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜ"))
_SUP = dict(zip("0123456789+-=()ni", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ"))
def _script(m, tbl, mark):
    g = m.group(1) if m.group(1) is not None else m.group(2)
    return "".join(tbl[c] for c in g) if all(c in tbl for c in g) else (mark + "(" + g + ")" if len(g) > 1 else mark + g)
def _tex(t):
    """Light LaTeX-to-text: enough to read formulas without a math renderer."""
    t = t.replace("$$", "").replace("$", "")
    for _ in range(3): t = re.sub(r"\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}", r"(\1)/(\2)", t)
    t = re.sub(r"\\sqrt\{([^{}]*)\}", r"√(\1)", t)
    for k, v in {"\\cdot": "·", "\\times": "×", "\\le": "≤", "\\ge": "≥", "\\neq": "≠", "\\pm": "±", "\\pi": "π", "\\infty": "∞", "\\Rightarrow": "⇒", "\\rightarrow": "→", "\\to": "→", "\\in": "∈", "\\left": "", "\\right": "", "\\,": " ", "\\%": "%"}.items(): t = t.replace(k, v)
    t = re.sub(r"\\(?:text|mathrm|mathbf|operatorname)\{([^{}]*)\}", r"\1", t).replace("\\displaystyle", "")
    _G = dict(alpha="α", beta="β", gamma="γ", delta="δ", theta="θ", lambda_="λ", mu="μ", sigma="σ", omega="ω", Delta="Δ", Omega="Ω", varphi="φ", phi="φ", epsilon="ε", varepsilon="ε", rho="ρ", tau="τ", ne="≠", leq="≤", geq="≥", approx="≈", circ="°", ldots="…", dots="…", cdots="…", mid="|", lvert="|", rvert="|", sum="Σ", prod="Π", int="∫", forall="∀", exists="∃", cup="∪", cap="∩", subset="⊂", emptyset="∅", neq="≠", equiv="≡", sim="~", perp="⊥", parallel="∥", angle="∠", triangle="△", degree="°", quad=" ", qquad="  ", lt="<", gt=">")
    t = t.replace("\\\\", " ")
    t = re.sub(r"\\([A-Za-z]+)", lambda m: _G.get(m.group(1), m.group(1)), t)
    t = t.replace("\\", "")
    t = re.sub(r"_\{([^{}]*)\}|_([A-Za-z0-9])", lambda m: _script(m, _SUB, "_"), t)
    t = re.sub(r"\^\{([^{}]*)\}|\^([A-Za-z0-9])", lambda m: _script(m, _SUP, "^"), t)
    return t
def _rich(txt):
    t = html.escape(_tex(str(txt))); t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t); return t
def _paras(txt): return "".join(f"<p>{_rich(p)}</p>" for p in str(txt or "").strip().split("\n\n") if p.strip())
def step_html(st, x):
    ty, ans = st.get("type"), st.get("answer") or {}
    body = _paras(st.get("prompt")); key = ""
    if ty == "choice":
        good = set(ans.get("correct") or [])
        body += "<ul class=\"opts\">" + "".join(f'<li{" class=\"good\"" if o["id"] in good else ""}>{_rich(o["text"])}{(" <b>✓ " + x["correct"] + "</b>") if o["id"] in good else ""}</li>' for o in st.get("options", [])) + "</ul>"
    elif ty == "numeric":
        key = _rich(ans.get("value"))
    elif ty == "expression":
        key = f"<code>{html.escape(str(ans.get('value')))}</code>"
    elif ty == "reorder":
        items = {i["id"]: i["text"] for i in st.get("items", [])}
        body += f'<p class="sm">{x["items"]}:</p><ul class="opts">' + "".join(f"<li>{_rich(i['text'])}</li>" for i in st.get("items", [])) + "</ul>"
        key = "<ol>" + "".join(f"<li>{_rich(items.get(i, i))}</li>" for i in ans.get("order", [])) + "</ol>"
    elif ty == "categorize":
        cats = {c["id"]: c["text"] for c in st.get("categories", [])}; items = {i["id"]: i["text"] for i in st.get("items", [])}
        body += f'<p class="sm">{x["cats"]}: ' + " · ".join(f"<b>{_rich(c)}</b>" for c in cats.values()) + f'</p><p class="sm">{x["items"]}:</p><ul class="opts">' + "".join(f"<li>{_rich(i)}</li>" for i in items.values()) + "</ul>"
        key = "<ul>" + "".join(f"<li>{_rich(items.get(i, i))} → <b>{_rich(cats.get(c, c))}</b></li>" for i, c in (ans.get("assign") or {}).items()) + "</ul>"
    elif ty == "match":
        L = {i["id"]: i["text"] for i in st.get("left", [])}; R = {i["id"]: i["text"] for i in st.get("right", [])}
        body += '<div class="two2"><ul class="opts">' + "".join(f"<li>{_rich(v)}</li>" for v in L.values()) + '</ul><ul class="opts">' + "".join(f"<li>{_rich(v)}</li>" for v in R.values()) + "</ul></div>"
        key = "<ul>" + "".join(f"<li>{_rich(L.get(p['left'], p['left']))} — {_rich(R.get(p['right'], p['right']))}</li>" for p in ans.get("pairs", [])) + "</ul>"
    extra = ""
    if key: extra += f'<details class="a"><summary>{x["ans"]}</summary><div>{key}</div></details>'
    if st.get("hints"): extra += f'<details class="a"><summary>{x["hints"]}</summary><ol>' + "".join(f"<li>{_rich(h)}</li>" for h in st["hints"]) + "</ol></details>"
    if st.get("on_correct"): extra += f'<details class="a"><summary>{x["why"]}</summary><div>{_rich(st["on_correct"])}</div></details>'
    return f'<li class="ex"><span class="ty">{html.escape(x["type"].get(ty, ty or ""))}</span>{body}{extra}</li>'
FX = (ROOT / "tools/gen/fx.js").read_text(encoding="utf-8") + "\n" + (ROOT / "apps/pwa/a11y.js").read_text(encoding="utf-8")
SUBCSS = (ROOT / "tools/gen/sub.css").read_text(encoding="utf-8")
THEME_L = {"en": ("Dark theme", "Light theme"), "ro": ("Temă întunecată", "Temă luminoasă")}
def subnav(code, lp):
    e = html.escape
    lab = {"en": ("Presentation", "User guide", "Disciplines", "All lessons"), "ro": ("Prezentare", "Ghid de utilizare", "Discipline", "Toate lecțiile")}[code]
    items = [(lp["home"], lab[0]), (lp["home"] + "#guide", lab[1]), (lp["home"] + "#disc", lab[2]), (lp["file"], lab[3])]
    return '<nav aria-label="Main"><ul>' + "".join(f'<li><a href="{h}">{e(t)}</a></li>' for h, t in items) + '</ul></nav>'
def tt(code):
    d, l = THEME_L[code]
    return f'<button class="tt" type="button" data-d="{d}" data-l="{l}"></button>'
def exercises_page(code, disc):
    t, lp, x, e = T[code], LP[code], EX[code], html.escape
    names = {d["code"]: d[t["dname"]] for d in reg["disciplines"]}
    rows = [(g, path, d) for dd, g, path, d in all_lessons() if dd == disc]
    rows.sort(key=lambda r: (GRADES.index(r[0].lower()) if r[0].lower() in GRADES else 99, r[2].get("id", "")))
    out = ""; cur = None
    for g, path, d in rows:
        if g != cur: out += f"<h2>{e(grade_label(code, g))}</h2>"; cur = g
        steps = "".join(step_html(st, x) for st in d.get("steps", []))
        out += f'<details class="lsn" id="{e(d["id"])}"><summary>{e(d["title"])} <small>{e(d["id"])} · {len(d.get("steps", []))} {x["steps"]}</small></summary><p class="sm"><a href="{L(path)}">{e(x["yaml"])}</a></p><ol class="exl" lang="{e(d.get("lang", "ro"))}">{steps}</ol></details>'
    title = f'AhaOrbis · {names.get(disc, disc)} · {x["h"]}'
    cfg_back = f'{lp["file"]}#d-{disc}'
    return f"""<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<style>{CSS}{LCSS}{XCSS}{SUBCSS}</style>
</head>
<body>
<a class="skip" href="#main">{e(lp['skip'])}</a>
<header class="top"><div class="wrap"><a class="brand" href="{lp['home']}"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="15" fill="none" stroke="var(--teal)" stroke-width="2.6"/><path d="M29 6 L31 12 L37 14 L31 16 L29 22 L27 16 L21 14 L27 12Z" fill="var(--amber)"/></svg>AhaOrbis</a>{subnav(code, lp)}<span class="tools">{tt(code)}<a class="lang" href="{EX[lp['other_lang']]['pre']}{disc}.html" hreflang="{lp['other_lang']}" lang="{lp['other_lang']}">{e(lp['other_name'])}</a></span></div></header>
<main id="main"><section class="plain"><div class="wrap"><p><a href="{cfg_back}">&larr; {e(x['back'])}</a></p><h1>{e(names.get(disc, disc))} · {e(x['h'])} <small>({len(rows)})</small></h1><p class="sub">{e(x['note'])}</p>{out}</div></section></main>
<script>
{FX}
(function(){{function go(){{var h=location.hash.slice(1),d=h&&document.getElementById(h);if(d&&d.tagName==='DETAILS'){{d.open=true;var z=function(){{var b=document.querySelector('header.top'),o=b?b.getBoundingClientRect().height:0;window.scrollTo({{top:d.getBoundingClientRect().top+window.pageYOffset-o-8,behavior:'instant'}})}};z();setTimeout(z,120);setTimeout(z,500)}}}}window.addEventListener('hashchange',go);go()}})();
</script>
</body></html>
"""
XCSS = ".exl{list-style:none;padding:0;margin:.4rem 0}.ex{border-top:1px dashed var(--line);padding:.7rem 0;font:1rem/1.5 var(--ui)}.ex p{margin:.3rem 0;white-space:pre-line}.ty{display:inline-block;font:700 .75rem var(--ui);text-transform:uppercase;letter-spacing:.04em;color:var(--teal);margin-bottom:.2rem}.opts{margin:.3rem 0;padding-left:1.2rem}.opts li.good{font-weight:600}details.a{margin:.3rem 0 .3rem .6rem}details.a summary{cursor:pointer;color:var(--teal)}details.a div,details.a ol,details.a ul{margin:.3rem 0 .3rem 1rem}.sm{font-size:.9rem;color:var(--mute)}.two2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}details.lsn{border:1px solid var(--line);border-radius:.6rem;margin:.5rem 0;padding:.3rem .9rem;background:var(--card)}details.lsn>summary{cursor:pointer;font:600 1.05rem var(--ui);padding:.3rem 0}"

def lessons_page(code):
    t, lp, e = T[code], LP[code], html.escape
    y = YAML(typ="safe"); by = {}
    for f in sorted((ROOT / "content").glob("*/*/*/*.yaml")):
        if "schema" in f.parts: continue
        d = y.load(f.read_text(encoding="utf-8"))
        lang_dir, disc, grade = f.parts[-4], f.parts[-3], f.parts[-2]
        by.setdefault(disc, {}).setdefault(grade, []).append((d.get("title", f.stem), d.get("id", f.stem), d.get("lang", lang_dir), f.relative_to(ROOT).as_posix()))
    names = {d["code"]: d[t["dname"]] for d in reg["disciplines"]}
    gk = lambda g: GRADES.index(g.lower()) if g.lower() in GRADES else 99
    blocks = ""
    for disc in sorted(by, key=lambda c: names.get(c, c).lower()):
        n = sum(len(v) for v in by[disc].values()); inner = ""
        for g in sorted(by[disc], key=gk):
            li = "".join(f'<li lang="{e(lg)}" data-s="{e((tt + " " + i + " " + g).lower())}"><a href="{EX[code]["pre"]}{e(disc)}.html#{e(i)}">{e(tt)}</a> <small>{e(i)} · <a href="{L(path)}">YAML</a></small></li>' for tt, i, lg, path in sorted(by[disc][g], key=lambda x: x[1]))
            inner += f'<h4>{e(grade_label(code, g))}</h4><ul class="ll">{li}</ul>'
        blocks += f'<details class="disc" id="d-{e(disc)}"><summary>{e(names.get(disc, disc))} <small>· {n} {e(lp["lessons"])}</small></summary>{inner}</details>'
    total = sum(len(v) for g in by.values() for v in g.values())
    cfg = json.dumps({"count": lp["count"], "none": lp["none"]}, ensure_ascii=False).replace("</", "<\\/")
    return f"""<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(lp['title'])}</title>
<link rel="alternate" hreflang="{lp['other_lang']}" href="{lp['other']}">
<style>{CSS}{LCSS}{SUBCSS}</style>
</head>
<body>
<a class="skip" href="#main">{e(lp['skip'])}</a>
<header class="top"><div class="wrap"><a class="brand" href="{lp['home']}"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="15" fill="none" stroke="var(--teal)" stroke-width="2.6"/><path d="M29 6 L31 12 L37 14 L31 16 L29 22 L27 16 L21 14 L27 12Z" fill="var(--amber)"/></svg>AhaOrbis</a>{subnav(code, lp)}<span class="tools">{tt(code)}<a class="lang" href="{lp['other']}" hreflang="{lp['other_lang']}">{e(lp['other_name'])}</a></span></div></header>
<main id="main"><section class="plain"><div class="wrap"><p><a href="{lp['home']}">&larr; {e(lp['back'])}</a></p><h1>{e(lp['h'])} <small>({total})</small></h1><p class="sub">{e(lp['p'])}</p>
<p><label for="q">{e(lp['search'])}</label><br><input id="q" type="search" autocomplete="off"> <span id="n" role="status" aria-live="polite"></span></p>
{blocks}<p id="none" hidden>{e(lp['none'])}</p></div></section></main>
<script>
{FX}
(function(){{var C={cfg},q=document.getElementById('q'),n=document.getElementById('n'),no=document.getElementById('none'),L=[].slice.call(document.querySelectorAll('li[data-s]')),D=[].slice.call(document.querySelectorAll('details.disc'));
function run(){{var v=q.value.trim().toLowerCase(),c=0;L.forEach(function(li){{var m=!v||li.getAttribute('data-s').indexOf(v)>-1;li.hidden=!m;if(m)c++}});
D.forEach(function(d){{var any=d.querySelector('li:not([hidden])');d.hidden=!any;if(v)d.open=!!any;}});
[].slice.call(document.querySelectorAll('h4')).forEach(function(h){{h.hidden=!h.nextElementSibling.querySelector('li:not([hidden])')}});
n.textContent=C.count.replace('{{n}}',c);no.hidden=c>0}}
q.addEventListener('input',run);run();function go(){{var h=location.hash.slice(1),d=h&&document.getElementById(h);if(d&&d.tagName==='DETAILS'){{d.open=true;var z=function(){{var b=document.querySelector('header.top'),o=b?b.getBoundingClientRect().height:0;window.scrollTo({{top:d.getBoundingClientRect().top+window.pageYOffset-o-8,behavior:'instant'}})}};z();setTimeout(z,120);setTimeout(z,500)}}}}window.addEventListener('hashchange',go);go();}})();
</script>
</body></html>
"""
LCSS = ".plain{border-top:0}.ll{margin:.2rem 0 .8rem;padding-left:1.2rem;font:1rem var(--ui)}.ll li{margin:.15rem 0}.ll small{color:var(--mute)}details.disc{border:1px solid var(--line);border-radius:.6rem;margin:.5rem 0;padding:.4rem .9rem;background:var(--card)}details.disc summary{cursor:pointer;font:600 1.05rem var(--ui);padding:.3rem 0}h4{margin:.6rem 0 .1rem;font:700 .9rem var(--ui);color:var(--mute)}input[type=search]{font:inherit;padding:.5rem .7rem;min-width:18rem;max-width:100%;border:1.5px solid var(--ink);border-radius:.5rem;background:var(--card);color:var(--ink)}[hidden]{display:none!important}"
DISC_N = {}
for _f in (ROOT / "content").glob("*/*/*/*.yaml"):
    if "schema" not in _f.parts: DISC_N[_f.parts[-3]] = DISC_N.get(_f.parts[-3], 0) + 1
def disc_link(d, t, code):
    """Discipline name; a link to its lessons on the lessons page when it has seed lessons."""
    name = html.escape(d[t["dname"]])
    n = DISC_N.get(d["code"], 0)
    if not n: return name
    return f'<a href="{LP[code]["file"]}#d-{html.escape(d["code"])}">{name}</a> <small>({n})</small>'
def build(code):
    t = T[code]
    e = html.escape
    nav_ids = ["idea","try","guide","disc","how","status","lang","join"]
    nav = "".join(f'<li><a href="#{i}">{e(n)}</a></li>' for i,n in zip(nav_ids,t["nav"]))
    nav += f'<li><a href="{LP[code]["file"]}">{e(LP[code]["nav"])}</a></li>'
    idea = "".join(f'<div><dt>{e(h)}</dt><dd>{e(p)}</dd></div>' for h,p in t["idea"])
    # disciplines
    disc = ""
    for ai,(aid,a) in enumerate(areas.items()):
        items = [d for d in reg["disciplines"] if d["area"]==aid]
        chips = "".join(f'<li class="chip {d["status"]}">{disc_link(d, t, code)} <small>· {e(t["st"].get(d["status"], d["status"]))}</small></li>' for d in items)
        disc += f'<details class="area-d d{ai}" name="areas"><summary><span class="area">{e(a[t["aname"]])}</span> <small>({len(items)})</small></summary><ul class="chips">{chips}</ul></details>'
    phases = "".join(f'<li><b>{e(h)}</b><span>{e(p)}</span></li>' for h,p in t["phases"])
    types = " ".join(f'<code class="t">{e(x)}</code>' for x in t["types"])
    done = "".join(f"<li>{e(x.format(**N))}</li>" for x in t["done"]); opn = "".join(f"<li>{e(x)}</li>" for x in t["open"])
    langs = "".join(f'<li class="chip">{e(x)}</li>' for x in t["langs"])
    join = "".join(f'<div class="card"><h3>{e(h)}</h3><p>{e(p)}</p></div>' for h,p in t["join"])
    js_cfg = json.dumps({k: t[k] for k in ("ok","wrong","hints","empty","nohints","hint","again","check")}, ensure_ascii=False).replace("</", "<\\/")
    js_cfg = json.dumps({**{k: t[k] for k in ("ok","wrong","hints","empty","nohints","hint","again","check")}, "egg": EGG[code], "eggl": EGGL[code], "pause": MAPT[code]["pause"], "play": MAPT[code]["play"]}, ensure_ascii=False).replace("</", "<\\/")
    JS = (ROOT / "tools/gen/site.js").read_text(encoding="utf-8").replace("__CFG__", js_cfg)
    mp = MAPT[code]; h1 = re.sub(r"</?em>", "", t["h1"])
    return f"""<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['title'])}</title>
<meta name="description" content="{e(t['desc'])}">
<link rel="alternate" hreflang="{t['other_lang']}" href="{t['other']}">
<link rel="alternate" hreflang="{t['lang']}" href="{t['file']}">
<meta name="theme-color" content="#eef2fb" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#070c24" media="(prefers-color-scheme: dark)">
<style>{CSS}</style>
</head>
<body>
<a class="skip" href="#main">{e(t['skip'])}</a>
<header class="top"><div class="wrap">
<a class="brand" href="#top"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="15" fill="none" stroke="var(--teal)" stroke-width="2.6"/><path d="M29 6 L31 12 L37 14 L31 16 L29 22 L27 16 L21 14 L27 12Z" fill="var(--amber)"/></svg>AhaOrbis</a>
<nav aria-label="{e(t['navlabel'])}"><ul>{nav}</ul></nav>
<span class="tools">{tt(code)}<a class="lang" href="{t['other']}" hreflang="{t['other_lang']}" lang="{t['other_lang']}">{e(t['other_name'])}</a></span>
</div></header>
<main id="main">
<section class="hero" id="top"><div class="wrap">
<div><span class="badge">{e(t['badge'])}</span>
<h1>{h1}</h1>
<p class="lead">{t['lead']}</p>
<div class="cta"><a class="btn p" href="{APP_URL}">{e(GET[code][2])}</a><a class="btn s" href="#guide">{e(GUIDE[code]["h"])}</a><a class="btn s" href="{LP[code]["file"]}">{e(LP[code]["nav"])}</a></div>
<p class="small">{e(t['note_status'])}</p></div>
<figure class="map" id="map">{orrery(code)}<div class="tip" id="tip" role="tooltip" hidden></div>
<figcaption class="small cap">{e(mp['p'])}</figcaption>{legend(code)}</figure>
</div></section>

<section id="idea"><div class="wrap"><h2>{e(t['idea_h'])}</h2><dl class="principles">{idea}</dl></div></section>

<section id="try"><div class="wrap try"><div><h2>{e(t['try_h'])}</h2><p class="sub">{e(t['try_p'])}</p><p><a class="btn s" href="{L('content/ro/mat/ix/ro-mat-ix-progresii-001.yaml')}">{e(LP[code]["src"])}</a></p></div>
<div><div class="lesson" id="lesson"><p class="q">{t['q']}</p>
<form class="row" id="f" autocomplete="off"><div><label for="a">{e(t['lab'])}</label><input id="a" type="text" inputmode="numeric" aria-describedby="fb"></div>
<button type="submit">{e(t['check'])}</button><button type="button" class="ghost" id="h">{e(t['hint'])}</button></form>
<p class="fb" id="fb" role="status" aria-live="polite"></p></div></div></div></section>

{guide_html(code)}

<section id="disc"><div class="wrap"><h2>{e(t['disc_h'])}</h2><p class="sub">{e(t['disc_p'].format(**N))}</p>{disc}</div></section>

<section id="how"><div class="wrap"><h2>{e(t['how_h'])}</h2><p class="sub">{e(t['how_p'])}</p><ol class="arc">{phases}</ol>
<h3 class="mt2 h3d">{e(t['types_h'])}</h3><p class="sub mb6">{e(t['types_p'])}</p><p>{types}</p></div></section>

<section id="status"><div class="wrap"><h2>{e(t['stat_h'])}</h2><p class="sub">{e(t['stat_p'])}</p>
<div class="two"><div><h3>{e(t['done_h'])}</h3><ul class="tick">{done}</ul></div><div class="open"><h3>{e(t['open_h'])}</h3><ul class="tick">{opn}</ul></div></div>
<p class="small mt1">{e(t['sources'])}</p></div></section>

<section id="lang"><div class="wrap"><h2>{e(t['lang_h'])}</h2><p class="sub">{e(t['lang_p'])}</p><ul class="langs">{langs}</ul><p class="small">{e(t['scripts'])}</p></div></section>

<section id="join"><div class="wrap"><h2>{e(t['join_h'])}</h2><p class="sub">{e(t['join_p'])}</p><div class="grid">{join}</div>
<p class="small mt12">{e(t['lic'])}</p></div></section>
</main>
<footer><div class="wrap"><p>{e(t['foot'])}</p>
<p>{e(t['repo'])}: <a href="{L('README.md')}">{e(t['readme'])}</a> &middot; <a href="{L('README.ro.md')}">README.ro</a> &middot; <a href="{L('spec/README.md')}">spec</a> &middot; <a href="{L('curriculum/disciplines.yaml')}">disciplines.yaml</a> &middot; <a href="{L('spec/audit/')}">audit</a></p></div></footer>
<script>{FX}{JS}</script>
</body></html>
"""
import re
def finalize(doc, fname):
    """Add a Content-Security-Policy that allows only this page's own inline style and script (by hash)."""
    css = re.search(r"<style>(.*?)</style>", doc, re.S).group(1)
    js = re.search(r"<script>(.*?)</script>", doc, re.S).group(1)
    h = lambda s: "'sha256-" + base64.b64encode(hashlib.sha256(s.encode("utf-8")).digest()).decode() + "'"
    csp = (f"default-src 'none'; style-src {h(css)}; script-src {h(js)}; img-src data:; font-src 'self'; "
           "base-uri 'none'; form-action 'none'")
    meta = (f'<meta http-equiv="Content-Security-Policy" content="{csp}">'
            '<meta name="referrer" content="no-referrer"><link rel="icon" href="data:,">')
    lang = re.search(r'<html lang="(\w+)"', doc).group(1); ttl = re.search(r"<title>(.*?)</title>", doc, re.S).group(1)
    dm = re.search(r'<meta name="description" content="([^"]*)"', doc)
    desc = dm.group(1) if dm else T[lang]["desc"]
    base = "https://ahaorbis.chiuta.ro/"; img = base + f"og-{lang}.png"
    og = (f'<link rel="canonical" href="{base}{fname}"><meta property="og:type" content="website"><meta property="og:site_name" content="AhaOrbis">'
          f'<meta property="og:title" content="{ttl}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{base}{fname}">'
          f'<meta property="og:locale" content="{"ro_RO" if lang == "ro" else "en_US"}"><meta property="og:image" content="{img}"><meta property="og:image:type" content="image/png">'
          f'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{html.escape(T[lang]["h1"].replace("<em>", "").replace("</em>", ""))} — AhaOrbis">'
          f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{ttl}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="{img}">'
          '<meta name="theme-color" content="#eef2fb" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#070c24" media="(prefers-color-scheme: dark)">')
    return doc.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + meta + og, 1)

for code in T:
    (ROOT / "site" / T[code]["file"]).write_text(finalize(build(code), T[code]["file"]), encoding="utf-8", newline="\n")
    (ROOT / "site" / LP[code]["file"]).write_text(finalize(lessons_page(code), LP[code]["file"]), encoding="utf-8", newline="\n")
    for _d in sorted({r[0] for r in all_lessons()}):
        (ROOT / "site" / f'{EX[code]["pre"]}{_d}.html').write_text(finalize(exercises_page(code, _d), f'{EX[code]["pre"]}{_d}.html'), encoding="utf-8", newline="\n")
print("built")
