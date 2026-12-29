import escapeFromPongCapsule from '../pictures/escape-from-pong-capsule.png'
import alienRescueCapsule from '../pictures/alien-rescue-capsule.png'
import foxInTheHorrorHouseCapsule from '../pictures/fox-in-the-horror-house-capsule.png'
import froggyDaycareCapsule from '../pictures/froggy-daycare-capsule.jpg'
import gettingRidOfItCapsule from '../pictures/getting-rid-of-it-capsule.png'
import gatheringCapsule from '../pictures/gathering-capsule.png'
import kabylehamCapsule from '../pictures/kabyleham-capsule.png'
import nuclearFallCapsule from '../pictures/nuclear-fall-capsule.png'
import shifterCapsule from '../pictures/shifter-capsule.jpg'
import swingSkateCapsule from '../pictures/swing-skate-capsule.gif'
import turboDrugsCapsule from '../pictures/turbo-drugs-capsule.png'
import kuoleCapsule from '../pictures/kuole-capsule.png'
import nodeFlowNodes from '../pictures/nodeFlow/nodes.png'
import nodeFlowFlowchart from '../pictures/nodeFlow/flowchart.png'
import nodeFlowJson from '../pictures/nodeFlow/nodesJson.png'

// Shifter gallery
//import shifterGallery1 from '../pictures/Shifter/library_capsule_finalSeptember.png'
import shifterGallery2 from '../pictures/Shifter/ShifterNewsPic.png'
import shifterGallery3 from '../pictures/Shifter/ShifterBlueAreaScreenShot.png'
import shifterGallery4 from '../pictures/Shifter/Näyttökuva 2025-01-30 114658.png'
import shifterGallery5 from '../pictures/Shifter/ShifterExplosion.png'
import shifterGallery6 from '../pictures/Shifter/graphStructure.png'

// Nuclear Fall gallery
import nuclearFallGallery1 from '../pictures/NuclearFall/Näyttökuva 2023-12-14 133448.png'
import nuclearFallGallery2 from '../pictures/NuclearFall/Näyttökuva 2023-12-14 132614.png'
import nuclearFallGallery3 from '../pictures/NuclearFall/Näyttökuva 2023-12-11 161927.png'
import nuclearFallGallery4 from '../pictures/NuclearFall/Näyttökuva 2023-12-11 160846.png'
import nuclearFallGallery5 from '../pictures/NuclearFall/Näyttökuva 2023-12-04 002132.png'
import nuclearFallGallery6 from '../pictures/NuclearFall/Näyttökuva 2023-12-04 001928.png'

// Froggy Daycare gallery
import froggyGallery4 from '../pictures/FroggyDaycare/Näyttökuva 2026-10-11 191810.png'
import froggyGallery2 from '../pictures/FroggyDaycare/Näyttökuva 2026-10-11 191658.png'
import froggyGallery3 from '../pictures/FroggyDaycare/Näyttökuva 2026-10-11 174757.png'
import froggyGallery1 from '../pictures/FroggyDaycare/FroggoDayCareLibraryLogo.png'

