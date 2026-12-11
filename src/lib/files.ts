import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

/** Public URL of the first file that exists under /public, so there are never broken links. */
export function publicFile(...candidates: string[]): string | null {
  return candidates.find((c) => existsSync(join(process.cwd(), "public", c))) ?? null;
}
