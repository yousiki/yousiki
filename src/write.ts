import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const TIMESTAMP = /updated \d{4}-\d{2}-\d{2} \d{2}:\d{2} JST/g;

/** Drop the "updated …" stamp so a refresh with no new data is a no-op. */
export const withoutTimestamp = (svg: string): string => svg.replace(TIMESTAMP, "updated");

/**
 * Write `content` unless the file already holds the same thing, ignoring the
 * "updated" timestamp. Returns true when the file was written.
 */
export async function writeIfChanged(file: string, content: string): Promise<boolean> {
  const previous = await readFile(file, "utf8").catch(() => null);
  if (previous !== null && withoutTimestamp(previous) === withoutTimestamp(content)) return false;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
  return true;
}
