# AKA201 PBR I — UAS 16 Desember 2026: execution handoff

Current status: phases 0–4 BOUNDED ACCEPT (additive exam preparation); Phase 5 core CI PASS, browser verification in progress; preview READY. Production not yet authorized by verification gate. Historical entries below retain the status at each earlier checkpoint.
Baseline main commit: 1e27a22f969276578e12a2437b24d3560e3729fd
Baseline branch created from that exact commit. Scope: AKA201 only. No global redesign.

## Objective and acceptance contract
Paper-based, closed-book, 110 minutes, 7 pages, physical calculator only, per owner-provided exam brief. 1a–b 20 points (Sub-CPMK 3/4); 2a–b table essays 20 (4/5); 3a–d comprehensive case 60 (1–5). Not an authenticated exam paper. Preserve all existing material unless a verified correction is necessary. Minimum 80 distinct essays (25 conceptual/application, 20 calculation/analysis, 20 table, 15 comprehensive) and 10 distinct mocks; all require answer/rubric/QA. Do not label simulations original.

## Sources and provenance
- Library: Arens et al., Auditing: The Art and Science of Assurance Engagements, 15th Canadian edition, 2021; original PDF located, contents and preface read (physical PDF pages 2–6). Contents match chapter ranges below; no assertion that every individual page anchor was checked. Canadian CAS must be distinguished from Indonesian SA.
- Repository historical source inventory: docs/perapian/WEB/20261006/packages/AKA201/shared/source_inventory.md (reports prior access to 15th ed., RPP, IAASB 2025 Handbook). docs/audit-2026-10-12/AKA201.md records local source path C:\cek\PBR I\Materi\AKA201_RPP_Syllabus.xlsx; original workbook not retrieved in this execution. Historical reports are secondary evidence.
- IAPI official index https://iapi.or.id/cpt-special-content/standar-audit-sa/ ; SA 315 revision https://iapi.or.id/sa315-revisi24/ ; IAASB 2025 Handbook https://www.iaasb.org/publications/2025-handbook-international-quality-management-auditing-review-other-assurance-and-related-services ; IAS 37 official overview https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/ . Index/overview retrieved, not all full standards or effective dates.
- Workshop TM1–7: two duplicate individual case-response versions located in Drive; case details cross-checked to owner prompt, not lecturer original paper.
- Workshop Sub-CPMK 3: student response Risk Based Audit Planning – Preliminary Analytical Review located in Drive; source contains two versions of same answer. DSO, turnover, margin confirmed.
- Workshop Sub-CPMK 5: PBR_I_Kelas_L_Group_R_Audit_Program_Memorandum.pdf, 3 pages, dated 28 Nov 2026, read in Library. Student group submission, not lecturer marking key.
- Library PBR KELOMPOK E TM 10 (4).pdf (student presentation, audit evidence); excerpt inspected. Slide 4 timing repeats extent; do not reproduce. Slide 6 direction depends on assertion: ledger-to-source relevant to occurrence, source-to-ledger to completeness.
- Library PBR_I_Week_15_Guest_Lecture_Complete_Notes.pdf (24 Nov 2026), notes based on lecture recordings; first two pages inspected. AI applications, limitations, and study-specific reported performance; not guaranteed benchmarks.
- No original lecturer workshop sheets, complete TM1–15 slide set, complete RPP/Syllabus workbook, original MFM or bankruptcy model notes, or official marking key recovered yet. Do not invent mapping or model coefficients. Searches: Drive PBR, Pengauditan, Arens, Auditing, RPP; Library source names and topic searches. No student names/NIM or private Drive links are published in this public repository.

