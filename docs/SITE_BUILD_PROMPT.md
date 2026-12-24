# Site build prompt — Sheba Cath Lab (draft v6l, December 2026)

Faithful summary of the specification this site was rebuilt from, plus the
pre-launch checklist. The full specification is held by the department.

## 1. Goal

Premium, image-style website for the Cath Lab of Sheba Medical Center, Tel
HaShomer (Leviev Heart Center): invasive cardiology, structural heart,
electrophysiology, pediatric catheterization and pulmonary-embolism care.
Audience: patients, families, referring physicians, international visitors.
Tone: luxurious, calm, innovative, trustworthy. Every fact is sourced;
nothing is invented.

## 2. Tech stack

React 18 + Vite 5, plain JavaScript, react-router-dom 6 **HashRouter**,
`base: './'`, one hand-written `src/styles.css`, no UI framework, no
analytics or external APIs. Google Fonts only: Playfair Display + Inter
(EN/RU), Frank Ruhl Libre + Heebo (HE), Amiri + Cairo (AR).
`<meta name="robots" content="noindex">` while the site is a draft.

## 3. Structure

```
index.html  vite.config.js
src/main.jsx            LangProvider > HashRouter > App
src/App.jsx             Sidebar + main (draft bar, routes, Ticker, Footer)
src/config.js           SHOW_REVIEW_NOTES, LOGOS, VIDEO, PHOTOS, BUILDING, BADGES
src/styles.css
src/i18n/               LANGS, LangProvider, useI18n(); en/ru/he/ar.json
src/data/               curated.js (teams + physicians), index.js (groups,
                        46 procedures, procIcon(), physiciansFor()),
                        contact.js, procedure-media.json
src/components/         Sidebar, Brand, Icon, bits (Avatar, PhysicianCard,
                        PageHead, Src, ReviewBox), Contact, Social, Ticker,
                        Footer, PulseLine, useReveal
src/pages/              Home, About, Procedures, ProcedureGroup, Physicians,
                        Physician, Misc (Contact, Review)
docs/SITE_BUILD_PROMPT.md
```

## 4. Routes

`#/` Home · `#/about` Department · `#/contact` Contact & appointments ·
`#/procedures` · `#/procedures/:groupId` (`#slug` opens that procedure) ·
`#/physicians` (`?team=<id>` scrolls to a team) · `#/physicians/:slug` ·
`#/review` Editorial review (pre-launch only).

## 5. Layout

Fixed 300px sidebar (250px at 721–1100px; slide-in drawer with a visible
"Menu" label below 880px), turquoise `#2AB998` sidebar icons only, glass
brand card, EN/RU/HE/AR switch, nav with procedure areas + counts and the
5 teams (physician name + main title on a second line), review link only
when `SHOW_REVIEW_NOTES`. Main: draft bar, page, running ticker of all
procedure names (pauses on hover, reverses in RTL, each name links to its
procedure), footer with brand/address/contact, social icons in brand
colors, "not medical advice" note, glowing gradient top line.

## 6. Design system (locked palette v6)

Deep navy `#000225 → #010A44 → #041358`; glowing cyan `#10ACE8` (core
`#04A6F6`); electric blue `#0E50DC`; magenta-violet `#C334B1`; hot pink
`#EB3B83`; turquoise `#2AB998`; white the only other color; body text navy
`#041358`. Tints/shades via `color-mix()` only. Exceptions: social brand
colors, `#000` inside CSS masks. No orange/red/black/grey otherwise.

Banner-light navy surfaces (hero, page heads, physician heads, milestones,
film poster, sidebar, ticker): electric-blue radial glow, glowing cyan
rings with electric glow shadows, orbit flare, light rays. Framed cards:
deep-blue header bar (`#0E50DC → #010A44`), white body, tone border/shadow.
Turquoise headings/titles; gradient-border tag pills; blended gradient
accents, never one solid color per category. ECG `PulseLine` background at
~20% opacity, full strength at the hero bottom. Reveal-on-scroll, hover
lifts, beating heart, light sweep, floating glows — all off under
`prefers-reduced-motion`. Serif display headings, 16–17px sans body, no
all-caps eyebrows. Responsive at 360/768/1024/1440; grids one column below
880px; ranking band 2×2 below 1180px.

Tones — areas: Diagnostic turquoise, Coronary magenta blend, Structural
deep blue, Circulatory support purple, Pulmonary embolism turquoise, EP
magenta blend. Teams: Interventional turquoise, EP magenta blend,
Pediatric cath deep blue, Pediatric EP purple, Acute care/PE deep blue.

Icons: hand-drawn thin-line SVG set; one icon per procedure via
`procIcon()` (angiography vessel tree, FFR gauge, IVUS waves, OCT eye,
PCI stent, atherectomy drill, lithotripsy shock waves, valves valve,
TEER clip, occluders plug, BASILICA/SESAME blade, pumps pump, ECMO
circuit, thrombolysis clot, PERT team, RF flame, cryo snowflake, PFA
bolt, pacemaker device, leadless capsule, ICD heart-with-bolt, CRT
leads, extraction hooked lead, loop recorder chip, radioablation
radiation). Arrows flip in RTL.

Photos: round frames with turquoise-to-sky-to-magenta ring; official
Sheba photos only via `config.PHOTOS`, initials until set. Brand block:
Sheba + Leviev logos side by side with divider, "Cath Lab & EP
Departments" beneath; text placeholders until official files are set —
no logo is ever drawn by hand. Cath Lab artwork (`cathFull`/`cathMark`/
`cathAnim`) shown unaltered when supplied.

Minimalist progressive disclosure (v6l): every topic is a clickable entry
opening its own level; home has no milestones; department sections are
collapsible `<details>` (Facilities open); procedure cards collapsed.

