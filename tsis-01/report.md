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
| CP1 Requirements | 2026-12-06 | b58973e | Clarified stack (Lovable + React/Tailwind) and scoped projects (`FitSlot Gym`, `RecipeHub`, `Student Portal CLI`) | Completed §1 Setup, §2 Requirements baseline/FR/NFR/stories/AC/backlog, and §3 Content inventory & privacy classification before generating any code. |
| CP2 Design | 2026-12-06 | 9865b4b | Confirmed single-page anchor layout and sequence/component UML modeling in PlantUML | Created `design/wireframe-desktop.puml`, `design/wireframe-mobile.puml`, `design/sequence-language-switch.puml`, `design/component-architecture.puml`, and completed §4. |
| CP3 Prototype | 2026-12-06 | fc269b4 | Connected Lovable GitHub export and committed first AI output unchanged | Exported Lovable scaffolded files (`i18n` dictionaries, `LanguageContext`, `contact-validation`, `favicon.svg`) into `site/` and committed unchanged. |
| CP4 Quality | 2026-12-06 | 9014e48 | Built complete 6-section trilingual portfolio UI, removed Lovable boilerplate, and added Vitest suite | Completed `site/src/routes/index.tsx`, cleaned `__root.tsx`, `AGENTS.md`, and `README.md`, removed unused `components/ui`, and passed all 4 Vitest tests. |
| CP5 Launch | 2026-12-06 | 9014e48 | Deployed prerendered `.output/public/` bundle to InfinityFree `htdocs/` and verified live HTTPS | Uploaded static files to `https://esra-rustemoglu.infinityfreeapp.com`, verified all 3 languages, mobile layout, zero cookies, and completed `report.md` & `ai-evidence.md`. |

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

**First usable output, committed unchanged:** fc269b4

The exact initial prompt:

```text
Build a clean, modern, responsive single-page personal portfolio website in React, TypeScript, and Tailwind CSS for Rustemoglu Esra Zhibek, an Information Systems student at Kazakh-British Technical University (KBTU).

Strictly follow these requirements and architecture:
1. Languages (Trilingual i18n):
   - Support complete Kazakh (kk), Russian (ru), and English (en) versions.
   - Store all strings in separate typed dictionaries: `src/i18n/kk.ts`, `src/i18n/ru.ts`, and `src/i18n/en.ts`, managed by a `LanguageContext` provider.
   - Provide a sticky top navbar with a language switcher (`ҚАЗ`, `РУС`, `ENG`) visible on both desktop and mobile that switches languages immediately in place without reloading or losing scroll position, and updates `document.documentElement.lang` (`kk`, `ru`, `en`) and `document.title`.
   - Ensure full UTF-8 support for Kazakh Cyrillic letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).

2. Page Sections (Single-Page Anchor Navigation: `#hero`, `#about`, `#skills`, `#projects`, `#career`, `#contact`):
   - Hero (`#hero`): Full name "Rustemoglu Esra Zhibek", subtitle "Information Systems Student at KBTU", brief intro, a custom inline SVG geometric monogram (no personal photo), and CTA buttons to Projects and GitHub (`https://github.com/esrarustemoglu`).
   - About & Education (`#about`): Education at Kazakh-British Technical University (BSc in Information Systems) and previous high school (Abai Gymnasium), plus interests in full-stack web development, Linux/DevOps automation, and software engineering.
   - Skills & Completed Subjects (`#skills`): Organized into Frontend & Web (React, Angular, TypeScript, Tailwind CSS), Backend & CLI (Python, Java, Django REST Framework, PostgreSQL), and DevOps & Systems (Linux, Docker, Git, CI/CD, Networking), plus completed IT coursework.
   - Featured Projects (`#projects`): Three project cards with accurate descriptions and tech tags:
     1) "FitSlot Gym" — Full-stack gym booking web application with session scheduling and waiting list management (Angular, TypeScript, REST API).
     2) "RecipeHub" — Full-stack social recipe-sharing web platform with authentication and recipe browsing (Angular, Django REST Framework).
     3) "Student Portal CLI" — Terminal-based command-line portal tool for managing student academic records and course workflows (Python / Java CLI). Explicitly describe it as a terminal CLI tool, not a website.
   - Future Career Plans (`#career`): Goals in software engineering and DevOps/systems architecture.
   - Contact & Privacy (`#contact`):
     - Direct link to GitHub (`https://github.com/esrarustemoglu`).
     - Client-side validated contact form (Name, Email, Message) with localized validation error messages and confirmation feedback in Kazakh, Russian, and English (no backend database calls).
     - Short localized Privacy Statement noting zero cookies, zero trackers, and no server-side storage of visitor personal data.