## Baseline evidence and inventory
Retrieved complete GitHub tree (2914 entries, not truncated), all 15 current module sources (text retrieved; section and keyword inventory, not exhaustive sentence-level verification), pbriData.ts, legacyPasca.ts, pbriPracticeCases.ts, quiz/bank/flashcard sources, courseRegistry.ts, examReview.ts and historical audit documents.
- src/data/pbri/modules/tm1.ts … tm15.ts; 14 instructional modules plus TM8 UTS synthesis.
- src/data/pbri/pbriData.ts routes all 15 and prep keys, and uas: LEGACY_UAS.
- src/data/pbri/legacyPasca.ts maps old TM14 audit program to UAS tm16. This is a real coverage mismatch; old module must be preserved as an archived source, and review rebuilt before UAS release.
- src/data/pbri/pbriPracticeCases.ts: 14 exported cases; no claim they are original workshops.
- src/data/pbri/prep: benangMerah, panduanMenjawabKasus, latihanSkenarioUts, latihanPenyelesaianMasalah.
- src/data/banksoal/aka201.ts existing essay bank (historical audit 42, 21 each UTS/UAS); src/data/quizzes/aka201.ts historical 112 MCQ; src/data/flashcards/aka201.ts historical 168 cards. Exact current counts verified: 42 essay/calculation items (21+21), 112 MCQ (56+56), 168 flashcards. All 42 have answer guides; all MCQ answer indices in range; no duplicate IDs within each array. All 42 essay question/guide pairs read; academic validation of all MCQ/flashcard contents still pending.
- content-pipeline/AKA201/TM09–15/reading.json and coverage.md are canonical editable sources; generated TS must be regenerated via scripts/build-aka201-readings.mjs (TM09 has dedicated build script). TM01–07 package in docs/perapian/WEB/20261006/packages/AKA201; generated module comments warn against direct edits.
- Existing source header pbriData.ts says Arens 16th ed 2024 but historical source inventory and original textbook confirm 15th Canadian ed. Correct header after scope/anchor verification; no blanket claim of 16th or page references until verified.

## Coverage matrix: existing repository mapping, not independently authenticated RPP
| TM | Current topic | Arens 15th chapter / official standard anchor | Gap / audit disposition |
|---|---|---|---|
| 1 | Assurance and audit purpose | Ch1; SA200 | Preserve; contrast reasonable/limited/no assurance |
| 2 | Profession and quality management | Ch2; SMM1/SA220 | Verify Indonesian effective dates, distinction older quality control |
| 3 | Ethics, independence and liability | Ch3; KEPAP | Preserve; distinguish Canadian code from KEPAP |
| 4 | Responsibilities, skepticism, judgment | Ch4; SA200/240 | Preserve; check limitations and fraud vs error |
| 5 | Cycles and assertions | Ch4; SA315 | Preserve; exercise existence vs occurrence, completeness vs valuation |
| 6 | Audit report and opinions | Ch18; SA700/701/705/706/570 | Add workshop decision matrix and conditional judgments |
| 7 | Materiality | Ch6; SA320/450 | Add aggregate misstatement exercise; benchmarks illustrative |
| 8 | Integrated UTS review | Repository synthesis TM1–7 | Preserve; not verified as standalone lecture |
| 9 | Planning, client acceptance, preliminary review | Ch6; SA210/300/315 | Expand case with actual DSO/turnover/GPM; no fraud conclusion from ratios |
| 10 | Evidence, analytics and ADA | Ch5 + App5A; SA500/520 | Need ratio drill incl. day-count assumptions, tracing/vouching, corrected timing from presentation |
| 11 | Documentation | Ch5; SA230 | Add judgment log and evidence trail; maintain student-friendly structure |
| 12 | Risk model, fraud | Ch7; SA315/240/330 | Check numerical risk model, management override, presumed revenue risk; MFM/model missing primary source |
| 13 | COSO and IT controls | Ch8; SA315 | Preserve; connect specific controls to assertions, distinguish design/implementation |
| 14 | Control assessment/TOC/substantive | Ch9; SA330/265 | Check distinction when substantive alone insufficient; avoid blanket TOC-only |
| 15 | CAATs and audit program | Ch10; Ch11 ADA; SA300/330/500 | POS workshop and AI lecture notes; verify data reliability, judgment and confidentiality |

