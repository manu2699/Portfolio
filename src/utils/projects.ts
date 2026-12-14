export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
}

export const projects: Project[] = [
  {
    title: "MacHands",
    description:
      "Makes an Android phone and a Mac work together the way an iPhone does: notification sync, shared clipboard, quick file drop and a fast phone file explorer.",
    tech: ["Swift", "Kotlin", "Protobuf", "macOS", "Android"],
    link: "https://github.com/manu2699/macHand",
    github: "https://github.com/manu2699/macHand",
  },
  {
    title: "proto-frames",
    description:
      "Generates clickable mid-fidelity wireframes from inside your AI agent, with feedback flowing back to the agent over MCP.",
    tech: ["React", "Typescript", "MCP", "NPM"],
    link: "https://www.npmjs.com/package/proto-frames",
    github: "https://github.com/manu2699/proto-frame",
  },
  {
    title: "Nutrition Tracker",
    description:
      "Built a custom calorie & nutrient tracking app with fast local storage and offline support.",
    tech: ["React", "WASM-SQLite", "Hono", "NX"],
    link: "https://github.com/manu2699/nutri-track",
    github: "https://github.com/manu2699/nutri-track",
  },
  {
    title: "Control flow",
    description:
      "Developed a handy control flow library for React inspired by Solid.js",
    tech: ["React", "Typescript", "NPM"],
    link: "https://www.npmjs.com/package/control-flow-react",
    github: "https://github.com/manu2699/react-control-flow",
  },
  {
    title: "Bingo",
    description:
      "To play Bingo online with friends along with some chatting options.",
    tech: ["MERN Stack", "Redis", "Socket.io"],
    link: "https://chatndbingo.onrender.com/",
    github: "https://github.com/manu2699/ChatndBingo",
  },
];