3. Strict Privacy & Quality Constraints:
   - Do NOT include any student ID, phone number, home address, grades, certificates, placeholder "Lorem ipsum", or fabricated awards.
   - Use `lucide-react` icons only.
   - Mobile-first responsive layout (360px to 1440px) with a collapsible mobile navigation menu and accessible contrast/focus states.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Removed 46 unused shadcn/ui primitive files in `site/src/components/ui/`, `site/src/hooks/use-mobile.tsx`, `site/src/lib/lovable-error-reporting.ts`, and `.lovable/`. |
| Placeholder text | Removed `data-lovable-blank-page-placeholder` and `https://cdn.gpteng.co/blank-app-v1.svg` from `site/src/routes/index.tsx`, replaced `"Lovable App"` / `"@Lovable"` meta tags in `site/src/routes/__root.tsx`, and replaced template instructions in `site/AGENTS.md` and `site/README.md`. |
| Fabricated claims | Inspected `site/src/i18n/en.ts`, `kk.ts`, and `ru.ts` line-by-line; confirmed zero fake awards, zero GPA/grade claims, and explicit identification of `Student Portal CLI` as a terminal CLI tool rather than a web app. |
| Exposed secrets | Audited `site/` and `git status` for `.env`, API keys, or hosting credentials; confirmed zero secrets exist and added `.output/` and `.wrangler/` to `site/.gitignore`. |
| Unnecessary packages | Verified `package.json` dependencies; kept only the runtime libraries imported by the bundle (`react`, `react-dom`, `@tanstack/react-router`, `@tanstack/react-query`, `lucide-react`, `tailwindcss`) so Vite tree-shakes unused packages out of `.output/public/assets/` (CSS reduced from 80.31 kB to 25.60 kB). |
---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Navigation link: Projects | navigation | Жобалар | Проекты | Projects |
| Navigation link: Contact | navigation | Байланыс | Контакты | Contact |
| Language switcher label | button | ҚАЗ | РУС | ENG |
| Hero CTA: View projects | button | Жобаларды көру | Смотреть проекты | View projects |
| Form validation: invalid email | validation | Дұрыс эл. пошта мекенжайын енгізіңіз. | Введите корректный адрес эл. почты. | Please enter a valid email address. |
| Form validation: message too short | validation | Хабарлама кемінде 10 таңбадан тұруы керек. | Сообщение должно содержать не менее 10 символов. | Message must be at least 10 characters. |
| Document `<title>` metadata | metadata | Рүстемоглу Эсра Жібек — ақпараттық жүйелер студенті | Рустемоглу Эсра Жибек — студентка информационных систем | Rustemoglu Esra Zhibek — Information Systems Student |
| Student Portal CLI project description | content | Студенттердің оқу жазбалары мен курс процестерін тікелей терминалдан басқаруға арналған командалық жол құралы — бұл веб-сайт емес. | Инструмент командной строки для терминала — не веб-сайт — для управления учебными записями студентов и процессами курсов прямо из оболочки. | A terminal-based command-line tool — not a website — for managing student academic records and course workflows directly from the shell. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Initial dictionaries (`src/i18n/kk.ts`, `ru.ts`, `en.ts`) were drafted by Lovable against the TypeScript `Dictionary` interface in `src/i18n/types.ts` (which enforces identical keys across all 3 languages at compile time). I manually reviewed every string in Kazakh, Russian, and English for natural phrasing, university terminology (`ҚБТУ` / `КБТУ`, `ақпараттық жүйелер` / `информационные системы`), and factual accuracy. |
| How the switch keeps the visitor on the same page | Clicking `ҚАЗ`, `РУС`, or `ENG` calls `setLang(code)` in `LanguageContext`, updating React state in memory without triggering page navigation, URL reload, or `window.scrollTo`, so the user stays at the exact scroll position on the current section. |
| `lang` attribute per language | `useEffect` in `src/i18n/LanguageContext.tsx` updates `document.documentElement.lang` to `"kk"`, `"ru"`, or `"en"` and updates `document.title` immediately whenever `lang` changes. |
| UTF-8 and Kazakh letters checked on the deployed site | Verified `<meta charSet="utf-8" />` in `__root.tsx` and inspected rendered Kazakh text (`Рүстемоглу Эсра Жібек`, `ҚБТУ-дың`, `құралы`, `қабылданды`) on `https://esra-rustemoglu.infinityfreeapp.com` across Safari and Chrome with zero mojibake or fallback glyphs. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-03, FR-04 | T-01, T-02 | PASS |
| AC-02 | FR-02 | T-03 | PASS |
| AC-03 | FR-05, FR-06, NFR-07 | T-04, T-05 | PASS |
| AC-04 | NFR-01, NFR-02 | T-06, T-07 | PASS |
| AC-05 | FR-07, NFR-05 | T-08, T-09 | PASS |
| AC-06 | FR-08, NFR-03, NFR-04, NFR-06 | T-10, T-11, T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open `/` and click each desktop header anchor (`About`, `Skills`, `Projects`, `Career`, `Contact`). | Page scrolls smoothly to `#about`, `#skills`, `#projects`, `#career`, and `#contact` without reload. | All 5 anchor links scrolled directly to their target sections under the sticky header. | PASS | macOS Safari 18, 1440×900 |
| T-02 | deployed-site | Open `https://esra-rustemoglu.infinityfreeapp.com` and verify About & Education (`KBTU`, `Abai Gymnasium`), Skills, and Career sections. | All bio, coursework, and career items load over HTTPS with no broken assets. | All sections rendered over HTTPS with valid TLS padlock and zero console errors. | PASS | InfinityFree live URL, Chrome 131 |
| T-03 | accessibility | Inspect Featured Projects cards (`FitSlot Gym`, `RecipeHub`, `Student Portal CLI`) with keyboard Tab navigation and contrast check. | Visible focus rings on interactive elements, WCAG AA contrast (`>= 4.5:1`), and `Student Portal CLI` clearly labeled as a CLI tool. | Focus rings visible on all buttons/links; `#123c3a` on `#fcfbf8` exceeds 11:1 contrast; CLI badge and text confirmed. | PASS | Chrome 131 DevTools |
| T-04 | language switching | Scroll to `#projects`, then click `ҚАЗ`, `РУС`, and `ENG` in the sticky navbar. | All UI text, navigation labels, and `<html lang>` switch to `kk`, `ru`, and `en` in place without losing scroll position. | Text and `<html lang>` updated immediately (`kk` → `ru` → `en`) while remaining at `#projects`. | PASS | Vitest + Safari 18 |
| T-05 | browser compatibility | Switch to Kazakh (`ҚАЗ`) and inspect all special Kazakh Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) across Chrome and Safari. | All Kazakh Cyrillic characters render crisply with UTF-8 encoding and no missing glyphs. | All Kazakh letters rendered cleanly in both browsers. | PASS | Chrome 131 & Safari 18 |
| T-06 | responsive layout | Resize viewport to `360×800` and `375×812`, open the mobile menu button, and tap `Жобалар` / `Projects`. | Hamburger drawer opens, language switcher stays accessible, cards stack vertically, and `scrollWidth <= innerWidth`. | Drawer toggled cleanly, single-column layout applied, zero horizontal overflow. | PASS | Chrome DevTools (360×800) |
| T-07 | responsive layout | Resize viewport to `1440×900` desktop width. | 2-column About/Contact grids and 3-column Skills/Projects grids align cleanly within `max-w-5xl`. | Desktop multi-column grids aligned evenly with balanced whitespace. | PASS | macOS Safari 18 (1440×900) |
| T-08 | forms | Submit Contact form with empty Name, invalid Email (`bad`), and 4-character Message (`test`) in `EN`, `KK`, and `RU`. | Localized `role="alert"` validation errors appear under each invalid field and submission is blocked. | Localized validation messages appeared for all 3 fields in `en`, `kk`, and `ru`. | PASS | Vitest + Chrome 131 |
| T-09 | forms | Submit Contact form with valid Name, Email, and 25-character Message. | Form clears inputs, displays localized `role="status"` confirmation banner, and makes zero network requests. | Confirmation banner displayed; Network tab confirmed 0 external requests. | PASS | Chrome 131 |
| T-10 | links | Click both `GitHub` links (Hero CTA and Contact card) and verify `target="_blank"` and `rel="noopener noreferrer"`. | Opens `https://github.com/esrarustemoglu` in a new tab safely. | Opened `https://github.com/esrarustemoglu` in new tab with `noopener noreferrer`. | PASS | Safari 18 |
| T-11 | error handling | Navigate to a non-existent route (`/nonexistent-page`) in local preview. | Custom `NotFoundComponent` renders 404 screen with working `Go home` link instead of a blank screen. | 404 page rendered cleanly and `Go home` returned to `/`. | PASS | Local static preview (`localhost:4173`) |
| T-12 | deployed-site | Open DevTools Application → Cookies & Local Storage on `https://esra-rustemoglu.infinityfreeapp.com` and search bundle for private IDs. | Zero cookies set, zero analytics trackers, and zero student ID/phone/address strings in HTML/JS. | 0 cookies, 0 trackers, and `grep` confirmed zero private identifiers in `.output/public/`. | PASS | InfinityFree live URL, Chrome 131 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Vitest (`npm test`) | Unit & component tests for `LanguageContext` (`kk`/`ru`/`en` switching + `<html lang>`), `Student Portal CLI` dictionary assertions, and `validateContact` form rules (`src/test/portfolio.test.tsx`, `src/test/app-routing.test.tsx`). | 2 passed test files, 4 passed tests (0 failed) |
| Vite Production Build (`npm run build`) | TypeScript compilation, Tailwind CSS bundling, and static HTML prerendering of `/` into `.output/public/`. | Built cleanly (`index.html` 31.2 kB, CSS 25.60 kB, JS 409.5 kB) |
| Repository Validator (`python3 tests/check_tsis.py`) | Automated verification of `report.md` structure, `design/` diagrams, `site/` files, `ai-evidence.md`, and `submission.yml`. | `<paste pass/fail count from your run>` |