Sub-CPMK 1/2: exact official descriptions unavailable; prior repo has UTS preparation including SCPMK2 problem-solving, not authoritative mapping. TM1–7 workshop case is confirmed but not assigned to a particular Sub-CPMK. Sub-CPMK3: preliminary analytical review (student workshop). Sub-CPMK4: official wording not retrieved; exam brief associates with Q1/Q2. Sub-CPMK5: audit program memorandum (student workshop). No speculative mapping.

## Baseline gap register
P0: UAS summary is legacy audit program, not comprehensive; priority correction.
P0: no recovered official RPP and complete lecturer source set, so exact Sub-CPMK mapping cannot be certified.
P0: 80 essays / 10 mocks are not verified deliverables; existing bank is smaller (historical count). Preserve it and add validated assessments later.
P1: no literal Altman, bankruptcy, M-score or MFM matches in current module sources checked; keyword absence is a signal, not proof of absent concept. Recover lecturer model/version or label optional enrichment.
P1: course header edition conflicts with source inventory and book.
P1: targeted essay-bank audit found conditional-opinion issues (UTS Q16), illustrative materiality percentages (UTS Q20), qualitative materiality nuance (UTS Q21), automated control test scope (UAS Q17) and mislabeled calculation (UAS Q20). Full case, rubric, MCQ and flashcard checks incomplete.
P1: public repository: anonymize student submissions, use faithful paraphrases, no private source links, no bulk copyrighted text.
P1: source supplement transforms runtime readings through applyCourseAudit; check live output after local/CI build.

## Additional Phase 0 evidence
- [Targeted academic audit evidence](docs/aka201-uas-2026-12-15-baseline-review.md), commit 87eec096dbb865a83bc3cec7d04ff7a0ef0a0cae, verified file readback. Contains numerical recomputations, source boundaries, three provisional workshop review notes, and identified assessment defects. Not a Phase 1/2/3 accepted deliverable.
- Actual Arens printed pp. 162–164, 196–200 and 223–226 were inspected for ratios, preliminary analytics, materiality and audit risk. Recalculated workshop ratios, materiality comparisons and existing bank examples. No claim of full source-anchor review.

## Gate 0 re-audit
PASS: exact baseline and branch, repository path inventory, all 15 module sources retrieved, chapter-level comparison against actual book contents, three workshop responses located and read, clear known/unknown scope, no destructive or global changes.
HOLD: complete original RPP/slide/model recovery and exhaustive academic check of all formulas, terminology, examples, answer keys; local git clone failed DNS resolution, no build or runtime evidence. No phase 1 acceptance claimed. Baseline inventory itself is usable for next execution; full gate remains open under owner instruction to audit before advancing.

## Next action
1. Retrieve original AKA201_RPP_Syllabus.xlsx and original slides (especially bankruptcy/MFM); if unavailable after reasonable search, mark source gaps and limit claims explicitly. Read Arens specific pages and official SA versions/effective dates.
2. Audit every existing equation, answer key and example; use canonical sources and preserve material. Counts and initial bank audit are complete; continue substantive audit of MCQ/flashcards and module-level examples/anchors, resolve identified errors in scoped candidate edits. Reassess Phase 0.
3. Once gate accepted, reconstruct material and review UAS in branch, then independent phase gates for workshop, assessment, tools, verification, deployment. Use existing reading schema and scope only AKA201. Do not merge/deploy on HOLD.
4. Each completed phase: write acceptance criteria, evidence, changed files, commit SHA, limitations, exact next action. Build/typecheck/regression and mobile/dark mode tests before merge, then verify live production.

