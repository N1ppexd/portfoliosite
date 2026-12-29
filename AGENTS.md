This is a portfolio site for me


# about me & my skills

I have made games since I was 13 in Unity. I started studuing information techology in 
Oulu university of applied sciences in 2024.

I have expertice in C#, Unity, Blender, Game design, Game ui design, 
Experience in working along talented indie game teams.

Grat problem solver.

Experience in Typescript, and updating and refactoring a nakama backend for a live service game
called Fusion Guards, while working as an intern at Seppo Gamesmiths Oy in 2026.

Experience in mobile app development using react native.
I made a study helper app for my girlfriend, with upcoming note taking features taking advantage of AI.

# activity in my industry and interest in techology

I have been very active in the games industry, going to events and networking. Like going to Umeä game conference in 2026. 
I am also however passionate in technology in general, 
and I am interested in trying something else in another industry. I want to do something practical as an engineer also.

# sections


I want my projects to be in sections.

One section will be called Steam games

# Steam games

Shifter:
https://store.steampowered.com/app/1683390/Shifter/

-What have I done for Shifter?
    -Procedural generation
    -Save system
    -achievement system
    -npc behaviour
    -combat system
    -parry system
    -Leaderboard
    -World graph generation
    -many other things

Froggy Daycare:
https://store.steampowered.com/app/4521720/Froggy_Daycare/
    -Frog behaviour system
    -Virtual reality version
    -Frog state machine system
    -Frog needs (hunger, hygiene, etc)


# Itch io games

https://n1ppe.itch.io/getting-rid-of-it
    -Activities (cleaning, chopping up a body)
    -Dialogue system & tools for game writers
    -Suspicion meter.

https://n1ppe.itch.io/nuclear-fall
    -I made a procedural terrain generational system using a hexagonal grid
    -For the terrain I then created roads connecting towns using A* Algorithm.
    -I created a dice simulator that could be played for every die result combination.
    -I created events that were triggered by walking into a tile.

https://n1ppe.itch.io/alien-rescue

# Other projects

nodeFlow, a recent project I have been building:
https://github.com/N1ppexd/nodeFlow (live demo: https://n1ppexd.github.io/nodeFlow/)
    -TypeScript library for interactive node graphs, mind maps and flowcharts:
     framework-agnostic canvas core, thin React components
    -Published on npm as @n1ppe/nodeflow (https://www.npmjs.com/package/@n1ppe/nodeflow),
     first released 2026-12-09: ESM and CommonJS builds with type definitions; prepublish
     runs typecheck, tests, build and a package check
    -Built with agentic coding: an AGENTS.md with architecture and gotchas, custom skills,
     and verification by typecheck, builds, tests and headless-Chrome UI checks
    -nodeFlowBackend: a dependency-free Node.js server that turns a user's prompt into a
     graph, mind map or flowchart with any OpenAI-compatible model. The repo is private,
     so describe it on the site without linking it.

Study helper app (React Native, Expo): courses, deadlines, progress; upcoming AI feature
turns photos of handwritten notes into Markdown notes. Private, no link.

Skydiving app: team school project for logging jumps and checking jump weather.

# experience

Ilta Games Oy, My own company since 2021, made for my solo project Shifter. Still up: I use it for side projects and have started developing Shifter again.
Pelifarmi, We made 4 games in small teams, I learned to work together. In pelifarmi one of my ideas for a game that was made was getting rid of it.
Froggy daycare also got started from there.
My role at Pelifarmi was Game Programmer, in 2023. After leaving Pelifarmi, I helped organize
the 2024 and 2025 Pelifarmi game jams.

# Writing site content

- Build every claim from this file, the existing site, or my repositories. Ask me for
  missing facts (dates, official names, numbers) and leave a gap until I answer.
  Still unconfirmed: the Umeå conference's official name.
- Write for recruiters: what I built, with which tools, and the outcome. Use professional
  project titles ("Study helper app") and keep personal context in the description.
- Showcase, project, expertise, skill and experience text lives in `src/data/`; Hero,
  About and Contact text lives in their section components.

# Portfolio design and interactions

- Keep the page order: Hero, Showcase, Expertise & Skills, Projects, Experience, Contact.
  The hero's "View my work" link leads to the showcase. The About section is commented out
  in `src/App.jsx` for now. Experience stays on the page but is not a link in the top navigation.
- The showcase highlights larger projects one at a time, starting with Shifter.
  Show one large media item per project, preferring video when appropriate; Froggy
  Daycare uses its Steam capsule image. Keep the pause and navigation controls and
  suspend automatic rotation during interaction. Respect reduced motion, including
  pausing rotation and disabling automatic video playback.
- Keep each showcase theme distinct: Shifter is dark with animated, upright red
  rectangular glitches that also affect its title; nodeFlow (labelled "Recent project")
  is a dark editor canvas with a dot grid, violet accent and small node clusters
  linked along its border; Fusion Guards is mechanical;
  Froggy Daycare is soft and pastel. Avoid horizontal or diagonal glitch lines,
  excess red, and surrounding gradients on the Fusion and Froggy cards. The hero
  also has a glitch effect. Decorative effects must not obstruct controls or add
  duplicate accessible text.
- Expertise & Skills and Projects use the shared `src/components/Tabs.jsx` component.
  Use the same directional slide transition for those panels and the showcase.
  Support swiping on their content without interfering with vertical scrolling,
  taps, or video controls. Preserve keyboard navigation and the `#skills` deep link.
- Keep mobile content compact: show expertise titles with details available in
  dialogs, without visible numbering; use small skill cards. Project covers without
  images use a solid color without a repeated title or gradient.
- In the light theme, use asphalt gray for Contact and the footer; the page
  background gradually darkens toward the bottom. Keep the hero's Contact link
  legible against the background.
- Preserve pinch zoom and prevent horizontal page overflow on mobile. The cloud
  canvas must use viewport layout dimensions rather than its high-resolution
  drawing buffer; keep full-bleed backgrounds within the viewport. The skydiver
  is hidden on narrow screens.
- The hero name's glitch is elegant: red and blue copies behind the name softly drift
  apart and settle every few seconds while the name itself stays crisp.
- Keep text on the nodeFlow card on a solid background: its dot grid fades in only
  behind the chart and is off on narrow screens.
- The nodeFlow card's media is a live, read-only flowchart drawn with the published
  `@n1ppe/nodeflow` package (`src/components/NodeFlowDemo.jsx`, lazy-loaded). It must
  not trap page scrolling: the wheel zooms only with Ctrl. On touch screens a finger
  that lands on a node drags it; any other touch on the chart scrolls the page,
  pinch-zooms or swipes the showcase instead. Holding a node pauses the rotation.

# Motion

- Gate every animation behind `prefers-reduced-motion: no-preference`; with reduced
  motion the page is static and fully visible.
- Scroll reveals use `[data-reveal]` with `src/components/useReveal.js`. Put it only on
  elements whose className React never changes (a re-render drops `is-revealed`) and
  never on an ancestor of a fixed-position dialog (the reveal transform would trap it).
- Card cascades use `animation-fill-mode: backwards` so hover transforms keep working.
- The theme switch spreads the new theme in a circle from the toggle via the View
  Transitions API, falling back to an instant switch.

# Verifying changes

Run `npm run lint` and `npm run build`, then check UI changes in headless Chrome with
Playwright (`/usr/bin/google-chrome`, `--no-sandbox`) at desktop and 390px widths,
including horizontal overflow and reduced motion. Playwright is installed in user
site-packages, so run its scripts with plain `python3`, not `python3 -I`.