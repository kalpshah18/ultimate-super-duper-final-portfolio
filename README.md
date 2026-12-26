# kalpshah.in

Portfolio site. Next.js 16 (App Router), React 19, TypeScript, CSS Modules. No UI or animation libraries.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Needs Node 20.9 or newer.

## Where things are

| To change | Edit |
| --- | --- |
| Headline, email, social links, CV link | `data/site.ts` |
| Projects, their order, and the three on the home page | `data/projects.ts` |
| Jobs, leadership, results | `data/experience.ts` |
| About text | `app/page.tsx` |
| Colours and shared type | `app/globals.css` |
| Pixel lettering in the hero | `lib/pixel-name.ts` |
| Project illustrations | `components/art/` |
| Photos | `public/images/` |
| CV | replace `public/assets/Kalp_CV.pdf` (`/cv` redirects to it) |
| Transcript | replace `public/assets/Transcript.pdf` and the page images `public/images/transcript-1.png` and `transcript-2.png` (`/transcript`, not in the nav or search) |

`app/opengraph-image.png` is the link preview picture. It is a still, so remake it if the headline or portrait changes.

The contact form has no backend. It opens the visitor's mail app with the message filled in.

## Deploy

Push to GitHub and import the repository in Vercel; no settings are needed. Then point the kalpshah.in domain at that project.

The typeface is Archivo, self-hosted under the SIL Open Font License (`app/fonts/Archivo-LICENSE.txt`).
