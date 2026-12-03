# Ellen Lewis Portfolio

**Live site:** [ellenlewis.dev](https://ellenlewis.dev)

<p>
  <img src="ellenlewisportfolio/docs/screenshot.png" alt="Ellen Lewis portfolio home page on desktop" width="73%">
  <img src="ellenlewisportfolio/docs/screenshot-mobile.png" alt="Ellen Lewis portfolio home page on a phone" width="24%">
</p>

My portfolio site. It shows recent client projects, my work history, volunteering and how I work, and has a contact form.

## Tech stack

- **Next.js 15** (App Router), exported as a static site
- **React 19**
- **Tailwind CSS 4**, with the garden palette defined as theme tokens in `globals.css`
- **GSAP** with ScrollTrigger for the hero intro, the growing vine and the stained-glass reveals, plus a canvas for the swaying planters and bead strands
- **Self-hosted fonts:** Switzer from Fontshare, Fraunces and JetBrains Mono
- **Netlify** for hosting and form handling
- **pnpm** for packages

## Getting started

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build the static site:

```bash
pnpm build
```

The output goes to `out/`.

## Project structure

```
app/
  page.js                  Home page: hero, projects, experience, how I work, volunteering
  contact/page.js          Contact form in the night garden
  layout.js                Fonts, metadata and the site shell
  globals.css              Tailwind theme tokens, buttons and the sway/twinkle animations
  icon.svg                 Favicon
  fonts/                   Font files and their licences
  components/
    hero.js                Hero with the intro animation
    curtain.js             Canvas planters, vines and bead strands that react to the pointer
    laptop.js              Laptop that types out garden.js
    glassStage.js          Leaded stained-glass panels behind the projects and volunteering
    gardenVine.js          How I work: a git-branch vine that grows as you scroll
    nightGarden.js         String lights and paper lanterns
    wallDecor.js           Leaf shadows, the wall plant and the trailing vine
    navigation.js          Header with current-section highlighting
    footer.js              Footer
    experienceTimeline.js  Bead-strand timeline with a details note for the selected job
    techList.js            Technology list under each project
    socialLinks.js         LinkedIn and GitHub links
    icons.js               Hand-drawn SVG icons
    seeded.js              Seeded random numbers so decorations match between server and browser
    *Screen.js             Code-drawn project mockups
public/
  images/                  Project screenshots
  __forms.html             Hidden form so Netlify can detect the contact form
  _headers                 Netlify security and cache headers
```

Most content (projects, experience, volunteering and the how-I-work steps) lives in data arrays at the top of `app/page.js`. Edit those arrays to update the site.

## Deployment

The site deploys to Netlify as a static export (`output: "export"` in `next.config.mjs`). The contact form posts to `/__forms.html`, which Netlify Forms picks up at build time.

## Client work

Client projects were built at [ImmediaC](https://immediac.com), which owns that work, and each one links to ImmediaC's case study where one exists. Screenshots use test data or made-up numbers, and the Cougar Helicopters and BIDR images are mockups drawn in code. No real client data appears on the site.

## Fonts

Switzer is used under the [Fontshare Free Font License](ellenlewisportfolio/app/fonts/Fontshare-FFL-LICENSE.txt). Fraunces and JetBrains Mono are used under the SIL Open Font License 1.1 ([Fraunces](ellenlewisportfolio/app/fonts/Fraunces-OFL.txt), [JetBrains Mono](ellenlewisportfolio/app/fonts/JetBrainsMono-OFL.txt)).

## Artwork

All illustrations (planters, beads, lanterns, stained glass, the laptop and icons) are original SVG and canvas drawings made for this site. The LinkedIn and GitHub marks are used only to link to my own profiles.
