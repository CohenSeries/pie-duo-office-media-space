// Bundle src/main.ts (+ three) into dist/app.js with split
// chunks for dynamic KTX2/GLB/HDRI loaders (asset pack only).
// Static site, no server code, no CDN.
// v6.7 clean: remove stale dist output first so old hashed
// chunks never accumulate in the deploy zip.
import { rmSync, mkdirSync } from "node:fs";
rmSync("./dist", { recursive: true, force: true });
mkdirSync("./dist", { recursive: true });
const result = await Bun.build({
  entrypoints: ["./src/main.ts"],
  outdir: "./dist",
  naming: { entry: "app.js", chunk: "chunk-[hash].js" },
  splitting: true,
  target: "browser",
  minify: true,
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
console.log("built dist/app.js");
