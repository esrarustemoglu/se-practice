# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Rustemoglu Esra Zhibek
**Group:** Monday 16:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Lovable (`free` plan, daily free credits) |
| Assistant (tool) | Lovable AI Agent (and Gemini for planning/review) |
| Exact model (with its version, or `not displayed`) | `not displayed` (Lovable internal agent) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | React, TypeScript, Vite, Tailwind CSS (built to static `dist/` for InfinityFree) |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, `https://esra-rustemoglu.infinityfreeapp.com` |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | IT recruiters, internship coordinators, university faculty, and peers evaluating my software engineering portfolio |
| User goals | View my academic background at KBTU, inspect my completed software projects (web and CLI) and technical stack, switch seamlessly between Kazakh, Russian, and English, and reach me safely via GitHub or contact form |
| Scope | Single-page or multi-section responsive personal portfolio covering Bio/Education (KBTU Information Systems and high school), Skills & Completed Subjects, Featured Projects (`FitSlot Gym`, `RecipeHub`, `Student Portal CLI`), Future Career Plans, Privacy Notice, and Safe Contact |
| Constraints | Zero monetary cost (free Lovable credits and free InfinityFree subdomain with free SSL); static hosting only on InfinityFree (`dist/` build output); strict prohibition on publishing private identifiers; full trilingual parity (`kk`, `ru`, `en`) |
| Risks | Free Lovable token exhaustion before all refinements finish; InfinityFree SSL provisioning delay; Cyrillic/Kazakh character encoding issues (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`); accidental exposure of personal identifiers or teammate data |
| Exclusions | User authentication/login system (not needed for a public portfolio), backend database persistence on InfinityFree, academic transcripts/grades, phone numbers, home address, and prior non-IT degree history |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The system shall display an About & Education section detailing my Information Systems major at KBTU and my previous high school (`Abai Gymnasium`). |
| FR-02 | The system shall present a Featured Projects section accurately describing `FitSlot Gym` (web app), `RecipeHub` (web app), and `Student Portal CLI` (terminal-based CLI tool), including tech stacks and scope. |
| FR-03 | The system shall provide a Skills & Coursework section listing my programming languages, frameworks, DevOps/Linux tools, and completed IT subjects. |
| FR-04 | The system shall display my Interests, Extracurricular Activities, and Future Career Plans in software and systems engineering. |
| FR-05 | The system shall provide a language switcher on every view allowing users to switch between Kazakh (`kk`), Russian (`ru`), and English (`en`) while staying on the same page/section. |
| FR-06 | The system shall update all visible UI labels, navigation links, project descriptions, form messages, and the HTML `<html lang="...">` attribute immediately upon language selection. |
| FR-07 | The system shall provide a Contact section with a validated client-side contact form (name, email, message with localized validation feedback) and a direct link to my GitHub profile (`github.com/esrarustemoglu`). |
| FR-08 | The system shall display a short Privacy Statement in all three languages explaining what visitor data is (and is not) collected. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall render without horizontal overflow or overlapping text across viewports from 360 px (mobile) to 1440 px (desktop). |
| NFR-02 | Usability | A visitor shall be able to switch languages or navigate to any section within at most 2 clicks/taps from any scroll position. |
| NFR-03 | Accessibility | All images shall include descriptive `alt` text, interactive controls shall be keyboard-focusable, and text contrast shall meet WCAG AA (`>= 4.5:1`). |
| NFR-04 | Privacy | Zero private identifiers (KBTU student ID, phone number, home address, grades, or unconsented third-party photos) shall exist in the rendered site or source bundle. |
| NFR-05 | Security | The deployed site shall be served strictly over HTTPS with valid TLS, and all contact form inputs shall sanitize/validate user strings without executing raw HTML. |
| NFR-06 | Performance | The production static bundle shall load First Contentful Paint (FCP) in under 2.5 seconds on a standard connection and keep total repository `site/` size under 25 MB. |
| NFR-07 | Maintainability | All Kazakh, Russian, and English strings shall be stored in separate structured translation files (`src/i18n/kk.ts`, `ru.ts`, `en.ts`) decoupled from UI component markup. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter, I want to read Esra's KBTU Information Systems background, technical skills, and career goals so that I can assess her fit for software engineering internships. |
| US-02 | As a technical reviewer, I want to inspect accurate descriptions of FitSlot Gym, RecipeHub, and Student Portal CLI so that I understand both her full-stack web and terminal CLI engineering experience. |
| US-03 | As a Kazakh- or Russian-speaking visitor, I want to switch the site language to Kazakh or Russian at any time without losing my place so that I can read the entire portfolio comfortably in my preferred language. |
| US-04 | As a mobile user, I want the navigation menu, project cards, and contact form to adapt cleanly to a phone screen so that I can browse without zooming or horizontal scrolling. |
| US-05 | As a prospective collaborator, I want to reach Esra via her GitHub link or a validated contact form so that I can get in touch without exposing either party's sensitive data. |
| US-06 | As a privacy-conscious visitor, I want to read a clear privacy statement and trust that no hidden tracking or personal identifiers are exposed so that I know the site respects data minimization. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor opens the home page in any supported language | They navigate to the About, Skills, and Career Plans sections | KBTU (Information Systems), previous high school, technical skills, completed subjects, and future plans are clearly displayed with no placeholder text. |
| AC-02 | US-02 | A visitor opens the Projects section | They inspect the three project cards | `FitSlot Gym`, `RecipeHub`, and `Student Portal CLI` are displayed with accurate tech stacks and `Student Portal CLI` is explicitly described as a terminal CLI tool. |
| AC-03 | US-03 | A visitor is viewing any section in English | They click `ҚАЗ` or `РУС` in the header language switcher | All UI text, buttons, metadata, and `<html lang>` update to Kazakh (`kk`) or Russian (`ru`) immediately while keeping the visitor on the current section. |
| AC-04 | US-04 | A visitor opens the site on a 375×812 mobile viewport | They open the mobile menu and scroll through all sections | Navigation links are accessible via a mobile menu, cards stack vertically in one column, and `document.documentElement.scrollWidth <= window.innerWidth`. |
| AC-05 | US-05 | A visitor opens the Contact section | They submit an empty or invalid email in the form, or click the GitHub link | Invalid inputs show localized validation errors without crashing; valid input shows a localized confirmation state, and the GitHub link opens `https://github.com/esrarustemoglu`. |
| AC-06 | US-06 | A visitor inspects the footer and page source | They read the Privacy Notice and search the bundle for private identifiers | A concise privacy notice is visible in the active language, and zero student IDs, phone numbers, or home addresses exist in the code. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Core single-page portfolio layout (Hero, About/Education, Skills, Projects, Career Plans, Footer) | US-01, US-02, FR-01, FR-02, FR-03, FR-04 | must | 1 | planned |
| Trilingual i18n architecture (`kk`, `ru`, `en` dictionaries + header switcher + `<html lang>`) | US-03, FR-05, FR-06, NFR-07 | must | 1 | planned |
| Responsive mobile navigation and single-column adaptive grid | US-04, NFR-01, NFR-02 | must | 1 | planned |
| Validated Contact form with localized error/success states + GitHub link | US-05, FR-07, NFR-05 | must | 2 | planned |
| Privacy notice section and personal data audit (zero identifiers/secrets) | US-06, FR-08, NFR-04 | must | 2 | planned |
| Accessibility polish (ARIA labels, keyboard focus rings, contrast check) and performance optimization | US-04, NFR-03, NFR-06 | should | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-06 |  | Clarified stack (Lovable + React/Tailwind) and scoped projects (`FitSlot Gym`, `RecipeHub`, `Student Portal CLI`) | Completed §1 Setup, §2 Requirements baseline/FR/NFR/stories/AC/backlog, and §3 Content inventory & privacy classification before generating any code. |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Hero & Bio introduction | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Education section (KBTU Information Systems & high school) | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Skills & Completed Subjects matrix | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Project Card 1: FitSlot Gym description | yes | yes | yes | Written by Rustemoglu Esra Zhibek (team project summary, no teammate names/photos) | Original work (owner) |
| Project Card 2: RecipeHub description | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Project Card 3: Student Portal CLI description | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Interests & Future Career Plans section | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| Contact section & Privacy Notice | yes | yes | yes | Written by Rustemoglu Esra Zhibek (self) | Original work (owner) |
| UI Icons (navigation, external link, terminal, code icons) | n/a | n/a | n/a | Lucide React (`lucide-react`) | ISC License (open source) |
| Custom SVG geometric avatar / monogram graphic | n/a | n/a | n/a | Generated SVG inline graphic (no personal photo used) | Original / CC0 |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (Rustemoglu Esra Zhibek) | public | Necessary to identify the portfolio owner for recruiters and course evaluation. |
| University (KBTU) and major (Information Systems) | public | Core academic context required by the TSIS brief. |
| Previous high school name (Abai Gymnasium) | public | Explicitly requested by the TSIS brief (slide 10) and safe to share. |
| Technical skills, coursework topics, and project summaries | public | Demonstrates engineering competence without revealing proprietary or private data. |
| GitHub profile URL (`https://github.com/esrarustemoglu`) | public | Professional developer contact and code portfolio channel. |
| KBTU Student ID | omitted | Prohibited by course privacy rules; creates identity/account correlation risk. |
| Personal phone number & home address | omitted | Prohibited by course privacy rules; unnecessary on a public website. |
| Academic grades, GPA, and scanned certificates/transcripts | omitted | Prohibited by course privacy rules to prevent document forgery/data leaks. |
| Teammate full names and photographs from FitSlot Gym | omitted | Avoids publishing third-party personal data without explicit written permission. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Accidentally including a student ID, phone number, transcript screenshot, or teammate names in project descriptions or repository metadata. | Audited all content in §3.2 before coding; excluded all identifiers, used a geometric monogram instead of personal photos, and omitted teammate names. |
| Copyright | Using unlicensed stock photos, proprietary icons, or unattributed CSS/template snippets generated by the AI. | Restricted visuals to inline SVGs and `lucide-react` icons (ISC licence), and documented all reused packages with licences in §4.5 and `site/README.md`. |
| False claims | AI-generated portfolio copy exaggerating my experience, inventing fake awards, or misrepresenting `Student Portal CLI` as a deployed web application. | Explicitly specified in prompts and verified manually that `Student Portal CLI` is described accurately as a terminal CLI tool and all listed projects/skills reflect real coursework. |
| Bias in generated text | AI producing overly boastful English marketing clichés or unnatural/awkward literal translations in Kazakh and Russian. | Wrote clear, factual descriptions in plain tone and manually reviewed all Kazakh (`kk`) and Russian (`ru`) strings for natural phrasing and accurate IT terminology. |
| Account security | Committing API keys, `.env` files, or InfinityFree FTP credentials to GitHub, or leaving XSS vulnerabilities in the contact form. | Kept the site static with zero secret keys in `site/`, verified `.gitignore` blocks `.env` and `node_modules/`, enforced HTTPS on InfinityFree, and escaped all form inputs via React JSX. |

### 3.4 Contact method

Visitors can reach me through two safe channels in the Contact section:
1. **Direct GitHub Profile Link (`https://github.com/esrarustemoglu`):** Directs technical visitors to my public repositories and standard GitHub contact channels without exposing a personal phone number or home address.
2. **Client-Side Validated Contact Form (Name, Email, Message):** Since InfinityFree free hosting is used purely for static assets without storing visitor PII in an unauthenticated database, the form validates inputs client-side (checking required fields and email format with localized `kk`/`ru`/`en` feedback) and provides a `mailto:` / confirmation handoff so no sensitive visitor submissions are stored insecurely on the server.
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (Single-Page Portfolio — [https://esra-rustemoglu.infinityfreeapp.com](https://esra-rustemoglu.infinityfreeapp.com))
├── #hero         — Name, KBTU Information Systems tagline, geometric monogram SVG, quick CTAs
├── #about        — Education (KBTU Information Systems, Abai Gymnasium) & personal interests
├── #skills       — Technical stack (Frontend, Backend/CLI, DevOps/Linux) & completed IT subjects
├── #projects     — Featured engineering projects:
│                   ├── FitSlot Gym (Full-Stack Web Application)
│                   ├── RecipeHub (Full-Stack Web Application)
│                   └── Student Portal CLI (Terminal Command-Line Tool)
├── #career       — Future study and software/DevOps engineering career goals
└── #contact      — Validated contact form, GitHub profile link, and trilingual Privacy Notice
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.puml |
| Mobile | design/wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/sequence-language-switch.puml |
| Structure | component  | design/component-architecture.puml|

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single-page React + TypeScript application organized into modular section components (`Navbar`, `HeroSection`, `AboutEducationSection`, `SkillsCourseworkSection`, `ProjectsSection`, `CareerPlansSection`, `ContactPrivacySection`) wrapped by a central `LanguageContext` provider. |
| Navigation | Sticky top navigation bar with smooth-scroll anchor links (`#about`, `#skills`, `#projects`, `#career`, `#contact`) on desktop and a collapsible hamburger drawer on mobile (`< 768 px`), keeping the language switcher visible at all widths. |
| Language switching | React Context (`LanguageContext`) holds active language state (`kk`, `ru`, `en`), reads typed translation dictionaries (`src/i18n/kk.ts`, `ru.ts`, `en.ts`), synchronizes `document.documentElement.lang` and `document.title` via `useEffect`, and updates text in place without reloading or changing scroll position. |
| Storage | Stateless client-side architecture with zero backend database. Translation dictionaries are bundled statically into `dist/`, active language preference optionally persists in `localStorage` (with safe fallback if blocked), and contact form submissions validate locally without storing PII on the server. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Single-page section architecture with in-place React Context i18n dictionaries (`kk.ts`, `ru.ts`, `en.ts`) | Separate HTML files per page and per language (`index-kk.html`, `index-ru.html`, `index-en.html`) | Requires a Vite static build step before uploading to InfinityFree, but eliminates duplicated HTML markup, guarantees instant language switching without losing scroll position, and keeps all 3 translations structurally synchronized. |
| 2 | Client-side validated contact form + direct GitHub link without backend form storage | Custom PHP mailer script on InfinityFree storing submissions in MySQL | Visitors do not get automatic server-side email delivery without opening their mail client or copying details, but it eliminates spam/injection attack surface, avoids storing visitor PII in an unauthenticated database, and stays within static HTTPS constraints. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| React & React DOM (`react`, `react-dom`) | Core component rendering and state management across `site/src/` | MIT License |
| Tailwind CSS (`tailwindcss`) | Responsive layout grid, spacing, typography, and mobile breakpoints | MIT License |
| Lucide React (`lucide-react`) | UI icons (language globe, terminal badge, external link, mobile menu) | ISC License |
| Google Fonts (`Inter` & `JetBrains Mono` with Cyrillic/Cyrillic-Extended subsets) | Clean rendering of Latin, Russian Cyrillic, and Kazakh Cyrillic (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) | SIL Open Font License (OFL 1.1) |
---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
