// All site content lives here, so updating the portfolio never means touching layout code.

export const profile = {
  name: "Harikumar T",
  email: "harikumar.st4@gmail.com",
  github: "https://github.com/Harikumar4",
  linkedin: "https://www.linkedin.com/in/hari-kumar4",
  resume: "/resume.pdf",
};

export type TraceLine = { kind: "q" | "tool" | "ok" | "done"; text: string; delay: number };

export const trace: TraceLine[] = [
  { kind: "q", text: "who is harikumar?", delay: 550 },
  { kind: "tool", text: "get_profile()", delay: 650 },
  { kind: "ok", text: "ai engineer · vit chennai, final year", delay: 450 },
  { kind: "tool", text: "list_experience()", delay: 650 },
  { kind: "ok", text: "voxket.ai · samsung r&d · healthpilot ai", delay: 450 },
  { kind: "tool", text: "list_projects()", delay: 650 },
  { kind: "ok", text: "lexicrafter · fusionflow · neural style transfer", delay: 450 },
  { kind: "done", text: "answer ready", delay: 300 },
];

export type Job = {
  company: string;
  short: string;
  role: string;
  dates: string;
  where: string;
  points: string[];
  art: "agent" | "harmonize" | "pipeline"; // which visual sits beside this role
  light: string; // band colour in light mode
  dark: string; // band colour in dark mode
};

export const jobs: Job[] = [
  {
    company: "Voxket.ai",
    art: "agent",
    short: "Voxket",
    role: "AI Engineering Intern",
    dates: "Sep 2026 – Present",
    where: "",
    points: [
      "Building production LLM agent systems as a standalone service on FastAPI, Temporal, MongoDB and Redis Streams, with backend capabilities exposed to agents through an MCP server.",
      "Designing durable, long-running agent workflows with Temporal that survive failures and restarts, and writing agent tools with multiple capabilities, from data lookups to multi-step actions.",
    ],
    light: "#a7b99a",
    dark: "#3f5233",
  },
  {
    company: "Samsung R&D Institute India",
    art: "harmonize",
    short: "Samsung R&D",
    role: "Research Intern",
    dates: "May – Jul 2026",
    where: "Bangalore",
    points: [
      "Research on white-box image harmonization: making a pasted object match the lighting and colour of the scene it is placed in.",
      "Every adjustment the model makes goes through differentiable filters, so its edits stay interpretable.",
    ],
    light: "#8fa8c6",
    dark: "#2a4463",
  },
  {
    company: "Healthpilot AI",
    art: "pipeline",
    short: "Healthpilot",
    role: "Software Engineering Intern",
    dates: "Nov 2025 – Apr 2026, Jul – Aug 2026",
    where: "Chennai",
    points: [
      "Designed and built a multi-channel notification system for Expo push and WhatsApp.",
      "Built an event-driven notification pipeline on Azure Service Bus queues, with background workers for scheduling and delivery.",
      "Ran production database migrations and set up Playwright CI for end-to-end and regression testing.",
    ],
    light: "#d8bf91",
    dark: "#6b5427",
  },
];

export type Area = { key: string; label: string; colour: string; title: string; text: string; items: string[] };

export const areas: Area[] = [
  {
    key: "mcp",
    label: "MCP",
    colour: "var(--gold)",
    title: "MCP",
    text: "Giving LLM agents tools through the Model Context Protocol, so they can act instead of only answering.",
    items: ["Tool design for agents", "MCP servers"],
  },
  {
    key: "agents",
    label: "agents",
    colour: "var(--sage)",
    title: "Agents",
    text: "LLM agents that keep their state across long conversations and multi-step work.",
    items: ["AI Engineering Intern, Voxket.ai", "LexiCrafter: multi-agent book generation", "FusionFlow: multi-modal RAG"],
  },
  {
    key: "ml",
    label: "ML research",
    colour: "var(--rose)",
    title: "ML research",
    text: "Models that do more with fewer parameters.",
    items: ["Research Intern, Samsung R&D Institute India", "Neuroimaging classification, Center of NeuroInformatics", "Research Lead, Data Science Club, VIT"],
  },
  {
    key: "cv",
    label: "computer vision",
    colour: "var(--navy)",
    title: "Computer vision",
    text: "Images in, understanding out.",
    items: ["White-box image harmonization", "Pupil-diameter measurement pipeline", "Neural style transfer and autoencoder inpainting"],
  },
];

export type Project = {
  name: string;
  type: string;
  stack: string;
  blurb: string;
  repo: string;
  scene: [string, string, string]; // background gradient stops
  blob: string;
  mock: "terminal" | "rag" | "style";
};

export const projects: Project[] = [
  {
    name: "LexiCrafter",
    type: "Multi-agent system",
    stack: "LangGraph, Groq, ChromaDB",
    blurb: "A title in, a researched and proofread book out, with a human approving the outline.",
    repo: "https://github.com/Harikumar4/LexiCrafter",
    scene: ["#3f5a33", "#8faa6e", "#d9dfb8"],
    blob: "#c89b4a",
    mock: "terminal",
  },
  {
    name: "FusionFlow",
    type: "Multi-modal RAG",
    stack: "Streamlit, BLIP, ChromaDB",
    blurb: "Ask questions about a PDF's text, tables and images, and get answers with page citations.",
    repo: "https://github.com/Harikumar4/FusionFlow",
    scene: ["#1d3654", "#3f6f9e", "#a9c3dc"],
    blob: "#9cbf82",
    mock: "rag",
  },
  {
    name: "Neural Style Transfer",
    type: "Computer vision",
    stack: "TensorFlow, VGG-19",
    blurb: "A reimplementation of Gatys et al.: the content of one image painted in the style of another.",
    repo: "https://github.com/Harikumar4/neural-style-transfer",
    scene: ["#5a3644", "#a8667c", "#e6c6cf"],
    blob: "#2f5a8c",
    mock: "style",
  },
];

export const recognition = [
  { title: "Top 500", note: "out of 50,000+ applicants, JPMorgan Chase Code for Good 2025" },
  { title: "Runner-up", note: "FOSSIT Hackathon" },
];
