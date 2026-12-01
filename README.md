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
- **MUI 7** with Emotion, styled through the `sx` prop and a custom espresso and rose theme
- **Self-hosted fonts:** Cabinet Grotesk and Switzer from Fontshare, and JetBrains Mono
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
  page.js                  Home page: hero, projects, experience, volunteering, how I work
  contact/page.js          Contact form
  layout.js                Fonts, metadata and the site shell
  globals.css              Shared easing, entrance animations and the scroll-in reveal
  icon.svg                 Favicon
  fonts/                   Font files and their licences
  components/
    providers.js           MUI theme
    navigation.js          Header with current-section highlighting, and footer
    experienceTimeline.js  Clickable timeline with the code-editor details panel
    reveal.js              Wipes project screenshots into view on scroll
    techList.js            Technology list under each project
    socialLinks.js         LinkedIn and GitHub links
    *Screen.js             Code-drawn project mockups
public/
  images/                  Profile photo and project screenshots
  __forms.html             Hidden form so Netlify can detect the contact form
  _headers                 Netlify security and cache headers
```

Most content (projects, experience, volunteering and the how-I-work steps) lives in data arrays at the top of `app/page.js`. Edit those arrays to update the site.

## Deployment

The site deploys to Netlify as a static export (`output: "export"` in `next.config.mjs`). The contact form posts to `/__forms.html`, which Netlify Forms picks up at build time.

## Client work

Client projects were built at [ImmediaC](https://immediac.com), which owns that work, and each one links to ImmediaC's case study where one exists. Screenshots use test data or made-up numbers, and the Cougar Helicopters and BIDR images are mockups drawn in code. No real client data appears on the site.

## Fonts

Cabinet Grotesk and Switzer are used under the [Fontshare Free Font License](ellenlewisportfolio/app/fonts/Fontshare-FFL-LICENSE.txt). JetBrains Mono is used under the [SIL Open Font License 1.1](ellenlewisportfolio/app/fonts/JetBrainsMono-OFL.txt).
