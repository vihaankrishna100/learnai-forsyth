# LearnAI

LearnAI is a student-led initiative making practical AI education feel clear, welcoming, and useful for people across Forsyth County, Georgia. The site shares the team, their mission, learning roadmap, community build work, events, ideas, and ways to get involved.

## Local development

Use Node.js 24 and npm. The repository includes both an `engines` declaration and `.nvmrc` so local development and Vercel builds use the same runtime.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are currently required. Public contact and social links live in `lib/data.ts`.

## Validation

Run both checks before deploying:

```bash
npm run typecheck
npm run build
```

To test the production server locally after a build:

```bash
npm run start
```

## Deploying to Vercel

Import this GitHub repository into Vercel and keep the detected Next.js defaults:

- Framework preset: Next.js
- Root directory: repository root
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: Next.js default
- Node.js version: 24.x

The canonical production URL is currently `https://learnai-forsyth.vercel.app`. If a custom domain replaces it, update `SITE_URL` in `lib/site.ts` so canonical metadata, `robots.txt`, and `sitemap.xml` stay consistent.
