
import froggyDaycareCapsule from '../pictures/froggy-daycare-capsule.jpg'
import nodeFlowDemo from '../pictures/nodeFlow/demo.png'

export const involvements = [
  {
    title: "Shifter",
    theme: 'shifter',
    description:
      "A gravity-shifting third-person roguelike and my solo project under Ilta Games Oy. I built its core systems: procedural world-graph generation, combat and parrying, NPC behaviour, saving, achievements and leaderboards.",
    url: "https://store.steampowered.com/app/1683390/Shifter/",
    media: {
      type: 'video',
      autoPlay: true,
      src: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1683390/extras/e6b82e94ac7b00b60d4582b20978ed85.mp4?t=1787417454',
      poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/256964023/movie.293x165.jpg?t=1700425725',
      alt: 'Shifter gameplay video',
    },
  },
  {
    title: "nodeFlow",
    theme: 'nodeflow',
    status: 'Recent project',
    description:
      "A recent project I have been building: a TypeScript library for interactive node graphs, mind maps and flowcharts, now published on npm as @n1ppe/nodeflow. I made it with agentic coding, and built a Node.js backend that turns a text prompt into a graph, mind map or flowchart using a language model.",
    url: "https://n1ppexd.github.io/nodeFlow/",
    urlLabel: 'Try the live demo',
    repoUrl: "https://github.com/N1ppexd/nodeFlow",
    npmUrl: "https://www.npmjs.com/package/@n1ppe/nodeflow",
    install: "npm install @n1ppe/nodeflow",
    media: {
      type: 'image',
      src: nodeFlowDemo,
      alt: 'nodeFlow demo editing a flowchart with a decision node and labelled Yes and No branches',
    },
  },
  {
    title: "Fusion Guards",
    theme: 'fusion',
    description:
      "A live-service mobile game I worked on as an intern at Seppo Gamesmiths Oy. I updated and refactored its Nakama backend in TypeScript, improving performance and cleaning up technical debt.",
    url: "https://play.google.com/store/apps/details?id=com.janeious.fusionguardslive",
    media: {
      type: 'image',
      src: 'https://play-lh.googleusercontent.com/vEBgv_1FhckOZMnLC4SiuttAgyyGp_ynf_gX-KnjgNLIbp6JYnstWS3IhIBy7uSk6FBbbg5QR-KI0J1rnZ8KvUg=w526-h296',
      alt: 'Fusion Guards gameplay screenshot',
    },
  },
  {
    title: "Froggy Daycare",
    theme: 'froggy',
    description:
      "A frog daycare game made by a team that began at Pelifarmi. I built the frogs' behaviour: a state machine, needs such as hunger and hygiene, and a virtual reality version.",
    url: "https://store.steampowered.com/app/4521720/Froggy_Daycare/",
    media: {
      type: 'image',
      src: froggyDaycareCapsule,
      alt: 'Froggy Daycare Steam capsule',
    },
  },
]