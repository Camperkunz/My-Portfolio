# Anna Nikiforova — Portfolio

My website: projects, website packages with prices, and a way to get in touch. Designed, written and built by me.

**[annanikiforova.vercel.app](https://annanikiforova.vercel.app)**

[![Home page with a night sky, mountains and a bright star](public/portfolio/cover-2026.webp)](https://annanikiforova.vercel.app)

## Built with

React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and Vitest. Hosted on Vercel, with Resend for email and Cloudflare Turnstile against spam.

## Under the hood

- **Prerendered pages.** Every route is built to static HTML with its own title, description, structured data and link preview, then hydrated by React.
- **Content as data.** Each project is one typed file. The pages, cards and sitemap are generated from it.
- **Live estimate.** The price changes as you fill in the brief, and the server recalculates it before the email is sent.
- **Guarded contact form.** A serverless function repeats every browser check, limits requests and verifies the captcha.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site opens at `http://localhost:8080`. The keys in `.env.local` are only needed for the contact form.

| Command | What it does |
| --- | --- |
| `npm run build` | Type-check, build and prerender every page |
| `npm test` | Run the tests |
| `npm run lint` | Run ESLint |
| `npm run preview` | Serve the production build |

## Where things are

```
api/             contact form function
public/          images, link previews, résumé
src/components/  interface
src/data/        projects, packages, prices and texts
src/lib/         SEO, analytics, form validation
src/pages/       one file per page
tests/           Vitest
```

## Contact

[annanikiforova_dev@proton.me](mailto:annanikiforova_dev@proton.me) · [LinkedIn](https://www.linkedin.com/in/anna-nikiforova-ac/)
