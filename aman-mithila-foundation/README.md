# Aman Mithila Seva Foundation

The website for Aman Mithila Seva Foundation. It is built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. The site supports English, Hindi, and Maithili.

This guide is written for people who are new to the project. It explains how to run the site, where to make common changes, and how to check your work.

## What you need

- Node.js 20.9 or newer (the current Next.js version requires a recent Node.js release)
- npm (included with Node.js)
- Git
- An editor such as Visual Studio Code

Check your installed versions in a terminal:

```powershell
node --version
npm --version
```

## Get started

Open a terminal in the project folder (the folder containing `package.json`), then install the project dependencies:

```powershell
npm install
```

Start the local development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server refreshes the page when you save most code changes. Stop it with `Ctrl+C`.

## Environment variables

The contact, volunteer, and partnership enquiry forms send email through Resend. To enable them locally:

1. Copy the example configuration:

   ```powershell
   Copy-Item .env.example .env.local
   ```
2. Add the Resend API key and email addresses to `.env.local`:

   ```text
   RESEND_API_KEY=your_resend_api_key
   CONTACT_FROM_EMAIL=verified-sender@example.org
   CONTACT_TO_EMAIL=team@example.org
   ```
3. Restart the development server.

Use a sender address verified with Resend. Keep real credentials in `.env.local` or your hosting provider's secret settings; never commit them or expose them with a `NEXT_PUBLIC_` prefix. The forms require these settings to send messages.

## Where things live

```text
src/
  app/          Pages/routes, shared layout, global styles, and API routes
  components/   Page sections and reusable interface components
  data/         Blog, gallery, programme, and other page content
  lib/          Shared helpers, navigation, SEO, and language dictionaries
public/
  images/       Website images and image assets
```

Common files:

- `src/app/`: route folders such as `about`, `contact`, `gallery`, `programmes`, and `our-work`.
- `src/app/layout.tsx`: site-wide metadata, fonts, and shared layout.
- `src/app/globals.css`: global styles and design tokens.
- `src/components/layout/Header.tsx` and `Footer.tsx`: the shared site header and footer.
- `src/lib/i18n.tsx`: language options and the English, Hindi, and Maithili text dictionaries.
- `src/data/programmes.ts`, `gallery.ts`, and `blog.ts`: content used by programme, gallery, and blog pages.
- `public/images/`: image files served directly by the website. `public/images/unused/` is for assets that are not currently referenced by the site.

## Common editing tasks

### Change text on a page

Find the page component under `src/components/` or `src/app/`. Shared page content may instead live in `src/data/`. Use the existing patterns in the neighboring code.

### Add or update a translation

The language selector supports English (`en`), Hindi (`hi`), and Maithili (`mai`). English is the source text; the Hindi and Maithili dictionaries in `src/lib/i18n.tsx` map that exact text to its translation. Text shown in all languages should use the existing `t("English source text")` helper and have matching dictionary entries. Keep the source string identical between the component and the dictionaries.

### Replace an image

Put the image in `public/images/` (or an appropriate subfolder), then reference it from code using its site-root path, for example `/images/programmes/education/learning-session.webp`. Use descriptive filenames, keep the correct file extension, and update every existing reference when moving or renaming an asset. Supply meaningful alternative text for informative images; use an empty `alt` only for decorative images.

### Add a page

Create a route in `src/app/<route>/page.tsx`. Check nearby pages for examples of metadata and shared page components. Add a link to the page in `src/lib/navigation.ts` or the appropriate footer navigation when it should be reachable from the site menus.

### Update SEO metadata

Page-specific metadata is defined with the route. Shared SEO helpers are in `src/lib/seo.ts`; the sitemap and robots configuration are in `src/app/`.

## Useful commands

Run the linter:

```powershell
npm run lint
```

Check TypeScript types:

```powershell
npx tsc --noEmit
```

Create a production build:

```powershell
npm run build
```

Run the production build locally:

```powershell
npm run start
```

Run `npm run build` before deploying. Fix errors introduced by your changes; note any warnings that already existed separately.

## Making a change safely

1. Start the development server and find the page or component you need to change.
2. Make one focused change at a time and check it in the browser, including a narrow/mobile viewport for visual changes.
3. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
4. Review `git status` and `git diff` to confirm only intended files changed.
5. Do not commit `.env.local`, API keys, or other credentials.

## Deployment

The site can be deployed to a Next.js-compatible host such as Vercel. Add the three Resend environment variables in the host's project settings if form email delivery is required. Deployments should use the production build and the project's configured domain.
