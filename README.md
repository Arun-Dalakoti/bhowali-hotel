# The Kainchi Abode, Bhowali

Home page for The Kainchi Abode guest house in Bhowali, written for guests visiting Kainchi Dham and the Ghorakhal Golu Devta temple.
Guests book by phone or WhatsApp; there is no online booking.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript
- Tailwind CSS v4 (theme in `src/app/globals.css`)
- Self-hosted fonts through `next/font/local`: Plus Jakarta Sans for all text (one variable file) and Mukta for the Hindi temple names, both SIL Open Font License

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint
```

## Where things are

| What | Where |
|---|---|
| All text: details, headings, button labels, menu, photos, video tour, distances, FAQs, search snippet | `src/content/site.ts` |
| Call / WhatsApp links | `src/lib/contact.ts` |
| Colours, fonts, radius, animation tokens | `src/app/globals.css` |
| Page sections, in order | `src/app/page.tsx` and `src/components/` |
| Images | `public/images/` |
| Fonts | `src/app/fonts/` |

## Status

Live at https://bhowali-hotel.vercel.app (`launched: true` in `site.ts`, so search engines may list it).

- Distances are road distances from the guest house's map pin, kept in the `km` object at the top of `site.ts`.
  Change a number there and the hero, temples, FAQs, "Getting here" and the search snippet all follow.
  Ghorakhal (5 km) is approximate.
- Room types and prices are deliberately not listed: guests call to confirm.
- After deploying, add the site in Google Search Console and submit `/sitemap.xml`.

## Adding photos

Use JPG or WebP, landscape, at least 1600 px wide for rooms and 2400 px wide for the hero.
`next/image` resizes and compresses them for each screen size.

### Temple photos and credits

Only use photos you took yourself, photos the owner gives you, or photos with a free licence (for example from
Wikimedia Commons). A photo found on Google, Instagram or a travel site is not free to use.

For a Creative Commons photo, fill in `credit` for that temple in `src/content/site.ts`:

```ts
credit: { text: "Photo: Author name, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:..." },
```

The credit then appears under the photo. For your own photos leave `credit: null`.

## The video tour

The video has its own section below the photos (`src/components/video-tour.tsx`), not inside the photo slider.
Its text and file paths are in `videoTour` in `src/content/site.ts`; the file is `public/videos/walkthrough.mp4`
and its poster frame is `public/images/walkthrough-poster.jpg`.

To swap the video, replace the file (same name) or change `src` and `poster`. The frame is portrait (9:16),
which suits videos filmed on a phone. Keep videos compressed (H.264 MP4, a few MB): most visitors are on mobile
data in the hills. The video downloads only when a guest taps play.

## Design notes

- Colours: pine greens (the hills), brass (the bells at Ghorakhal), a cool mist background.
- The hero's route strip shows the one fact visitors care about: the guest house sits between the two temples.
- On phones a Call / WhatsApp bar slides in at the bottom once the hero buttons scroll out of view.
- Motion: one entrance sequence in the hero, hover and open/close feedback elsewhere. Reduced-motion settings are respected.
