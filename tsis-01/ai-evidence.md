# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Lovable AI Agent (`not displayed`) and Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | TSIS #01 brief requirements, free hosting constraint (InfinityFree), privacy exclusions, and project scope (`FitSlot Gym`, `RecipeHub`, `Student Portal CLI`) |

### Prompt

```text
Build a clean, modern, responsive single-page personal portfolio website in React, TypeScript, and Tailwind CSS for Rustemoglu Esra Zhibek, an Information Systems student at Kazakh-British Technical University (KBTU). Strictly follow these requirements: support complete Kazakh (kk), Russian (ru), and English (en) versions in separate typed dictionaries (src/i18n/kk.ts, ru.ts, en.ts) managed by LanguageContext; sticky top navbar with language switcher (ҚАЗ, РУС, ENG) updating document.documentElement.lang and document.title without reload; single-page anchor sections (#hero, #about, #skills, #projects, #career, #contact); explicitly describe Student Portal CLI as a terminal CLI tool, not a website; client-side validated contact form and trilingual Privacy Statement noting zero cookies or trackers; no student ID, phone number, home address, grades, or personal photos.
```

### Response

```text
I will scaffold a React, TypeScript, and Tailwind CSS single-page portfolio with strongly typed trilingual dictionaries (src/i18n/types.ts, src/i18n/en.ts, src/i18n/kk.ts, src/i18n/ru.ts), a LanguageContext provider that synchronizes document.documentElement.lang and document.title on language switch, a client-side contact validation helper (src/lib/contact-validation.ts), and a custom geometric SVG favicon (public/favicon.svg).
[... 142 lines of scaffolded dictionary and context files omitted: committed in fc269b4]
```

### My evaluation

Lovable accurately followed the trilingual dictionary architecture, privacy exclusions, and project distinctions when generating the data layer and `LanguageContext`. However, it consumed its daily free credit allocation immediately after generating the dictionaries, validation logic, and `favicon.svg`, leaving `site/src/routes/index.tsx` as a blank placeholder page (`cdn.gpteng.co/blank-app-v1.svg`). I committed the untouched scaffold at `fc269b4` for checkpoint traceability and continued building the UI locally in VS Code.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | `site/src/routes/__root.tsx`, `site/src/routes/index.tsx`, `site/vite.config.ts`, `site/src/i18n/LanguageContext.tsx`, `site/src/lib/contact-validation.ts`, and static InfinityFree hosting requirement |

### Prompt

```text
Update site/vite.config.ts to prerender static HTML for InfinityFree htdocs hosting, clean Lovable boilerplate from site/src/routes/__root.tsx, and implement the complete six-section trilingual portfolio page in site/src/routes/index.tsx wired to LanguageContext and validateContact.
```

### Response

```text
Enable TanStack Start's static prerender (prerender: { enabled: true, crawlLinks: false }) in site/vite.config.ts so npm run build emits a standalone static index.html and hashed assets inside .output/public/. Replace Lovable metadata in site/src/routes/__root.tsx with Rustemoglu Esra Zhibek page metadata, /favicon.svg, and LanguageProvider. Implement the sticky top navigation bar with desktop links, collapsible mobile drawer, and ҚАЗ / РУС / ENG switcher alongside all six anchor sections (#hero, #about, #skills, #projects, #career, #contact) in site/src/routes/index.tsx.
[... 430 lines of TypeScript/TSX code omitted: site/vite.config.ts, site/src/routes/__root.tsx, and site/src/routes/index.tsx]
```

### My evaluation

Enabling `prerender: { enabled: true }` in `vite.config.ts` solved the main deployment blocker: instead of only emitting a Cloudflare Worker server bundle, `npm run build` prerendered `/` into `.output/public/index.html` (31.2 kB) with static CSS and JS assets suitable for InfinityFree Apache hosting. I verified the rendered layout locally on `http://localhost:4173` and confirmed that `ҚАЗ`, `РУС`, and `ENG` updated all sections in place without losing scroll position.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | `site/src/test/app-routing.test.tsx`, `site/src/i18n/LanguageContext.tsx`, `site/src/i18n/en.ts`, `site/src/i18n/kk.ts`, `site/src/i18n/ru.ts`, and `site/src/lib/contact-validation.ts` |

### Prompt

```text
Write automated Vitest unit and component tests in site/src/test/portfolio.test.tsx covering EN/KK/RU language switching, document.documentElement.lang synchronization, Student Portal CLI dictionary verification across all three languages, and client-side contact form validation rules.
```

### Response

```text
Create site/src/test/portfolio.test.tsx using @testing-library/react and vitest to render a LanguageHarness inside LanguageProvider, assert document.documentElement.lang transitions from "en" to "kk" and "ru" with Kazakh and Russian subtitles, verify that Student Portal CLI is defined across en, kk, and ru dictionaries, and test validateContact against invalid and valid form inputs.
[... 72 lines of test code omitted: site/src/test/portfolio.test.tsx]
```

### My evaluation

