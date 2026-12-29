# Niilo Hanni's portfolio

My portfolio site: games, tools, backend systems and AI integrations.

**Live site: https://n1ppexd.github.io/portfoliosite/**

## Built with

- React and Vite
- Three.js for the clouds, GSAP for animation
- [`@n1ppe/nodeflow`](https://www.npmjs.com/package/@n1ppe/nodeflow), my own graph
  library, for the live flowchart in the showcase
- A prerender step that puts the page's content in the HTML, so it can be read
  without JavaScript

## Development

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # start the development server
npm run lint     # check the code
npm run build    # build the site into dist/
npm run preview  # preview the build
```

## Where things are

- `src/data/`: project, showcase, expertise, skill and experience text
- `src/sections/`: the sections of the page
- `src/components/`: shared components and visual effects
- `prerender.js` and `src/static-page.jsx`: the version readable without JavaScript
- `public/og-image.jpg`: the preview image for shared links

Every push to `main` is deployed to GitHub Pages by GitHub Actions.
