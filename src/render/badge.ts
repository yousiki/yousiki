// Social link badge (196×52), four of which sit side by side under the card.

import type { Badge } from "../config.ts";
import { esc } from "../svg.ts";

export function renderBadge({ label, value }: Badge): string {
  // Total SVG width 196; inner rect width 180 centered with 8px padding
  // on each side. When 4 badges sit adjacent, padding contributes a
  // 16px visual gap between them, so they don't touch.
  // 4 × 196 = 784, which fits GitHub's ~796px README content column.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 196 52" role="img" aria-label="${esc(label)}: ${esc(value)}" width="196" height="52">
  <defs>
    <linearGradient id="bBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#101014"/>
      <stop offset="1" stop-color="#08080A"/>
    </linearGradient>
    <style>
      .serif { font-family: "Instrument Serif", ui-serif, Georgia, serif; }
      .mono  { font-family: "Geist Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace; }
    </style>
  </defs>
  <rect x="8" y="2" width="180" height="48" rx="10" fill="url(#bBg)" stroke="#B7A2FF" stroke-opacity="0.35"/>
  <path d="M22 26 L24 20 L30 18 L24 16 L22 10 L20 16 L14 18 L20 20 Z" fill="#B7A2FF"/>
  <text x="38" y="22" class="mono" fill="#9B9AA5" font-size="10" letter-spacing="1.4">${esc(label)}</text>
  <text x="38" y="40" class="serif" fill="#F3F1ED" font-size="15" font-weight="400" letter-spacing="-0.2">${esc(value)}</text>
</svg>
`;
}
