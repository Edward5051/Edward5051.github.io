// All the words on the site live here. Edit this file to change copy.

export const PROFILE = {
  name: "Emmanuel Danladi",
  role: "Front end engineer in Abuja, Nigeria",
  bubble: ["I used to letter other people's stories.", "Now I build the page they're read on."],
  email: "edante12345678@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/Edward5051" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/emmanuel-danladi-72471b29a/" },
    { label: "X", url: "https://x.com/HiredSpender" },
  ],
} as const;

// The order here is the reading order. The id is also the address: /#/bida
export const PAGES = [
  { id: "cover", title: "Cover" },
  { id: "bida", title: "BIDA" },
  { id: "typesetting", title: "Typesetting" },
  { id: "pc-builds", title: "PC builds" },
  { id: "projects", title: "Side stories" },
  { id: "about", title: "About" },
] as const;

export type PageId = (typeof PAGES)[number]["id"];

export const BIDA = {
  url: "https://onboard.bida.win",
  intro:
    "A Web3 platform for real-world assets: homes, cars and luxury items, with ownership recorded on-chain.",
  part: "I'm the founding front end engineer at Thor Network Inc. I've been building the interface since December 2025.",
  stack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "shadcn/ui",
    "Radix UI",
    "TanStack Query",
    "React Router",
  ],
} as const;

export const TYPESETTING = {
  intro:
    "Before code, I typeset manga and manhwa for Ace Scans and Frenzied Frogs, in Photoshop and Illustrator.",
  lesson: "Lettering taught me to care where the eye goes next. I build interfaces the same way.",
  sample: "Type something. I'll letter it.",
} as const;

export const PC_BUILDS = {
  intro: "I build PCs, work out why they won't boot, and tune them until they run the way they should.",
  lesson: "It's the same habit I bring to front end work: find the slow part, then fix that part.",
} as const;

export const PROJECTS = [
  {
    name: "Rubric",
    art: "rubric",
    year: "2026",
    text: "A job board for paid AI training work, with a tracker for every application. Built with React, TypeScript and Supabase.",
    url: "https://github.com/Edward5051/rolescout",
  },
  {
    name: "Kessler",
    art: "kessler",
    year: "2026",
    text: "A launch site for a made-up co-op shooter. Your scroll flies the camera through a derelict space station. Built with GSAP and Lenis.",
    url: "https://github.com/Edward5051/kessler-launch-site",
  },
  {
    name: "Project Defense",
    art: "defense",
    year: "2024",
    text: "A full app with React and Redux in front, and Supabase handling the data.",
    url: "https://github.com/Edward5051/project-defense",
  },
  {
    name: "Ethers Example",
    art: "ethers",
    year: "2024",
    text: "A small React site for learning how a front end talks to a blockchain with ethers.js.",
    url: "https://github.com/Edward5051/ethers-example",
  },
  {
    name: "Jumia Food Clone",
    art: "jumiaFood",
    year: "2023",
    text: "The Jumia Food landing page rebuilt in React and Tailwind to match the original.",
    url: "https://github.com/Edward5051/jumia-food-Jdlab",
  },
] as const;

export const ABOUT = {
  paragraphs: [
    "I came to front end through the side door: graphic design and typesetting first, then hardware, then code.",
    "I care about the small things. The kerning on a button, the ease on a hover, the moment a page loads and feels alive.",
    "I studied Computer Science at the Federal University of Technology, Minna.",
  ],
  open: "I'm open to full-time and contract work.",
} as const;
