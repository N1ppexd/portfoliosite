export const expertiseAreas = [
	{
		number: "01",
		title: "Code Patterns and Structure",
		description:
			"I have a strong understanding of code patterns, architecture, and maintainable structure, especially in game development.",
		details: [
			"While working on Shifter, I built its systems so that new features could be added without unnecessary complexity, keeping the code clean and easy to understand as the game grew.",
			"I care about readability and consistency, so the codebase stays approachable for current and future team members.",
			"I apply programming patterns and software design principles to keep code maintainable and scalable.",
			"This matters most in game development, where many systems interact. Game designers need to adjust and tweak mechanics quickly," +
			" and the code has to support that.",
			"Without that structure, every change gets harder until the game becomes nearly impossible to finish."
		],
		topics: ["Code patterns", "Architecture", "Maintainability"],
	},
	{
		number: "02",
		title: "Agentic coding",
		description:
			"I build real software with AI agents while staying in charge of the design. My clearest example is nodeFlow, a graph and flowchart library with an AI backend that generates diagrams from a prompt.",
		details: [
			"I use AI agents to speed up prototyping and automate repetitive work, while I stay in control of the architecture, the decisions and the final result.",
			"{nodeFlow} is a TypeScript library for interactive node graphs, mind maps and flowcharts, with a framework-agnostic canvas core and thin React components, {published on npm} as @n1ppe/nodeflow." +
			" It includes physics-driven and tree layouts, orthogonal link routing, flowchart validation and a step-by-step runner, plus Mermaid and DOT import and export.",
			"To make agent-assisted work reliable, I kept an {AGENTS.md} in the repository that records the architecture, conventions, commands and known pitfalls, so every session starts with the context it needs." +
			" I also wrote {custom skills} for recurring tasks, making the agent's output consistent and easier to review.",
			"Every change had to pass {automated verification}: type checking, library and demo builds, tests for link routing and diagram formats, and UI checks in headless Chrome with Playwright." +
			" I set clear boundaries for the agent, such as keeping the core free of DOM code and keeping the flowchart and physics code in separate bundles.",
			"I also built {nodeFlowBackend}, a dependency-free Node.js server that takes a user's prompt and generates a {graph, mind map or flowchart} from it using any OpenAI-compatible language model." +
			" The nodeFlow demo sends the prompt and mode to the backend, then parses the model's reply into nodeFlow's text format and draws it.",
			"The backend validates its input, limits request size, restricts which sites may call it and returns clear errors, and it has its own tests. Its system prompt mirrors the format rules in the library, so generated diagrams load reliably.",
		],
		topics: ["AI agents", "Custom skills", "Automated verification", "LLM backend"],
		links: [
			{ url: "https://github.com/N1ppexd/nodeFlow", label: "View nodeFlow on GitHub" },
			{ url: "https://n1ppexd.github.io/nodeFlow/", label: "Try the live demo" },
			{ url: "https://www.npmjs.com/package/@n1ppe/nodeflow", label: "nodeFlow on npm" },
		],
	},
	{
		number: "03",
		title: "Problem Solving and Critical Thinking",
		description:
			"I am skilled at analyzing complex problems and developing effective solutions.",
		details: [
			"I love difficult technical problems and solving them creatively.",
			"In Froggy Daycare, I had to make the frogs behave the way they're supposed to, while keeping it easy to add new behaviours, tasks and personalities later.",
			"This meant thinking through frog states and activities, and designing a system that handles both current and future behaviours cleanly.",
			"For Fusion Guards, I refactored large amounts of backend code full of questionable design choices and technical debt." +
			" I implemented new solutions that improved the backend's performance, made overly complex code maintainable, and replaced unused code with better alternatives.",
			"I also solve practical problems outside games: for Pelifarmi, I built a {Discord bot} that tracked who was in the building, so everyone could be accounted for in case of a fire."
			],
		topics: ["Analytical thinking", "Solution development", "Decision making"],
	},
	{
		number: "04",
		title: "Procedural generation",
		description:
			"I build systems that create varied content from a clear set of rules. The challenge is balancing useful randomness with enough control to make every result feel intentional.",
		details: [
			"For Shifter, I created a three-dimensional world-generation system built around the idea that the player could walk on walls in every direction. This required thinking about the world as connected surfaces rather than a conventional flat level, while keeping traversal, collisions, and generated layouts consistent.",
			"I also experimented with algorithms such as Wave Function Collapse to explore how constrained rules could produce interesting, structured environments while still leaving room for variation.",
			"For Nuclear Fall, I created a terrain generator using Perlin noise and custom curves to shape a hexagon-grid world. I used the flatter parts of the generated terrain to place cities and towns, then connected them with roads using the A* algorithm. The road system changed the weights of tiles based on their altitude, making routes avoid dramatic elevation changes instead of simply choosing the shortest path.",
		],
		topics: ["Rule-based systems", "Iteration", "Balancing"],
	},/*
	{
		number: "05",
		title: "Collaboration and Communication",
		description:
			"I excel at collaborating with team members and communicating complex technical concepts effectively.",
		details: [
			"I prioritize clear and concise communication to ensure that all team members are on the same page.",
			"I actively participate in code reviews, providing constructive feedback and learning from others.",
			"I use collaboration tools and practices to facilitate smooth teamwork, especially in remote or distributed teams.",
			"By fostering a collaborative environment, I help the team achieve better results and maintain a positive working atmosphere."
		],
		topics: ["Team collaboration", "Communication", "Code reviews"],
	},
	{
		number: "06",
		title: "Adaptability and Learning",
		description:
			"I am adept at quickly adapting to new technologies and learning new skills as needed.",
		details: [
			"I embrace change and am open to exploring new tools, frameworks, and methodologies.",
			"I continuously seek opportunities to expand my knowledge and improve my skill set.",
			"I adapt my approach based on project requirements and team dynamics to ensure successful outcomes.",
			"By staying current with industry trends, I can bring innovative solutions to the team and projects."
		],
		topics: ["Adaptability", "Continuous learning", "Innovation"],
	}*/
];
