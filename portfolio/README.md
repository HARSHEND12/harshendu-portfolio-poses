# Harshendu Giri — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Motion for React · ready for Vercel.

An original design built around the 3D avatar: a short intro where the avatar arrives and greets,
an avatar that leans toward the cursor and reacts when tapped, glides between sections as you scroll,
big distinct project reveals, page transitions and magnetic buttons.

---

## 1. Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # TypeScript check
npm run todos      # list every [TODO] still left in your content
```

## 2. Add your real details (one file)

Everything a visitor reads lives in **`src/content/site.ts`**. Missing facts are marked `[TODO]` and are
highlighted in yellow on the site so you can't miss them. Replace the whole string, including `[TODO]`.

Run `npm run todos` to see what is left. You need to fill in:

- **Projects** (3 are set up, copy a block for a 4th): title, year, summary, problem, what you did, tech, live link, GitHub link.
  Change each `slug` (it becomes the URL, e.g. `/work/my-app`).
  Add a screenshot by putting a file in `public/projects/` and setting `image: '/projects/my-app.png'`.
  Until then a pattern made from your colours is shown. It never pretends to be a screenshot.
- **Your story**, in your own words (Hinglish is fine): `story.short` (home) and `story.long` (About).
- **Skills**, **experience**, **education**.
- **Contact**: email, GitHub, LinkedIn. Links that are still `[TODO]` show as disabled buttons.
- One line `home.leadExtra` on the home page.

The site's other wording (headings, button labels, what the avatar says when tapped) is in the same file.

## 3. The avatar

Files are in `public/avatar/`:

| File | What it is |
|---|---|
| `wave.webp` / `wave.png` | Your waving pose with the background removed |
| `og-avatar.png` | Smaller copy used in the social preview image |

Only this one pose is used, and it is only moved with transforms (position, scale, tilt). Nothing fakes lip-sync.
Where the avatar stands in each section is set with a `data-avatar="…"` attribute on that section
(`hero`, `left`, `right`, `peek`, `default`), and the positions are defined at the top of
`src/components/AvatarStage.tsx`.

If you get more poses later, they can be added in `AvatarStage.tsx` (for example, swapping the image on tap).

## 4. Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your public address (no trailing slash). Used for canonical links, social previews and the sitemap. |

The AI twin is **not built yet** (you asked to keep it for later). `.env.example` lists reserved names
(`ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, `AI_PROVIDER_API_KEY`) as comments. When you add it, keep those
**server-side only**: never prefix them with `NEXT_PUBLIC_`.

## 5. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project**, import the repository. The Next.js settings are detected automatically.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final address.
4. Press **Deploy**. Add your own domain under **Settings → Domains** if you have one, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

Your current site (`hg-portfolio-1.vercel.app`) is used as the default address. If you deploy this into that
same Vercel project, it replaces what is there.

## 6. How the effects work (and how to turn them down)

- **Intro**: plays once per browser session. Skipped for visitors who prefer reduced motion. Disable it by
  deleting `<Intro />` in `src/components/Providers.tsx`.
- **Reduced motion**: the intro, lean, hop, idle breathing, magnetic buttons, project reveals and page
  curtains are all off. The avatar simply moves to each section's pose without gliding.
- **Small screens**: below 1280px wide, the avatar shrinks into a round corner "peek" after the hero so it
  never covers your text. Tap it and it still reacts.
- **Performance**: avatar and reveals animate transforms (and clip-paths on a single element at a time).
  Fonts are self-hosted, so there are no third-party font requests.

## 7. What's included

Pages: Home, Work, a detail page per project, About, Contact. Plus loading, error and 404 states, `sitemap.xml`,
`robots.txt`, a favicon, social preview images (one per project too) and structured data for search engines.
The contact form needs no server: it opens a ready-to-send email in the visitor's own mail app.

Project layout:

```
src/content/site.ts        <- all your content
src/app/                   <- pages and routes
src/components/            <- AvatarStage, Intro, transitions, header, sections
public/avatar/             <- avatar images
```
