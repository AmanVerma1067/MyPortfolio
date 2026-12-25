# Aman Verma — Developer Portfolio

[Portfolio](https://aman1067.vercel.app/) · [Résumé](https://aman1067.vercel.app/resume.pdf)

A single-page Next.js portfolio covering backend development, data engineering and applied AI. The site uses the App Router, TypeScript, Tailwind CSS, Framer Motion, next-themes and EmailJS.

## Local development

The modernization branch was tested with Node.js 24.22.3 and pnpm 11.25.0. Use pnpm for this branch. The older npm lockfile does not track its tooling changes.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Next downloads Plus Jakarta Sans and JetBrains Mono from Google Fonts during a clean build. Network access is needed for the initial font fetch. The contact form uses the live EmailJS integration. Intercept requests when testing locally to avoid sending mail.

## Checking a change

Stop the development server before building for production.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

See the [review and handoff notes](docs/modernization.md) for browser checks, project sources and outstanding verification.

## Maintaining the portfolio

- Edit project entries, experience and achievements in [data/portfolio.ts](data/portfolio.ts). Each project needs a stable ID. Use an existing category to include it in the matching filter. Archive totals follow the filtered list.
- Keep the five featured projects in presentation order. Ordinary projects belong in the archive. Use `architectureHighlights` for implemented work and `nextSteps` for future plans.
- Keep images under [public/images](public/images) and replace [public/resume.pdf](public/resume.pdf) in place to preserve existing links.
- [app/page.tsx](app/page.tsx) sets the section order and owns the project dialog. Keep [data/navigation.ts](data/navigation.ts) aligned with the page when moving sections.
- [components/projects.tsx](components/projects.tsx) controls the pinned presentation and mobile sticky stack. [components/project-archive.tsx](components/project-archive.tsx) handles the separate scrollable archive. Preserve sticky positioning when changing ancestor overflow.

## License

This project is open for learning and inspiration. All rights reserved © Aman Verma.
