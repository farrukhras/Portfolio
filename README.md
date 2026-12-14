# Farrukh Rasool, portfolio

My personal site, for recruiters and for freelance enquiries.

Live: https://portfolio-psi-eight-m0y2sggj0n.vercel.app

It covers my experience at Motive, Vistoria Systems, Educative and Speakfluent,
three short case studies (with small interactive demos), my stack, side projects
and a contact form.

## Built with

- Next.js (App Router) and TypeScript
- Tailwind CSS v4
- Motion for animation
- Deployed on Vercel, with no database

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Other scripts: `npm run build`, `npm run lint`.

## Where things live

```
src/app            page, layout, metadata, contact API route, social image
src/components     page sections and the case-study visuals
src/lib/content.ts all the text: experience, stack, projects, services
src/lib/screens.ts screenshots shown in the claims platform carousel
public/screens     those screenshots
public/            profile photo and CV PDF
```

To change the content, edit `src/lib/content.ts`. Nothing else needs touching
for text changes.

## Contact form

The form posts to `/api/contact`, which sends mail through Resend. It needs
two environment variables, set in Vercel under Settings, Environment Variables:

```
RESEND_API_KEY=
CONTACT_TO=
```

`CONTACT_FROM` is optional. See `.env.example`. These are read on the server
only and must never be given a `NEXT_PUBLIC_` prefix. If they are missing, the
form falls back to opening the visitor's email app. The route also has a
honeypot field and a simple per-IP rate limit.

## Screenshots

The screenshots in the claims platform case study are anonymised. The client
logo, user, provider names, IDs and amounts were replaced before capture. Keep
it that way when adding new ones.

## Deploying

Pushing to `main` deploys to production on Vercel. Remember to update `url` in
`src/lib/content.ts` if the site address changes, because the sitemap and
social previews use it.