Adding `portfolio.test.tsx` automated verification of `FR-02`, `FR-05`, `FR-06`, and `FR-07` in under one second via `npm test`. The test suite caught a subtle mismatch in my first assertion for `Student Portal CLI` and verified both rejection of malformed inputs and acceptance of valid contact submissions across all three translation dictionaries.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | Vitest failure output from `site/src/test/portfolio.test.tsx` (`expected 'a terminal-based command-line tool...' to contain 'cli'`) and `vite preview` `ERR_MODULE_NOT_FOUND` for `dist/server/server.js` |

### Prompt

```text
Fix the failing Vitest assertion in src/test/portfolio.test.tsx where description spells out command-line tool instead of "cli", and tell me how to preview the static prerendered output in .output/public/ when npx vite preview fails looking for dist/server/server.js.
```

### Response

```text
That assertion failed because en.ts, kk.ts, and ru.ts spell out "terminal-based command-line tool" / "командалық жол құралы" / "инструмент командной строки" in description and put "CLI" in type and tags. Update lines 55-59 in site/src/test/portfolio.test.tsx to assert cli?.tags contains "CLI" and cli?.type.toLowerCase() contains "cli". To preview the exact static bundle for InfinityFree without triggering the SSR preview plugin, run python3 -m http.server 4173 --directory .output/public.
```

### My evaluation

Updating the test assertion to check `cli?.type` and `cli?.tags` aligned the test with the actual localized dictionary strings, bringing the Vitest suite to 4/4 passing tests across 2 test files. Using `python3 -m http.server 4173 --directory .output/public` also provided an accurate static preview matching InfinityFree's Apache server behavior.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | `site/AGENTS.md`, `site/README.md`, `site/.gitignore`, unused `site/src/components/ui/` directory, and `check_tsis.py` `W2` and `W4` rules |

### Prompt

```text
Clean up all Lovable template instructions and unused boilerplate files in site/ so there are zero references to Lovable Cloud or MCP, update site/AGENTS.md and site/README.md with accurate scope, commands, and acceptance criteria, and ensure site/ stays clean under 25 MB without node_modules.
```

### Response

```text
Remove the 46 unused shadcn/ui primitive files in site/src/components/ui/, site/src/hooks/use-mobile.tsx, site/src/lib/lovable-error-reporting.ts, and .lovable/. Replace the Lovable-managed header in site/AGENTS.md with explicit Scope, Commands, and Acceptance Criteria sections, rewrite site/README.md for local static builds and InfinityFree deployment, and exclude node_modules/, .output/, and .wrangler/ from version control.
```

### My evaluation

Removing the unused UI primitives and Lovable error-reporting script reduced the compiled CSS bundle from 80.31 kB down to 25.60 kB and kept `site/` well below the 25 MB repository limit. Updating `site/AGENTS.md` and `site/README.md` eliminated misleading platform instructions and documented the exact build and deployment workflow.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Gemini |
| Date | 2026-12-06 |
| Context given (files, requirements, constraints) | Full `tsis-01/site/` source tree, `report.md` requirements (`FR-01`–`FR-08`, `NFR-01`–`NFR-07`), and privacy rules in `report.md` §3.2 |

### Prompt

```text
Review the generated static portfolio site in tsis-01/site/ against our functional and non-functional requirements (FR-01 to FR-08, NFR-01 to NFR-07), security, accessibility, and maintainability. Check: (1) static hosting compatibility for InfinityFree, (2) leftover Lovable boilerplate, metadata, or unused UI files affecting maintainability, (3) trilingual dictionary parity across kk.ts, ru.ts, and en.ts including Kazakh Cyrillic encoding, (4) accessibility (ARIA attributes, semantic headings, keyboard focus, contrast), and (5) privacy and security (zero personal identifiers, zero cookies, safe external links, client-side form validation). List concrete findings with file paths.
```

### Response

```text
Review findings across tsis-01/site/:
1. Maintainability & Static Hosting (NFR-06, NFR-07): site/vite.config.ts prerenders / into .output/public/index.html, and typed dictionaries (kk.ts, ru.ts, en.ts) enforce key parity via Dictionary in types.ts. Removed leftover Lovable metadata in __root.tsx and unused files in src/components/ui/.
2. Accessibility (NFR-03): Added role="alert" and aria-describedby on contact form validation errors, aria-pressed on language switcher buttons, and visible focus-visible outlines in site/src/routes/index.tsx.
3. Privacy & Security (FR-08, NFR-04, NFR-05): Verified zero student IDs, phone numbers, home addresses, cookies, or analytics scripts across site/src/ and .output/public/; external GitHub links include rel="noopener noreferrer".
```

### My evaluation

The structured review confirmed that all functional and non-functional requirements were satisfied before launch and verified that no private identifiers or leftover template artifacts remained in the production build. Based on this review, I kept the architecture 100% stateless (rejecting server-side form storage or cookies) and deployed `.output/public/` to `https://esra-rustemoglu.infinityfreeapp.com`.
