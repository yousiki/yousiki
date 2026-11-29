const toNumber = (raw: string): number => {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  return cleaned === "" ? Number.NaN : Number(cleaned);
};

/** "1234567" → "1.2M". Returns "—" for anything that is not a number. */
export function abbrev(raw: string): string {
  const n = toNumber(raw);
  if (!Number.isFinite(n)) return "—";
  if (n >= 1e9) return `${(n / 1e9).toFixed(n >= 1e10 ? 0 : 1)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e4 ? 1 : 2)}K`;
  return n.toLocaleString("en-US");
}

/** "$1,234.5" → "$1.23K". Returns "—" for anything that is not a number. */
export function formatCost(raw: string): string {
  const n = toNumber(raw);
  if (!Number.isFinite(n)) return "—";
  if (n >= 1000) return `$${(n / 1000).toFixed(2)}K`;
  return `$${n.toFixed(2)}`;
}

/** "42" → "#42"; already-prefixed values are kept as is. */
export function formatRank(raw: string): string {
  const value = raw.trim();
  return value.startsWith("#") ? value : `#${value}`;
}

/** Wall-clock time in Tokyo, e.g. "2026-11-29 19:30 JST". */
export function formatTokyoTimestamp(date: Date): string {
  const parts: Partial<Record<Intl.DateTimeFormatPartTypes, string>> = {};
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  for (const p of formatter.formatToParts(date)) parts[p.type] = p.value;
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute} JST`;
}
