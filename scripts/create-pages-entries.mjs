import { copyFile, mkdir } from "node:fs/promises";
import { routePaths } from "../src/routePaths.js";

// GitHub Pages serves static files on direct visits, before React Router runs.
const appEntry = new URL("../dist/index.html", import.meta.url);

for (const path of Object.values(routePaths)) {
  const directory = new URL(`.${path}/`, appEntry);
  await mkdir(directory, { recursive: true });
  await copyFile(appEntry, new URL("index.html", directory));
}
