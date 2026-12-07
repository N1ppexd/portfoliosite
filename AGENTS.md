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



# experience

Ilta Games Oy, My own company I made for my solo project Shifter, currently not active due to lack of funding and time.
Pelifarmi, We made 4 games in small teams, I learned to work together. In pelifarmi one of my ideas for a game that was made was getting rid of it.
Froggy daycare also got started from there.

# Portfolio design and interactions

- Keep the page order: Hero, About, Showcase, Expertise & Skills, Projects, Experience, Contact.
  The hero's "View my work" link leads to the showcase. About and Experience remain on
  the page but are not links in the top navigation.
- The showcase highlights larger projects one at a time, starting with Shifter.
  Show one large media item per project, preferring video when appropriate; Froggy
  Daycare uses its Steam capsule image. Keep the pause and navigation controls and
  suspend automatic rotation during interaction. Respect reduced motion, including
  pausing rotation and disabling automatic video playback.
- Keep each showcase theme distinct: Shifter is dark with animated, upright red
  rectangular glitches that also affect its title; nodeFlow (labelled "Recent project")
  is a dark editor canvas with a dot grid and violet accent; Fusion Guards is mechanical;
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