## Commit / deployment
Files changed: HANDOFF_AKA201.md (initial commit e21508e15cb55889d00dbd4aaccc986f45d59a28; updated here), docs/aka201-uas-2026-12-15-baseline-review.md (commit 87eec096dbb865a83bc3cec7d04ff7a0ef0a0cae). No application files changed. This document is the Phase 0 evidence/continuation handoff. Its commit SHA is returned by GitHub and can be obtained with git log or the file history (a commit cannot contain its own resulting SHA). Main unchanged; production not deployed or verified. No new essay bank/mocks have been certified.

Continuation prompt: Read HANDOFF_AKA201.md on branch pbr-i/uas-2026-12-15 in muhabyan/Akuntansi_UNAIR. Read owner specification (AkuntansiHub PBR I Comprehensive Academic Update & UAS Preparation dated 15 Dec 2026). Continue from Phase 0 HOLD, resolve and document gaps without fabricating sources; verify each gate before next, preserve old content and design, prioritize UAS review and workshops, then 80 essays/10 mocks, tools, QA and deployment only on evidence.

## Owner-authorized bounded continuation — 15 Dec 2026
Phase 0: BOUNDED ACCEPT for incremental UAS candidate authoring only, on explicit owner instruction. Inventory and earlier numeric reviews are sufficient for non-destructive additions; unresolved RPP, exact model, primary workshop sheets, full legacy key audit remain open and must not be represented as verified. Production remains gated by build/runtime and independent academic review. New official index also consulted: https://iapi.or.id/standar-audit-2025/ ; https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/ ; https://www.coso.org/guidance-on-ic/pages/default.aspx . No assertion of future amendments applying to 2026. Local clone again failed DNS. Next: additive TM1–15 UAS review, then workshops and assessment; retain all legacy sources.

## Phase 1 — bounded academic reconstruction
Commit f95a82316765019ef050e826a325836044b5fdd7; src/data/pbri/uasCore.ts readback byte-identical, 17 sections, TM1–15 all present, 15 self-checks. Preserves original modules (canonical pipeline unchanged). New review includes risk model, ratios, opinion matrix, fraud, COSO, evidence, documentation, CAATs, 30/120/240 minute routes. Recomputed 0.05/(0.8*0.5)=12.5%, 0.05/(0.8*0.8)=7.8125%, 52/45=115.56%, (28−34)/34=−17.65%; time totals 30/120/240. Source limits retained, no invented Altman/MFM coefficient. BOUNDED ACCEPT for new review content (not full legacy audit or authenticated RPP); integration pending Phase 4, original review stays archived. Next workshop reconstruction with rubric/variants.

## Phase 2 — workshop reconstruction
Commit f12a9d1120804bf3f9f40c8f99264cbffd401e4c; src/data/pbri/uasWorkshops.ts readback byte-identical. Three anonymized reconstructed student-source cases, each with original-data summary, concealed model answer, point rubric, alternatives, and separately labeled new variation. Rubric totals 20/30/40. Numeric recomputation: DSO +48.72%, +45%; turnover −31.67%, −29.31%; GPM −6/−5 pp and −17.65%/−15.15%; DIO 60.83/89.02/62.93; aggregate 352/45=7.82 in explicitly hypothetical no-double-count case. Provision recognition conditional; correct SA705 branches; test of controls and substantive procedures separate; CAAT data reliability. BOUNDED ACCEPT (student submissions, not lecturer marking keys). Next assessment development, then integration.

## Phase 3 — assessment development
Files/commits: uasEssayTypes.ts 1e86e266bd65575806cd0d77e4ba070e88942d6a; uasConcept.ts 777b5b89e1caa8834603ab3d58cfffdab8a30599; uasCalculation.ts 1819eb0bf89476544cce6bdbf86dc49c432ba1d7; uasTable.ts 92bf3b6d37a6aceb302a1d33eca1f39e412f0cbd; uasCases.ts c53df8dba4504401099d620f560aacec656b0c27; uasMocks.ts 1780f7741d662bf56210fa22f09312d9ac56e116. Read back and parse all 80 essays; unique IDs/questions; counts 25/20/20/15, all required content fields present, case parts 10/15/20/15 =60. Ten mock packs each 100 points/110 minutes, Q1 2 essays (one calculation), Q2 2 tables, Q3 one four-part case. Fifty distinct essay IDs across mock packs; mocks deliberately reuse bank items, not 50 additional unique essays. Exact Sub-CPMK only where sourced; no simulated question claimed original. Structural and author academic audit BOUNDED ACCEPT, independent verification and timer/answer gating pending. Next integrate review and learning tools, then runtime/build QA.