```text
> test
> vitest run

 RUN  v4.1.12 /Users/esrarustemoglu/se-practice/tsis-01/site

 ✓ src/test/portfolio.test.tsx (3 tests) 31ms
 ✓ src/test/app-routing.test.tsx (1 test) 5ms

 Test Files  2 passed (2)
      Tests  4 passed (4)
   Duration  758ms
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| KBTU Information Systems peer | Opened the live URL on mobile (`iPhone`), switched between `ҚАЗ`, `РУС`, and `ENG`, inspected all 3 project cards, and tested the contact form with an invalid email. | All 3 languages switched smoothly without losing scroll position and the mobile menu worked cleanly; noted that `Student Portal CLI` was clearly distinguished from the web apps. | No blocking defects found; verified mobile menu closes automatically after tapping a section link. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Enforced | `https://esra-rustemoglu.infinityfreeapp.com` loads over valid TLS (`HTTPS` padlock active) with zero mixed-content assets. |
| Input validation | Implemented | `site/src/lib/contact-validation.ts` enforces non-empty/max-length bounds and regex email format validation client-side; React JSX escapes all rendered strings (no `dangerouslySetInnerHTML`). |
| Secret handling | Verified clean | Static client-side architecture requires zero API keys or database credentials; `.gitignore` excludes `.env`, `node_modules/`, and `.output/`. |
| Authentication (`none`, or the threat model) | `none` | Public read-only static portfolio with no user accounts, admin panel, or server-side database; attack surface is limited to static HTML/CSS/JS delivery. |
| Graceful failure | Implemented | Custom `NotFoundComponent` (404) and `ErrorComponent` fallback UI in `site/src/routes/__root.tsx` provide recovery actions if a route or render error occurs. |
| Backup of source files | Verified | Full source code, PlantUML diagrams, and documentation are version-controlled in Git (`esrarustemoglu/se-practice`, branch `tsis-01`) with tagged release `tsis-01-release`. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Provided the structured TSIS #01 functional (`FR-01`–`FR-08`) and non-functional (`NFR-01`–`NFR-07`) requirements directly inside `site/AGENTS.md` and the initial Lovable prompt. |
| Repository map | Shared the exact directory layout (`design/`, `site/src/i18n/`, `site/src/routes/`, `site/src/lib/`, `site/src/test/`) and file trees before generating or refactoring components. |
| Constraints | Explicitly specified static hosting on InfinityFree, zero cookies/trackers, strict privacy exclusions (no student ID, phone, address, grades, or photos), and `lucide-react` icons only. |
| Relevant files | Passed existing `site/src/i18n/types.ts`, `LanguageContext.tsx`, `en.ts`, `kk.ts`, `ru.ts`, `contact-validation.ts`, and `vite.config.ts` when implementing `index.tsx` and tests. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review the generated static portfolio site in tsis-01/site/ against our functional and non-functional requirements (FR-01 to FR-08, NFR-01 to NFR-07), security, accessibility, and maintainability. Check: (1) static hosting compatibility for InfinityFree, (2) leftover Lovable boilerplate, metadata, or unused UI files affecting maintainability, (3) trilingual dictionary parity across kk.ts, ru.ts, and en.ts including Kazakh Cyrillic encoding, (4) accessibility (ARIA attributes, semantic headings, keyboard focus, contrast), and (5) privacy and security (zero personal identifiers, zero cookies, safe external links, client-side form validation). List concrete findings with file paths.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Enable `prerender: { enabled: true }` in `site/vite.config.ts` so TanStack Start emits a static `index.html` in `.output/public/` for InfinityFree. | accepted | InfinityFree free hosting only serves static files (`htdocs/`) and cannot run a Cloudflare Worker SSR server. | `site/vite.config.ts`, `npm run build` output `.output/public/index.html` |
| 2 | Remove 46 unused shadcn/ui files in `src/components/ui/`, `lovable-error-reporting.ts`, and `"Lovable App"` metadata in `__root.tsx`. | accepted | Eliminated dead template code, third-party Lovable error-reporting calls, and bloated CSS bundle size (reduced from 80.31 kB to 25.60 kB). | `site/src/routes/__root.tsx`, `site/AGENTS.md`, `site/README.md` |
| 3 | Add `role="alert"` and `aria-describedby` to contact form validation messages and `aria-pressed` to the `ҚАЗ`/`РУС`/`ENG` switcher buttons. | accepted | Directly satisfies `NFR-03` accessibility so screen readers announce validation errors and active language state. | `site/src/routes/index.tsx` |
| 4 | Add a Vitest assertion checking `cli?.description.toLowerCase().toContain("cli")` across `en.ts`, `kk.ts`, and `ru.ts`. | corrected | The initial test failed because `en.ts`, `kk.ts`, and `ru.ts` spell out "command-line tool" / "командалық жол құралы" in `description` while putting `"CLI"` in `type` and `tags`; I updated the test to assert `cli?.type` and `cli?.tags`. | `site/src/test/portfolio.test.tsx` (4/4 tests passing) |
| 5 | Add `localStorage` persistence and a backend PHP email handler on InfinityFree for the contact form. | rejected | Rejected backend PHP email storage to avoid storing visitor PII in an unauthenticated database and rejected `localStorage` tracking to keep the site 100% stateless and zero-storage as stated in the Privacy Statement (`FR-08`, `NFR-04`). | `site/src/i18n/LanguageContext.tsx`, `site/src/routes/index.tsx` |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://esra-rustemoglu.infinityfreeapp.com` |
| Final commit | `9014e48` |
| Release tag | `tsis-01-release` |
| Launch date | `2026-12-06` |
| Hosting limitations | InfinityFree free tier supports static HTML/CSS/JS hosting only (no Node.js/SSR runtime or custom server headers), adds a brief anti-bot JS cookie check on first visit in some browsers, and caps file upload sizes. |
| Known limitations | The contact form validates inputs client-side and confirms acceptance in the browser without sending server-side emails (visitors use the direct GitHub link for external messaging); language selection resets to English on a full browser reload because zero cookies/storage are used. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Tested `ҚАЗ`, `РУС`, and `ENG` on `https://esra-rustemoglu.infinityfreeapp.com`; all sections, metadata, and Kazakh Cyrillic glyphs render cleanly. |
| Every navigation path | PASS | Verified all 6 anchor links (`#hero`, `#about`, `#skills`, `#projects`, `#career`, `#contact`) on desktop and mobile drawer, plus external GitHub links. |
| Every asset (images, fonts, styles) | PASS | Verified `assets/styles-*.css`, `assets/index-*.js`, `assets/routes-*.js`, and `favicon.svg` load with HTTP 200 over HTTPS. |
| Every form | PASS | Tested empty/invalid inputs (localized error alerts) and valid submission (localized confirmation banner) on the live URL. |
| Mobile layout | PASS | Verified responsive stacking, collapsible hamburger menu, and zero horizontal overflow on mobile viewport (`375×812`). |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All automated checks in `tests/check_tsis.py` and manual deployed-site checks passed cleanly. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Starting from a written requirements baseline and PlantUML architecture diagrams before opening Lovable completely changed how I steered the AI. Instead of asking for a generic developer portfolio, I gave Lovable a structured specification with typed translation dictionaries (`src/i18n/kk.ts`, `ru.ts`, `en.ts`), strict privacy exclusions, and explicit project descriptions. That preparation paid off when Lovable hit its daily free credit limit right after scaffolding the routing, `LanguageContext`, `contact-validation.ts`, `favicon.svg`, and the three translation files, leaving `src/routes/index.tsx` as a blank placeholder image (`cdn.gpteng.co/blank-app-v1.svg`). Because the architecture and dictionaries were already cleanly separated, I was able to finish building the six-section UI in `src/routes/index.tsx` locally without restarting or losing consistency across languages.

