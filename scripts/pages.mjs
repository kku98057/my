import { existsSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";

// Windows can export route segments as nested directories. The Next client
// requests the same segments separated by dots on static hosts.
if (!existsSync("out/index.html")) throw new Error("Run the Pages build first");
for (const file of readdirSync("out", { recursive: true })) {
  if (!file.endsWith(".txt")) continue;
  const parts = file.split(sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  const name = parts.slice(start).join(".");
  renameSync(join("out", file), join("out", ...parts.slice(0, start), name));
}
writeFileSync("out/.nojekyll", "");
