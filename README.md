# Farrukh Rasool, portfolio

Personal site: https://portfolio-psi-eight-m0y2sggj0n.vercel.app

Built with Next.js (App Router), TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

Content lives in `src/lib/content.ts`. Case-study screenshots are listed in
`src/lib/screens.ts` and stored in `public/screens`.

## Contact form

`/api/contact` sends mail through Resend when `RESEND_API_KEY` and `CONTACT_TO`
are set (see `.env.example`). Without them the form opens the visitor's mail app.
