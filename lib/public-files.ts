import "server-only";

import fs from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");

/**
 * Returns the public URL path if the file exists in /public, otherwise null.
 *
 * Runs on the server during prerendering, so links to optional files (resume,
 * portrait, project covers) only render when the file is really there.
 * Synchronous file reads are allowed during prerendering with Cache Components.
 */
export function resolvePublicFile(publicPath: string | null | undefined): string | null {
  if (!publicPath || !publicPath.startsWith("/")) return null;
  const normalized = path.posix.normalize(publicPath);
  if (normalized.includes("..")) return null;

  try {
    return fs.statSync(path.join(publicDir, normalized)).isFile() ? normalized : null;
  } catch {
    return null;
  }
}
