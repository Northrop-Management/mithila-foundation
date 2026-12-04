# Aman Mithila Seva Foundation

A bilingual (English and Hindi) website for Aman Mithila Seva Foundation, built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Requirements

- Node.js 20.9 or later
- npm

## Local development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

The contact, volunteer, and partnership enquiry forms use Resend. Copy the example environment file and configure the values:

```powershell
Copy-Item .env.example .env.local
```

Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender address verified with Resend), and `CONTACT_TO_EMAIL` in `.env.local`. Keep credentials server-side; do not use a `NEXT_PUBLIC_` prefix. Restart the development server after changing environment variables.

## Project structure

```text
src/
  app/          Next.js routes, layouts, global styles, and API routes
  components/   Feature and shared UI components
  data/         Programme, gallery, and blog content
  lib/          Shared application utilities and language support
public/         Static files served from the site root
```

## Quality checks

```powershell
npm run lint
npm run build
```
