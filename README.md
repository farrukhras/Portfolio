# Farrukh Rasool, portfolio

My personal site, for recruiters and for freelance enquiries.

Live: https://farrukh-rasool-portfolio.vercel.app

It covers my experience at Motive, Vistoria Systems, Educative and Speakfluent,
three short case studies (with small interactive demos), my stack, side projects
and a contact form.

## Built with

- Next.js (App Router) and TypeScript
- Tailwind CSS v4
- Motion for animation
- Deployed on Vercel, with no database, no server code and no third-party services

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Other scripts: `npm run build`, `npm run lint`.

## Where things live

```
src/app            page, layout, metadata, social image
src/components     page sections and the case-study visuals
src/lib/content.ts all the text: experience, stack, projects, services
src/lib/screens.ts screenshots shown in the claims platform carousel
public/screens     those screenshots
public/            profile photo and CV PDF
```

To change the content, edit `src/lib/content.ts`. Nothing else needs touching
for text changes.

## Contact

There is no contact form on purpose. The contact section is an "Email me" button
(a `mailto:` link) and a "Copy address" button, plus LinkedIn and GitHub. An email
button works for everyone, needs no third-party service or key, and cannot be
filled with spam. The address lives in `src/lib/content.ts`.

## Screenshots

The screenshots in the claims platform case study are anonymised. The client
logo, user, provider names, IDs and amounts were replaced before capture. Keep
it that way when adding new ones.

## Deploying

Pushing to `main` deploys to production on Vercel. Remember to update `url` in
`src/lib/content.ts` if the site address changes, because the sitemap and
social previews use it.