## Phase 4 — learning tools and integration
New files: uasTools.ts 6c3954b4b731183908a560bf1c74d7cc066d1263, uasAssessment.ts 9b9665f39ed1bc3acae9bf7cadc19251e8581983, Aka201UasPractice.tsx 70306f9e720b19695155de28753842ec57cea92e. Integration: pbriData.ts 0a9c230a06fb5797cd307be39e037146c91415c1; BankSoalTab.tsx 13612f375d0c62647fa56b31bc5a4229d3c6cf93; CourseLayout.tsx daff46023cff3d72207bd12592465a66445df523 (AKA201-only conditional label). Legacy bank corrections 575d686bff73dab7f580968f6a0285c18dc18ebb; table column alignment f33d54a6426c772b6fbc1ca28124abf43d17147b. Existing reading blocks used for matching, numerical fill, workshops and template; native EssayBank component reused. Scoped practice component includes exam/practice, 110-minute absolute deadline countdown, answer gating until end/timeout, manual rubric score, four calculators/decision tools and checklist. No paid API, no global styling or dependency changes. Session not persisted; no proctoring/AI grading. BOUNDED ACCEPT for source-level wiring and logic only; runtime, timer behavior, mobile/dark and full build gate pending Phase 5. Vercel project akuntansi-unair linked to branch, automatic preview detected queued for integrated commit daff4602 (not READY at inspection). Next run independent verification and release decision.

## Phase 5 — verification checkpoint
Core CI commit 42794060aed5640ce1afde2ac277079207461b10, workflow run 49500098059 job 152388077787 SUCCESS. Real CI executed npm ci, node scripts/test-aka201-uas.mjs (data/contracts/calculator PASS, React DOM start/answer gate/manual end/reset/automatic expiry/calculator PASS), npm run build (tsc -b and Vite production build PASS). Fourteen pure-function checks independently executed from exact implementation (floating-point comparisons with tolerance). Readback re-audit all 20 calculation keys and all 15 case numerical parts; arithmetic verified, N15 assumes delivery transfers control for second transaction (state assumption; if contract differs, adapt). Exact lecturer mapping and every legacy MCQ/flashcard remain unverified; no independent human academic examiner. Build warnings: browserslist age, home-edition font unresolved at build, large chunks, dependency audit warnings; no dependency or home-edition change in this candidate. Diff comparison main baseline: ahead 27, behind 0 at core QA commit; scoped only. Browser-specific test added de219d66a21f934bc04b033a338bfc2a503ad058, CI enabled 2381aefdfc4c9987dd781842be95111bcf406633, run 49500585759 (pending at checkpoint); checks actual course navigation, workshops, dark/light, 390px and 1440px overflow, timer and calculators. No visual screenshot acceptance claimed.
Study fallback docs/aka201-uas-study-pack.md commit bdae556373f8d74066b4e43c35d0d9819b6c2487 (readback verified, 80 essays and 10 mock index). Preview deployment dpl_9GtBpxsqA4e97wz7pUTQehtn56qK state READY, exact git source bdae556373f8d74066b4e43c35d0d9819b6c2487, https://akuntansi-unair-4yxndts33-muhabyans-projects.vercel.app/course/AKA201 . Vercel access protection may require account. No production claim. Next: inspect browser CI results, revise any actual failures and rerun; only then release decision, retain limitations, and verify production commit if merged.
