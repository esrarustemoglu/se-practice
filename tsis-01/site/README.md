# Esra Zhibek Portfolio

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

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c11a0cd7-f0cf-4c3f-8214-852f03027e65).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
