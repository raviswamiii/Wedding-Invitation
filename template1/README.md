# Wedding Invitation — Frontend

Frontend for the Wedding Invitation project. Lives in `frontend/` so the root folder stays free for other project parts (for example, a future `backend/`).

## Stack

- Next.js 16 (App Router, `src/` directory)
- React 19
- TypeScript (strict mode)
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
- Motion (`motion/react`) for animation
- Lenis for smooth scrolling
- `next/font/google` for font optimization
- ESLint 9 (flat config, `eslint-config-next`)
- npm

## Requirements

- Node.js 20.9 or newer
- npm

## Scripts

Run these from the `frontend/` folder:

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm install`       | Install dependencies                          |
| `npm run dev`       | Start the dev server on http://localhost:3000 |
| `npm run build`     | Create a production build                     |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | Run ESLint                                    |
| `npm run typecheck` | Generate route types and run `tsc --noEmit`   |

## Folder structure

```
frontend/
├── public/
│   ├── images/          Static images
│   ├── icons/           Static icons
│   └── fonts/           Self-hosted font files
├── src/
│   ├── app/             App Router routes, root layout, global styles
│   ├── components/
│   │   ├── ui/          Small reusable UI primitives
│   │   ├── layout/      Page structure (header, footer, sections)
│   │   └── shared/      Components reused across features
│   ├── data/            Static content and config data
│   ├── hooks/           Custom React hooks
│   ├── lib/             Library setup and integrations
│   ├── types/           Shared TypeScript types
│   └── utils/           Pure helper functions
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

Folders that are still empty hold a `.gitkeep` file so Git tracks them. Delete it once the folder has real files.

## Editing content

All client-specific content lives in [`src/data/wedding.ts`](src/data/wedding.ts): couple names, dates, invitation copy, events, venues, photos, music and credits. Edit this file to update the site. The page sections and social preview read from this data; the site title, description and hashtag are derived from the canonical couple names, date and location so they stay in sync.

- **Dates:** `"YYYY-MM-DDTHH:mm:ss+05:30"` (24-hour time, India offset).
- **Photos:** put files in `public/images/scenes/` and change the `src`, `width` and `height` values under `images`.
- **Music:** put an MP3 in `public/audio/` and change `music.src`. It starts when the guest taps the seal, because browsers block sound before a tap.
- **Credits:** the photos and music are free Creative Commons files that require a credit. The `credits` list in the data file is shown in the footer. Update it whenever you swap a file.
- **Colours:** the `@theme` block in [`src/app/globals.css`](src/app/globals.css).
- **Fonts:** [`src/lib/fonts.ts`](src/lib/fonts.ts).
- **Paper texture:** [`public/images/textures/paper.webp`](public/images/textures/paper.webp), a seamless 480px tile (shadows and highlights only, so any paper colour shows through). It is the original SVG paper filter rendered once to an image on purpose: drawing the SVG filter live made scrolling lag.
- **Watercolour flowers:** `public/images/florals/`. They are referenced by name (`rose`, `jasmine`, `olive`) in the data file.
- **Before sharing:** set `site.url` to the real address so WhatsApp link previews work.

### How the page works

- **Opening** ([`CardOpening.tsx`](src/components/shared/CardOpening.tsx)): sage-green paper doors with embossed leaves and a scalloped "Tap to open" badge. A tap starts the music, the badge splits and the doors open like a book. The cream curtain in the hero ([`HeroCurtain.tsx`](src/components/shared/HeroCurtain.tsx)) is then pulled aside from the centre by its pearl edge, gathers into folds held by pearl tie-backs, and the valance drops in with a small bounce. The curtain stays, framing the hero. Timings are the constants at the top of the file; the textures are pre-rendered images in `public/images/opening/`.
- **Hero** ([`HeroScene.tsx`](src/components/shared/HeroScene.tsx)): names, invitation line and date beside an arched photo window that rises into view.
- **Our Story**: four moments that fade in one after another.
- **Celebrations** ([`Celebrations.tsx`](src/components/shared/Celebrations.tsx)): arched windows with a watercolour wash and a swaying flower. Tap one to open its details and calendar buttons.
- **Venue**: arched palace photo, notes, directions and a map.
- **Thank You**: a photo fading into the paper, with a few drifting petals.
- **Everywhere**: real-feeling paper texture, torn paper edges between sections ([`DeckleEdge.tsx`](src/components/ui/DeckleEdge.tsx)), branches swaying in a breeze ([`Botanical.tsx`](src/components/ui/Botanical.tsx)), smooth scrolling (Lenis) and a music button. Animations respect the reduced-motion setting.

### Asset sources

| File | Source | Licence |
| ---- | ------ | ------- |
| `public/images/scenes/lake-sunset.webp` | [Udaipur, India, Sunset on Lake Pichola](https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Sunset_on_Lake_Pichola.jpg), Vyacheslav Argenberg | CC BY 4.0 |
| `public/images/scenes/palace-dusk.webp` | [City Palace at dusk](https://commons.wikimedia.org/wiki/File:City_Palace_at_dusk_(51728934155).jpg), Kandukuru Nagarjun | CC BY 2.0 |
| `public/audio/romantic-wedding-music.mp3` | [Sitar sample, Raga Yaman](https://pixabay.com/music/wedding-romantic-wedding-background-music-374941), Tito Dutta | CC BY-SA 3.0 |
| `public/images/florals/white-rose.webp` | [Rosa alba foliacea](https://commons.wikimedia.org/wiki/File:Rosa_alba_foliacea,_Les_Roses_III,_1824,_Redout%C3%A9.jpg), Pierre-Joseph Redouté | Public domain |
| `public/images/florals/jasmine.webp` | [Jasmine](https://commons.wikimedia.org/wiki/File:Janet_Dick_-_Jasmine_-_8261.jpg), Janet Dick | Public domain |
| `public/images/florals/olive.webp` | [Olea europaea](https://commons.wikimedia.org/wiki/File:Loddiges_456_Olea_europaea_drawn_by_W_Miller.jpg), W. Miller | Public domain |

The flowers were cut out of their scanned backgrounds and the captions removed.

The images were resized to WebP and the track was converted to MP3, with a fade-in and volume levelling.

## Imports

Use the `@/*` alias for anything under `src/`:

```ts
import { formatLongDate } from "@/utils/date";
```
