// Everything that describes *what* the profile says lives here, so content
// edits never need to touch the SVG layout code.

export const USER = "yousiki";

export const PATHS = {
  profile: "assets/profile.svg",
  badgeDir: "assets/badges",
  /** Intermediate file produced by Platane/snk in CI. Optional locally. */
  snake: "dist/snake.svg",
} as const;

export const TOKSCALE_METRICS = ["tokens", "cost", "rank"] as const;
export type TokscaleMetric = (typeof TOKSCALE_METRICS)[number];

export interface Badge {
  file: string;
  label: string;
  value: string;
}

export const BADGES: readonly Badge[] = [
  { file: "website.svg", label: "WEBSITE", value: "siki.moe" },
  { file: "linkedin.svg", label: "LINKEDIN", value: "yousiki" },
  { file: "scholar.svg", label: "PUBLICATION", value: "google scholar" },
  { file: "twitter.svg", label: "TWITTER", value: "@__yousiki__" },
];

export interface StackCard {
  x: number;
  y: number;
  /** Animation phase offset in seconds, so the pulsing dots don't sync up. */
  delay: number;
  label: string;
  pre: string;
  italic: string;
  post: string;
  caption: string;
  models: string;
}

export const STACK: readonly StackCard[] = [
  {
    x: 40,
    y: 504,
    delay: 0,
    label: "primary agent",
    pre: "",
    italic: "claude",
    post: " code",
    caption: "best model so far",
    models: "fable · opus · sonnet",
  },
  {
    x: 328,
    y: 504,
    delay: -0.93,
    label: "second brain",
    pre: "",
    italic: "codex",
    post: "",
    caption: "best consultant & reviewer",
    models: "gpt-5.6 sol",
  },
  {
    x: 624,
    y: 504,
    delay: -1.87,
    label: "first love",
    pre: "oh-my-",
    italic: "opencode",
    post: "",
    caption: "favorite philosophy, open society",
    models: "glm · kimi · mimo",
  },
];

export interface ToolkitItem {
  name: string;
  sub: string;
}

export const TOOLKIT: readonly ToolkitItem[] = [
  { name: "PyTorch", sub: "deep learning" },
  { name: "JAX", sub: "leading edge" },
  { name: "Triton", sub: "custom kernels" },
  { name: "Nix", sub: "reproducible" },
  { name: "Cloudflare", sub: "serverless infra" },
];
