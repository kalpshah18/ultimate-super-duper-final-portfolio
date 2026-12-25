export type Category = "quant" | "infra" | "cv" | "systems" | "data";
export type ArtName = "dealer" | "flood" | "book" | "gpu" | "mars" | "chip" | "lease" | "pin" | "carbon";

export type Project = {
  slug: string;
  title: string;
  categories: Category[];
  art: ArtName;
  description: string;
  link?: { href: string; label: string };
};

export const categories: { id: Category; label: string }[] = [
  { id: "quant", label: "Quant and trading" },
  { id: "infra", label: "ML infrastructure" },
  { id: "cv", label: "Computer vision" },
  { id: "systems", label: "C++ systems" },
  { id: "data", label: "Data products" },
];

/** Order here is the order on the projects page. The first is its full-width lead. */
export const projects: Project[] = [
  {
    slug: "imc-dealer-bot",
    title: "Autonomous dealer bot",
    categories: ["quant"],
    art: "dealer",
    description:
      "Trading bots for IMC Trading’s live-market challenge at Inter IIT Tech Meet 15.0. They made markets, arbitraged customer flow and hedged their own inventory against rival bots and dealer agents, tuned for latency. Ranked 7th of 23 on overall PnL across nine rounds.",
    link: { href: "https://github.com/InterIIT-IITGN/IMC", label: "Read the code" },
  },
  {
    slug: "trade-matching-engine",
    title: "Trade matching engine",
    categories: ["quant", "systems"],
    art: "book",
    description:
      "A C++26 order matcher with price-time priority, built on std::hive. Over 12.5 million orders a second.",
    link: { href: "https://github.com/kalpshah18/TradeMatchingEngine", label: "Read the code" },
  },
  {
    slug: "floodcam",
    title: "FloodCam",
    categories: ["cv"],
    art: "flood",
    description:
      "Reads flood depth from an ordinary CCTV frame with deep learning and single-view geometry, using the gauge already standing in the water.",
    link: { href: "https://kalpshah18.github.io/FloodCam/", label: "Visit the project site" },
  },
  {
    slug: "shared-gpu-allocation",
    title: "Shared GPU allocation",
    categories: ["infra"],
    art: "gpu",
    description:
      "A cluster scheduling simulator that asks how to split GPUs fairly when every team has a reason to over-ask. With Prof. Manisha Padala.",
    link: { href: "https://github.com/kalpshah18/Shared-GPU-Allocation", label: "Read the code" },
  },
  {
    slug: "mars-landing-sites",
    title: "Mars landing sites",
    categories: ["cv"],
    art: "mars",
    description:
      "A classical vision pipeline that finds safe ground for a rover, with Prof. Shanmuganathan Raman at IIT Gandhinagar.",
    link: {
      href: "https://drive.google.com/file/d/12Waq8WWIeSgllUhhJSCgVeoda9_2_jpi/view",
      label: "See the poster",
    },
  },
  {
    slug: "chip-8-emulator",
    title: "CHIP-8 emulator",
    categories: ["systems"],
    art: "chip",
    description:
      "A C++17 and SDL2 interpreter covering all 34 opcodes, with keypad, audio, 60 Hz timers and quirk flags for COSMAC VIP and SCHIP.",
    link: { href: "https://github.com/kalpshah18/CHIP8-Emulator", label: "Read the code" },
  },
  {
    slug: "chirayu",
    title: "Chirayu",
    categories: ["quant", "infra"],
    art: "lease",
    description:
      "Prices GPU leases and the risk inside them, built on public data and published results. First place, GIFT FutureLab Grand Challenge.",
  },
  {
    slug: "droppoint",
    title: "DropPoint",
    categories: ["data"],
    art: "pin",
    description:
      "Address intelligence for the last 50 metres of a delivery. Corrects a wrong pin and guides the rider to the right tower or gate.",
  },
  {
    slug: "carbon-credits",
    title: "Carbon credits platform",
    categories: ["data"],
    art: "carbon",
    description:
      "Live market analytics on Next.js, WebSocket and PostgreSQL, with change capture through Kafka and Debezium. Team of eight, Inter IIT Tech Meet 14.0.",
    link: { href: "https://github.com/kalpshah18/InterIITTech_", label: "Read the code" },
  },
];

/** Home page: the first is the large card, the other two sit beneath it. */
export const featured = ["imc-dealer-bot", "trade-matching-engine", "floodcam"].map((slug) =>
  projects.find((p) => p.slug === slug)!,
);