export const projectSections = [
  {
    id: 'steam',
    label: 'Steam games',
    title: 'Steam games.',
    description: 'Games available on Steam or currently in development.',
    projects: [
      {
        title: 'Shifter',
        smallDescription: 'A gravity-shifting third-person roguelike.',
        description:
          'A gravity-shifting third-person roguelike where the player can walk on walls in every direction. I built {procedural world-graph generation}, combat and parrying, NPC behaviour, saving, achievements and leaderboards.',
        stack: ['Unity', 'C#', 'Procedural generation', 'Combat systems'],
        status: 'In progress',
        image: shifterCapsule,
        gallery: [ shifterGallery2, shifterGallery3, shifterGallery4, shifterGallery5, shifterGallery6],
        url: 'https://store.steampowered.com/app/1683390/Shifter/',
      },
      {
        title: 'Froggy Daycare',
        smallDescription: 'A daycare management game where players care for frogs.',
        description:
          'A daycare management game where players care for frogs and their needs. I developed frog behaviour, a frog state machine, needs such as hunger and hygiene, and a virtual reality version.',
        stack: ['Unity', 'C#', 'State machines', 'Virtual reality'],
        status: 'Coming soon',
        image: froggyDaycareCapsule,
        gallery: [froggyGallery1, froggyGallery2, froggyGallery3, froggyGallery4],
        url: 'https://store.steampowered.com/app/4521720/Froggy_Daycare/',
      },
    ],
  },
  {
    id: 'itch-io',
    label: 'Itch.io games',
    title: 'Itch.io games.',
    description: 'Small games and game jam projects available to play online.',
    projects: [
      {
        title: 'Getting Rid Of It',
        smallDescription: 'Get rid of a body without getting caught. Based on my game idea.',
        description:
          'Get rid of a body without getting caught. The game started from my idea at Pelifarmi. I created activities such as cleaning and chopping up a body, a suspicion meter, and a {dialogue system with tools for game writers}.',
        stack: ['Unity', 'C#', 'Dialogue tools', 'Game systems'],
        status: 'Play in browser',
        image: gettingRidOfItCapsule,
        url: 'https://n1ppe.itch.io/getting-rid-of-it',
        repoLink: 'https://github.com/N1ppexd/GettingRidOfItCode',
      },
      {
        title: 'Nuclear Fall',
        smallDescription: 'A browser game with procedural terrain generation on a hexagonal grid.',
        description:
          'A browser game with procedural terrain generation on a hexagonal grid. I shaped the terrain with Perlin noise, placed towns on flat ground and connected them with roads using {A* pathfinding} that avoids steep slopes. I also built a dice simulator that handles every combination of results, and tile-triggered events.',
        stack: ['Procedural generation', 'A* pathfinding', 'Hex grids'],
        status: 'Play in browser',
        image: nuclearFallCapsule,
        gallery: [nuclearFallGallery1, nuclearFallGallery2, nuclearFallGallery3, nuclearFallGallery4, nuclearFallGallery5, nuclearFallGallery6],
        url: 'https://n1ppe.itch.io/nuclear-fall',
        repoLink: 'https://github.com/N1ppexd/NuclearWinterCode',
      },
      {
        title: 'Alien Rescue',
        smallDescription: 'Save your alien children from humans or die.',
        description:
          'Save your alien children from humans or die. A team project where I built {gameplay mechanics, NPC behaviour, UI, visual effects and shaders}, and helped my teammates solve technical issues.',
        stack: ['Unity', 'C#', 'NPC behaviour', 'Shaders', 'Visual effects'],
        status: 'Windows executable',
        image: alienRescueCapsule,
        url: 'https://n1ppe.itch.io/alien-rescue',
      },
      {
        title: 'Fox In The Horror House',
        smallDescription: 'A horror game where you play as a fox navigating a haunted house.',
        description: 'A horror game where you play as a fox navigating a haunted house.',
        stack: ['Unity', 'C#', 'Horror mechanics'],
        status: 'Windows executable',
        image: foxInTheHorrorHouseCapsule,
        url: 'https://flanru.itch.io/fox-in-the-horror-house',
      },
      {
        title: 'Gathering',
        smallDescription: 'An atmospheric art scene. I made the environment effects and lighting.',
        description: 'Not a game but a portfolio project from Seppo Gamesmiths: an atmospheric scene created by four artists with help from programmers.'
                      + ' I mainly worked on the environment effects and lighting.',
        stack: ['Unity', 'C#', 'Visual effects'],
        status: 'Windows executable',
        image: gatheringCapsule,
        url: 'https://krapulainen.itch.io/gathering',
      },

      {
        title: 'Swing Skate',
        smallDescription: 'One of my first games: skateboarding with swinging mechanics.',
        description: 'One of my first games: a skateboarding game with swinging mechanics.',
        stack: ['Unity', 'C#', 'Physics'],
        status: 'Windows executable',
        image: swingSkateCapsule,
        url: 'https://n1ppe.itch.io/swing-skate',
      }
    ],
  },
  {
    id: 'other-projects',
    label: 'Other projects',
    title: 'Other projects.',
    description: 'Tools and other projects beyond games.',
    projects: [
      {
        title: 'nodeFlow',
        smallDescription: 'Interactive graphs, mind maps and flowcharts, generated from a prompt with AI.',
        description:
          'A TypeScript package for interactive node graphs, mind maps and flowcharts, with a framework-agnostic canvas core and React components. It supports physics-driven and tree layouts, flowchart auto-layout with routed links, validation, and Mermaid and DOT export. \n' +
          'I {published it on npm} as @n1ppe/nodeflow, with ESM and CommonJS builds, type definitions and a release check that typechecks, tests, builds and validates the package before every publish. \n' +
          'I built it with {agentic coding}, and wrote a separate {Node.js backend that turns a text prompt into a graph, mind map or flowchart} using a language model.',
        stack: ['TypeScript', 'React', 'Canvas', 'npm package', 'Node.js', 'LLM integration', 'Agentic coding'],
        status: 'Published on npm',
        image: nodeFlowNodes,
        gallery: [nodeFlowNodes, nodeFlowFlowchart, nodeFlowJson],
        containImages: true,
        url: 'https://n1ppexd.github.io/nodeFlow/',
        urlLabel: 'Try browser demo',
        repoLink: 'https://github.com/N1ppexd/nodeFlow',
        npmLink: 'https://www.npmjs.com/package/@n1ppe/nodeflow',
      },
      {
        title: 'Study helper app',
        smallDescription: 'A mobile app for tracking courses and deadlines, with AI-powered notes.',
        description: 'A mobile study helper I built for my girlfriend. It lets you add courses, set deadlines and track progress. \n' +
        'An upcoming {AI-powered} feature turns {photos of handwritten notes into Markdown notes}.',
        stack: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'AI features'],
        status: 'Private app',
        image: '', // Add the image import and path here
      },
      {
        title: 'Skydiving app',
        smallDescription: 'A team school project for logging jumps and checking jump weather.',
        description: 'A mobile app for skydivers, made as a team school project. It logs jumps, shows jump history and displays the jump weather.',
        stack: ['React Native', 'TypeScript', 'Expo', 'Firebase'],
        status: 'GitHub repository / school project',
        image: '', // Add the image import and path here
        repoLink: 'https://github.com/Mobiilikehitysprojekti-R15/Mobiilikehitysprojekti',
      },

    ]
  },
  {
    id: "Game jam projects",
    label: "Game jams",
    title: "Game jams.",
    description: "Games developed during game jams.",
    projects: [
      {
        title: 'Turbo Drugs',
        smallDescription: 'A PlayStation 1 game about drug use, developed in 48 hours during the 2025 Retro Game Jam.',
        description: 'A PlayStation 1 game about drug use. Requires a PlayStation 1 console or emulator.',
        stack: ['C++', 'Retro game development'],
        status: 'Retro Game jam',
        image: turboDrugsCapsule,
        url: 'https://n1ppe.itch.io/turbo-drugs',
      },
      {
        title: 'Käbylehäm',
        smallDescription: 'Play as a traditional toy called a "Käpylehmä." Developed in 48 hours during the 2024 Pelifarmi Game Jam.',
        description: 'A game developed during a game jam that I organized in 2024. In this game, you play as a traditional toy called a "Käpylehmä."',
        stack: ['Unity', 'C#', 'Shaders'],
        status: 'Pelifarmi Game jam',
        image: kabylehamCapsule,
        url: 'https://akit4.itch.io/kabyleham',
      },
      {
        title: 'Kuole!',
        smallDescription: 'Die quickly! Developed alone in 48 hours during a game jam in the summer of 2023.',
        description: 'Your objective is to die as quickly as possible. You play as a head running around a planet with a scythe. I made it alone in 48 hours for the GMTK Game Jam.'+
                      ' I built a {planetary gravity system} that pulls the character along the surface normal.' +
                      ' To keep the character upright, I take the cross product of its forward vector and the surface normal to get its right vector,' +
                      ' then rotate it around that axis by the angle between the forward vector and the normal.',
        stack: ['Unity', 'C#', 'Planetary gravity'],
        status: 'GMTK Game jam',
        image: kuoleCapsule,
        url: 'https://n1ppe.itch.io/kuole',
      },
      {
        title: 'Escape From Pong',
        smallDescription: 'Escape from Pong. Solo-developed in 48 hours during the 2020 Curious Game Jam.',
        description:
          'In 1972, you are playing Pong when a glitch pulls you into the game. Escape the Pong world by navigating its platforming challenges. I developed this game alone in 48 hours for the Curious Game Jam 2020.',
        stack: ['Unity', 'C#', 'Platforming'],
        status: 'Curious Game jam',
        image: escapeFromPongCapsule,
        url: 'https://n1ppe.itch.io/escape-from-pong',
      }
    ]
  },
  

  /*
  
  {
    id: 'other',
    label: 'Other',
    title: 'Other projects.',
    description: 'Various personal projects and experiments.',
    projects: [
      {
        title: 'Home Automation',
        smallDescription: 'Automate tasks and control smart devices at home.',
        description: 'I turned an old laptop into a home automation server using ubuntu server, to automate tasks and control smart devices at home.',
        stack: ['Home automation', 'IoT'],
        status: 'Completed',
        image: '', // Add the image import and path here
      }
    ]
  }*/
]
