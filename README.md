This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Repo structure

```
rootcause-website/
├── README.md
├── app/               # Next.js App Router pages & layouts
├── data/              # survey questions (edit `questions.js` here)
├── docs/              # frontend-specific notes & decisions
└── public/            # static assets (images, favicon, etc.)
```

Directories get created as we need them.

## Development workflow

### Branch naming

Create a branch off `main` with a prefix that matches what you're doing:

- **`feat/`** — new feature or capability (`feat/survey-form`)
- **`fix/`** — bug fix (`fix/submit-button-error`)
- **`chore/`** — everything else: tooling, docs, dependency bumps, infra tweaks (`chore/update-readme`)

### Opening a PR

- Target `main`
- One logical change per PR
- Request review from the other person
- Squash and merge once approved

## Status

Currently in **Sprint 1**. See the project board on GitHub for live status.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
