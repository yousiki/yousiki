const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

/** Escape text for use in SVG text nodes and double-quoted attributes. */
export function esc(value: unknown): string {
  return String(value).replace(/[&<>"]/g, (c) => ENTITIES[c] ?? c);
}
