# AI Audit

MVP aplikacji do audytu stron polskich agencji marketingowych pod katem widocznosci oferty AI, CTA, copy, SEO i performance.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Convex
- Render web service + Render worker
- OpenAI API
- Puppeteer / Lighthouse
- PDF + email delivery

## Getting Started

Install dependencies and run the development server:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Useful commands

```powershell
npm run lint
npm run typecheck
npm run build
npm run worker
```

## Environment

Copy `.env.example` into `.env.local` for local development.

Convex generated bindings require project initialization:

```powershell
npx convex dev
```

## Deployment

`render.yaml` defines:

- `ai-audit-web` as a Node web service.
- `ai-audit-worker` as a Node background worker.
