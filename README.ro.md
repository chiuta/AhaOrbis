# AhaOrbis

**Descoperă ca să înțelegi.** O aplicație de învățare open-source, care funcționează offline și
fără comerț cu datele (trade-free), cu cursuri construite pe **programele școlare naționale din
România**, pentru **toate disciplinele**.

🇬🇧 [Read in English → README.md](README.md) · 🌐 [Pagina de prezentare](https://chiuta.github.io/AhaOrbis/ro.html) · [Presentation page](https://chiuta.github.io/AhaOrbis/)


> **Aplicații (ciorne):** [aplicația web](https://chiuta.github.io/AhaOrbis/app/) · [APK Android](https://github.com/chiuta/AhaOrbis/releases/download/draft-latest/AhaOrbis-draft.apk) · [IPA iPhone, nesemnat](https://github.com/chiuta/AhaOrbis/releases/download/draft-latest/AhaOrbis-draft.ipa) · [versiuni](https://github.com/chiuta/AhaOrbis/releases/tag/draft-latest). Construite de workflow-ul manual `mobile-draft`; niciodată rulate pe un dispozitiv; IPA-ul e nesemnat.
>
> **Stadiu: specificație v0.3.** Nu există încă o aplicație finalizată; există doar ciorne: aplicație web offline (`apps/pwa`, toate lecțiile, toate tipurile de pași) și învelișuri mobile Tauri (`apps/mobile`), nerevizuite și netestate pe dispozitive. Există: o specificație completă (12
> secțiuni, 13 decizii consemnate), un strat de date curriculare cu 908 programe (651 oficiale, 256 în consultare, 1 înlocuit; 607 dintre cele oficiale și 254 dintre proiectele din consultare au fost citite la nivel de text, restul la nivel de structură (unele copii, mai ales la Religie, nu au fost comparate cu Monitorul Oficial); primar, gimnaziu, liceu,
> limbi ale minorităților și culte) și 1011 lecții-sămânță redactate cu AI, nerecenzate, un registru de 39 de discipline, un
> format de lecții cu 15 tipuri de pași, un validator ale cărui fixturi negative (35) trebuie să pice fiecare din
> motivul declarat, unelte pentru pachete de lecții semnate și reproductibile, licențe decise, CI cu
> unelte fixate prin hash-uri și o lecție-exemplu în formă de schiță. Numele AhaOrbis este
> **provizoriu** și nu a fost încă verificat juridic (ADR 0009).

## Ce este

Elevii învață făcând: întâi o problemă, o încercare, un răspuns imediat adaptat greșelii probabile,
abia apoi ideea primește un nume. Gândiți-vă la aplicațiile interactive de învățare „problemă
întâi”, dar gratuite, deschise, utilizabile fără internet și fără cont, și **fidele programelor
oficiale**: fiecare pas indică *competența specifică* pe care o servește, iar acoperirea este
*măsurată*, nu doar declarată.

Cursurile contează mai mult decât aplicația. Aplicația există ca să le livreze.

## Principii

- **Fidel programei:** programele sunt date; o poartă de acoperire arată ce competențe sunt servite.
- **Problema întâi:** încercare înainte de explicație; reluări eșalonate; feedback pe fiecare
  concepție greșită.
- **Offline și trade-free:** fără conturi, fără telemetrie, fără reclame, fără variantă plătită,
  fără urmărire.
- **Verificat de oameni:** un profesor aprobă fiecare lecție publicată; AI poate redacta, dar nu
  publică; cheile de răspuns numerice sunt deduse independent și recalculate de validator.
- **Accesibil și multilingv:** WCAG 2.2 AA este criteriu de lansare; 27 de limbi țintă în cinci
  alfabete (latin, chirilic, grecesc, armean, ebraic), începând cu româna.
- **Sigur pentru copii:** comisie extinsă de recenzie pentru subiectele sensibile, fără date
  personale; nimic despre sentimentele sau convingerile unui copil nu este notat ori păstrat.

## Disciplinele

Tot curriculumul național este în registru ([`curriculum/disciplines.yaml`](curriculum/disciplines.yaml),
[spec 11](spec/11-disciplines.md)): limba și literatura română, limbi ale minorităților și limba
maternă, limbi moderne și clasice, Matematică, Informatică, Fizică, Chimie, Biologie, Științe ale
naturii, Istorie, Geografie, Educație socială, Filosofie, Psihologie, Logică, Economie și educație
financiară, Sociologie, Religie, Istoria și tradițiile minorităților, Arte vizuale, Muzică, Educație
fizică, Educație pentru sănătate, Tehnologii, Educație antreprenorială, Dezvoltare personală și
consiliere, plus programele de specialitate. 38 din cele 39 de discipline din registru au fișiere de program și lecții-sămânță în stadiul de schiță
(`ant`, Educație antreprenorială, nu are încă); nimic nu este recenzat, pilotat sau publicat.

## De unde începi

| Vrei să… | Citește |
|---|---|
| Înțelegi proiectul | [`spec/01-vision-and-scope.md`](spec/01-vision-and-scope.md) |
| Vezi cum e modelat curriculumul | [`spec/02-curriculum.md`](spec/02-curriculum.md), [`curriculum/`](curriculum/) |
| Vezi ce discipline sunt planificate | [`spec/11-disciplines.md`](spec/11-disciplines.md) |
| Scrii o lecție | [`spec/03-pedagogy.md`](spec/03-pedagogy.md), [`spec/04-content-format.md`](spec/04-content-format.md), [`spec/08-authoring-and-contribution.md`](spec/08-authoring-and-contribution.md) |
| Lucrezi la software | [`spec/05-architecture.md`](spec/05-architecture.md), [`spec/06-technology.md`](spec/06-technology.md), [`spec/07-repo-and-conventions.md`](spec/07-repo-and-conventions.md) |
| Înțelegi riscurile | [`spec/12-threat-model.md`](spec/12-threat-model.md), [`spec/audit/`](spec/audit/) |
| Afli de ce s-a decis ceva | [`spec/adr/`](spec/adr/) |

(Specificațiile sunt scrise în engleză; conținutul cursurilor este în limba cursului, întâi româna.)

## Încearcă validatorul

```bash
python3 -m venv .venv && .venv/bin/pip install --require-hashes -r tools/requirements.txt   # Python ≥ 3.13; CI rulează pe Ubuntu 26.04 (Node ≥ 24 unde se folosește Node)
.venv/bin/python -I tools/validate/validate.py --coverage   # verifică tot (circa un minut pe o mașină liberă), afișează porțile R1–R6
.venv/bin/python -I tools/validate/validate.py --selftest   # fiecare fixture greșit și fiecare caz unitar trebuie să treacă testul
.venv/bin/python -I tools/pack/pack.py --selftest           # cazurile de atac pentru pachete semnate
.venv/bin/python -I tools/ci/check_dco.py --selftest        # verificarea semnăturii DCO
.venv/bin/reuse lint                                        # licențe
```

## Structură

```
spec/        specificația normativă, ADR-uri, rapoarte de audit
curriculum/  disciplines.yaml + programele oficiale ca date (scheme + YAML)
content/     lecții pe limbă/disciplină/clasă, schemă, fixture-uri de test
engine/      rulare lecții, verificare răspunsuri, planificator, progres   (planificat)
apps/        ciornă PWA, ciornă aplicații mobile (Tauri 2), desktop planificat
tools/       validate, pack (semnare/verificare), gen, ci, brand (există); coverage, translate-check (planificat)
governance/  registrul recenzenților, chei publice de semnare (goale până acceptă oameni reali)
site/        pagini de prezentare, engleză și română (statice, autonome)
```

## Decizii încă deschise (listă sinceră)

- **Verificarea numelui** (ADR 0009): o recenzie a găsit mărci AHA! și ORBIS în clasele de software;
  proprietarul a reintrodus numele AhaOrbis la 2026-12-01 și a acceptat acest risc. Nu este verificat oficial:
  rămân căutarea în TMview/EUIPO/OSIM, identificatorii, domeniile și verificările cu vorbitori nativi.
- **Un jurist** ar trebui să confirme notele juridice (texte oficiale, DCO și GDPR, politica de marcă).
- **Programa-sămânță:** formularea textuală a competențelor comparată cu originalul; ordinul de
  aprobare (OMEC 6.930/2025) confirmat pe prima pagină a Monitorului Oficial.
- **Numele din registru** aliniate cu planurile-cadru aprobate (OMEC 4350/2025): cele șapte arii se
  potrivesc; numele disciplinelor și clasele rămân `verify: true`.
- **Oamenii:** recenzenții, clasele-pilot și cele două chei de semnare nu există încă, deci nicio
  lecție nu poate fi publicată. E intenționat.

Vezi [`spec/audit/`](spec/audit/) pentru ambele recenzii adversariale.

## Licențe (decise, ADR 0007)

Cod, unelte, scheme și workflow-uri: **MPL-2.0**. Lecții, date de curriculum, specificație și
documentație: **CC BY-SA 4.0**. Contribuțiile se semnează cu **DCO**; fără CLA. Numele și sigla
urmează [`TRADEMARKS.md`](TRADEMARKS.md) (promisiunea fără comerț cu datele). Hartă și texte:
[`LICENSE.md`](LICENSE.md), [`LICENSES/`](LICENSES/), [`REUSE.toml`](REUSE.toml).

## Cum contribui

Profesori, traducători, recenzenți de accesibilitate și dezvoltatori sunt bineveniți, inclusiv cu cod: vezi
[`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) și
[`SECURITY.md`](SECURITY.md). Contribuțiile de conținut au nevoie de un recenzent de specialitate;
subiectele sensibile cer comisia extinsă (spec 08 §8.8).