## 7. Languages and RTL

EN (default), RU, HE, AR; choice in localStorage; `<html lang dir>` set on
change; HE/AR full RTL via CSS logical properties, sidebar flips. Display
text in `src/i18n/<lang>.json` (`ui`, `brand`, `home`, `teams`, `groups`,
`about`, `review`); missing keys deep-merge from English. Acronyms stay
Latin (TAVI, PCI, TEER, ICD, CRT, MitraClip, Micra). Phone numbers in
`<bdi>`. Machine translations flagged for native medical review.

## 8. Pages

**Home:** hero (particles/rays/scan lines, three glowing brand chips,
"Precision care, *one catheter* at a time.", lead, two buttons); ranking
band of four fixed-height (172px) navy tiles — Sheba logo, Newsweek/
Statista "World's Best Smart Hospitals 2027" **#6** (Ynetnews, Oct 21,
2026), Cath Lab logo animation/still, "Newsweek | Statista" text box
**#7** "World's Best Hospitals 2026" (Jerusalem Post); no stat cards;
Heart Center band (`config.BUILDING` photo, framed card, opened 2007);
brand film 16:9 slot + 4 highlights (Innovation/Israel firsts, New
technology, Top-tier physicians — NIH, Harvard, Mayo Clinic, Johns
Hopkins, Scale); about paragraphs; 6 procedure-area cards; 5 team cards
linking to `#/physicians?team=`; contact. Logos/rankings only in the top
rows.

**About:** collapsible Facilities (open), Activity (large gradient
figures), Leadership (person cards), Milestones (timeline), Names,
Location — each with count, turquoise chevron, source chips. No rankings.

**Procedures:** 6 areas, 46 procedures (Diagnostic 7, Coronary 7,
Structural 13 incl. TAVI/TEER/LAAO/PFO/BASILICA/SESAME, Circulatory
support 3, Pulmonary embolism 3 incl. EKOS/thrombectomy/PERT, EP &
devices 13). Collapsed cards opening to description, indication,
team-level physician chips (individual assignments only from sourced
profiles), info + video slots from `procedure-media.json`, source chips.
"Performed at Sheba" badge only when a Sheba page says so. Turquoise
category/procedure icons; bottom category links styled like the ticker.

**Physician profile (CV first):** hero with monogram/photo, team, name,
main-title box with source chips or "provided by the department" mark;
CV card first; then clinical focus, procedures, research, publications,
innovation/trials, media, collapsible sources; side column at-a-glance,
LinkedIn only if verified (else "No verified LinkedIn profile found"),
next physician. Unsourced sections show "pending department confirmation".

**Contact:** Invasive Cardiology Unit 03-5302683, ground floor (0), Heart,
Chest and Vascular Center; Pacemaker Clinic & Davidai Arrhythmia Center
appointments 03-5305330 (Sun–Thu 08:00–15:00), nurse 03-5305353, fax
03-5307640, Heart Center floor 0; Safra Children's Heart Center
03-5308001 ext. 8 (Sun–Thu 08:00–15:00). Emails never printed — mail icon
with `mailto:` placeholder, calendar icon dials appointments, location
pin; `tel:+972…` links; 24/7 emergency note; Follow Sheba row.

**Social:** official accounts only, Global-footer order — Facebook
`shebaonlineorg`, LinkedIn company page, YouTube Sheba Global, X
`sheba_medical`, Instagram `sheba.medical.center`, TikTok dimmed/unlinked
until confirmed. Glyph-only icons in brand colors.

## 9. Teams and physicians (22)

Interventional & Structural: Barbash (Head of Invasive Cardiology Unit),
Fefer (Director of Catheterization Service), Guetta (Senior, former Unit
Director), Maor (Director, Heart Failure Institute), Regev, Grossman,
Elian (senior interventionalist, Director of Heart Institute outpatient
clinics), Sharon. EP (Davidai): Nof (Director, Davidai Arrhythmia
Center), Beinart (Director, Dept. of Cardiology), Sabbag (Head, Cardiac
Implantable Device Service), Katz, Lipchenko (profile pending),
Berkovitch (Deputy Director, Dept. of Cardiology), Gurevitz, Heller,
Massalha. Pediatric Cath: Borik-Chiger (Director, Pediatric
Interventional Cardiology), Mainzer. Pediatric EP: Bolkier,
Tejman-Yarden (also Director, Biomedical Engineering Hub, ARC). Acute
Care/PE: Matetzky (Director, ICCU; Deputy Director, Cardiology Division;
leads PE program). Titles without a source are marked "provided by the
department / to confirm".

## 10. Content rules

Public reputable sources only (Sheba, TAU, PubMed/Europe PMC, ESC 365,
societies, reputable press; Dun's 100 secondary). Each fact links to its
source. Never invent titles/dates/numbers/procedures; conflicts shown on
the review page. Department figures carry their chip. No patient data,
testimonials or unlicensed photos. Publication titles stay English.

## 11. Pre-launch switches & checklist

- `config.SHOW_REVIEW_NOTES`: `true` shows review boxes/draft bar/`#/review`;
  `false` hides all for launch.
- `config.LOGOS` / `PHOTOS` / `BUILDING` / `BADGES` / `VIDEO` /
  `CONTACT_MAILTO`: official files and values replace placeholders
  (then `placeholder: false` where applicable).
- Verify facts, rankings and "performed at Sheba" badges; complete CVs
  from sources; each physician approves his/her page.
- Native-speaker review of RU/HE/AR medical text.
- Confirm LinkedIn/YouTube URLs and official TikTok account.
- Remove `noindex` from `index.html`; set `SHOW_REVIEW_NOTES = false`.
- Publish only with department approval (GitHub Pages workflow ready).

## 12. Build

```bash
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```
