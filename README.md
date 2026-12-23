# Paws for a Cause

Layout proof of concept for an animal adoption website (interface in Brazilian Portuguese).

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

This repository is a visual reference in case the idea is picked up again. It is **not a production application**: there is no backend, all data is fictitious and nothing is persisted.

## Features

- Landing page with hero, impact numbers, supporters and footer
- Animal list with search by name, filters and "load more"
- Animal detail page with an adoption contact modal
- Admin screens for animals, heroes (adopters) and supporters, kept in memory only

The admin area is a mock. Any e-mail with the password `admin123` gets in, and the check runs entirely in the browser.

## Stack

React 18, TypeScript, Vite 5, Tailwind CSS 3, shadcn/ui (Radix), React Router 6, React Hook Form and Zod.

## How it works

A single-page app with client-side routing (`src/App.tsx`). The public pages are `/` and `/animal/:id`; both read the sample list in `src/data/animals.ts`. The admin pages live under `/admin` and keep their own sample data in component state, so changes there do not show on the public site and are lost on reload.

## Structure

```
src/
  components/   page sections, admin forms and shadcn/ui primitives
  data/         sample animals
  pages/        public and admin routes
  hooks/, lib/  helpers
```

## Running locally

Requires Node.js 20 or newer. No environment variables.

```sh
npm ci
npm run dev
```

The app runs on http://localhost:8080.

## Checks

```sh
npm run build
npm run lint
```

There are no automated tests. `npm run lint` currently reports known errors, and `npm audit` reports vulnerabilities because dependency versions are intentionally frozen. Update them before using any of this in production.

## License

[MIT](LICENSE) for the code. Photos are loaded from [Unsplash](https://unsplash.com/license) and placeholders from placehold.co; they are not covered by this license.
