# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Google Gemini | Gemini (Google web chat, free tier) | the code-based build, with the deck's implementation prompt (Task 3) | `app/project/src/types.ts`, `app/project/src/data.ts`, `app/project/src/utils/validation.ts`, `app/project/src/utils/availability.ts`, `app/project/src/App.tsx`, `app/project/src/utils/availability.test.ts` |
| none | none (built-in Gemini in Google Sheets was not used) | the low-code build: the builder's own AI, if you used it (Task 4) | none — formulas written and verified manually in Google Sheets (`lowcode/Smart Campus Room A-101 Checker..xlsx`, `lowcode/smart-campus-checker.csv`) |
| Google Gemini | Gemini (Google web chat, free tier) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Google Gemini (Google web chat, free tier) was used to troubleshoot Google Sheets locale and `TIMEVALUE()` cell-coercion errors in Task 4 (§5) and to help structure tables and wording across `lab-report.md` (§4–§9).

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
none — I read and verified every TypeScript module (`validation.ts`, `availability.ts`, `App.tsx`, `availability.test.ts`) and tested every Google Sheets formula (`B6:B8`) across T1–T8 myself.

Signed: Rustemoglu Esra Zhibek
Date: 2026-12-06