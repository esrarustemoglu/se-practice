# Esra Zhibek — Personal Portfolio (`tsis-01`)

Trilingual (**Kazakh**, **Russian**, **English**) static personal portfolio website for **Rustemoglu Esra Zhibek**, Information Systems student at Kazakh-British Technical University (KBTU).

## Tech Stack
- **Framework:** React 19, TypeScript, TanStack Router / Start (static prerendered build)
- **Styling:** Tailwind CSS v4, `lucide-react` icons, custom geometric SVG monogram
- **Testing:** Vitest & Testing Library
- **Hosting:** Static bundle deployed to InfinityFree (`https://esra-rustemoglu.infinityfreeapp.com`)

## Local Development & Verification

```bash
cd site
npm install
npm test          # Run unit and i18n/validation tests
npm run build     # Generate static prerendered output in .output/public/
python3 -m http.server 4173 --directory .output/public