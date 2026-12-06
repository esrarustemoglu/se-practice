# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Lovable | `not displayed` (`free` plan, daily free credits) | first version (Task 4) and initial trilingual dictionaries (Task 5) | `site/src/i18n/types.ts`, `site/src/i18n/en.ts`, `site/src/i18n/kk.ts`, `site/src/i18n/ru.ts`, `site/src/i18n/LanguageContext.tsx`, `site/src/lib/contact-validation.ts`, `site/public/favicon.svg` |
| Gemini | Gemini (`free` plan) | implementation, testing, debugging, refactoring, and agentic review (Tasks 4–7) | `site/vite.config.ts`, `site/src/routes/__root.tsx`, `site/src/routes/index.tsx`, `site/src/test/portfolio.test.tsx`, `site/AGENTS.md`, `site/README.md` |
| Lovable + manual review | `not displayed` (`free` plan) | translations (Task 5), if any | `site/src/i18n/kk.ts`, `site/src/i18n/ru.ts`, `site/src/i18n/en.ts` |
| Gemini | Gemini (`free` plan) | PlantUML architecture/wireframe modeling and report structuring (Tasks 1–3) | `design/wireframe-desktop.puml`, `design/wireframe-mobile.puml`, `design/sequence-language-switch.puml`, `design/component-architecture.puml` |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes

**I reviewed every translation myself; automated translation only assisted:** yes

**Every important finding of the agentic review was verified by me before I acted on it:** yes

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
none — I reviewed, modified, and locally verified every component, translation dictionary, prerender build config, and Vitest test file before deploying to InfinityFree.

Signed: Rustemoglu Esra Zhibek
Date: 2026-12-06