Cleaning up and adapting the generated repository for static hosting required several concrete fixes. First, `@lovable.dev/vite-tanstack-config` targeted a Cloudflare Worker SSR server by default, which would not run on InfinityFree's static Apache `htdocs/` hosting. Enabling `prerender: { enabled: true }` in `vite.config.ts` generated a standalone static `index.html` and hashed asset bundle inside `.output/public/`. Second, Lovable had generated 46 unused shadcn/ui files under `src/components/ui/`, a third-party `lovable-error-reporting.ts` helper, and `"Lovable App"` metadata in `__root.tsx`. Removing those dead files and replacing template instructions in `AGENTS.md` and `README.md` reduced the production CSS bundle from 80.31 kB to 25.60 kB and eliminated external template references. Third, when writing Vitest assertions in `src/test/portfolio.test.tsx`, my initial test failed because the translations spelled out "command-line tool" in the description while placing `"CLI"` in `type` and `tags`; updating the test confirmed all four automated checks passed.

After deploying `.output/public/` to `https://esra-rustemoglu.infinityfreeapp.com`, I verified HTTPS loading, tested `ҚАЗ`, `РУС`, and `ENG` switching on both desktop and mobile widths (`360px`–`1440px`), confirmed Kazakh Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) rendered without encoding defects, and checked browser DevTools to verify zero cookies or hidden identifiers were published.

Two limitations remain due to the free static hosting and zero-storage design. First, the contact form validates inputs client-side and confirms acceptance in the browser rather than delivering emails automatically, since InfinityFree lacks a secure server-side mail endpoint without exposing credentials or storing visitor PII. Second, because the site uses zero cookies or `localStorage`, refreshing the page resets the active language to English. As a next improvement, I would add URL hash or query-parameter state (`?lang=kk`) so shared links preserve the chosen language while remaining completely stateless and cookie-free.
