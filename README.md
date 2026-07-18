# Jared Drake — Software Engineer Portfolio

A responsive portfolio built with standard Next.js, React, TypeScript, and CSS.

## Run locally

Install [Node.js](https://nodejs.org/) 20.9 or newer, then run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy with Vercel

1. Import this GitHub repository into Vercel.
2. Keep the detected framework as **Next.js**.
3. Keep the default build and output settings.
4. Deploy.

## Deploy with Netlify

1. Import this GitHub repository into Netlify.
2. Netlify will detect Next.js automatically.
3. Use `npm run build` as the build command if prompted.
4. Deploy.

No environment variables, database, authentication provider, or external
hosting-specific configuration is required for the current portfolio.

## Main files

- `app/page.tsx` — portfolio content and components
- `app/globals.css` — visual design and responsive styling
- `app/layout.tsx` — metadata, fonts, and root layout
- `public/` — favicon and project artwork
