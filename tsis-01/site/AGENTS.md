# Esra Zhibek Portfolio — Agent Instructions

Build and maintain a clean, modern, responsive single-page personal portfolio website in React, TypeScript, and Tailwind CSS for Rustemoglu Esra Zhibek, an Information Systems student at Kazakh-British Technical University (KBTU).

## Architecture & Conventions
1. **Trilingual i18n (`kk`, `ru`, `en`):**
   - Store all UI copy in strongly typed dictionaries: `src/i18n/kk.ts`, `src/i18n/ru.ts`, and `src/i18n/en.ts`, conforming to `Dictionary` in `src/i18n/types.ts` and managed by `LanguageContext`.
   - Keep the sticky top navbar language switcher (`ҚАЗ`, `РУС`, `ENG`) visible on both desktop and mobile, switching languages in place without reloading or losing scroll position while updating `document.documentElement.lang` and `document.title`.
   - Preserve full UTF-8 support for Kazakh Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`).
2. **Single-Page Sections:**
   - Maintain anchor sections `#hero`, `#about`, `#skills`, `#projects`, `#career`, and `#contact`.
   - Keep `Student Portal CLI` explicitly described as a terminal command-line tool (not a website).
3. **Static Deployment & Privacy Constraints:**
   - Target static hosting on InfinityFree (`npm run build` outputs prerendered static files to `.output/public/`).
   - Do NOT add cookies, analytics trackers, third-party CDNs, backend database calls, or personal sensitive data (student ID, phone number, home address, grades, or fabricated awards).
   - Use `lucide-react` icons and custom inline SVG monograms only.
## Scope
Single-page responsive personal portfolio (`#hero`, `#about`, `#skills`, `#projects`, `#career`, `#contact`) in Kazakh (`kk`), Russian (`ru`), and English (`en`), deployed statically to InfinityFree. Excludes authentication, backend databases, cookies, and private identifiers.

## Commands
- `npm install` — install dependencies
- `npm test` — run Vitest i18n and validation suite
- `npm run build` — build static prerendered output into `.output/public/`

## Acceptance Criteria
- Switching `ҚАЗ`, `РУС`, and `ENG` updates all UI copy, metadata, and `<html lang>` in place without reload.
- `Student Portal CLI` is explicitly described as a terminal CLI tool in all three languages.
- Contact form validates Name, Email, and Message client-side with localized errors and zero server storage.
- Layout renders without horizontal overflow from `360px` to `1440px` and contains zero private identifiers.