# Portfolio

> Personal portfolio and CV of Alvin Wardhana Utama, Senior Product Manager and AI Product Builder.

**Status:** 🚧 In progress · **Last updated:** 2026-12-31

## Tech stack

| Area      | Tool                       |
|-----------|----------------------------|
| Framework | Next.js, React, TypeScript |
| Styling   | Tailwind CSS               |
| Icons     | Lucide                     |
| Hosting   | Vercel                     |

## Getting started

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
```

## Changing the content

All text lives in `src/content/`. No page code needs to change.

| File              | What it holds                                         |
|-------------------|-------------------------------------------------------|
| `profile.ts`      | Name, headline, about, links, skills, education       |
| `case-studies.ts` | The three case studies                                |
| `projects.ts`     | Project cards. Add `details` to a finished one to give it a popup |
| `experience.ts`   | Work history                                          |
| `puzzles.ts`      | Names, hints and messages of the footer puzzles       |

After a change to `profile.ts` or `experience.ts`, update the downloadable CV too:

```bash
npm run build
npm run cv      # prints /cv to public/Alvin-Wardhana-Utama-CV.pdf, needs Google Chrome on a Mac
```

## Checks

```bash
npm run lint
npm run build
```

## Notes & decisions

| Date       | Decision                                  | Reason                                              |
|------------|-------------------------------------------|-----------------------------------------------------|
| 2026-12-31 | The CV is printed from the site's content | One source, so the CV and the site can't disagree   |
| 2026-12-31 | No contact form                           | Email and LinkedIn are enough, and no backend needed |

## License

All rights reserved.
