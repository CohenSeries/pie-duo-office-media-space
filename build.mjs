// Bundle src/main.ts (+ three) into dist/app.js. Static site:
// index.html + styles.css + dist/app.js, no server code, no CDN.
const result = await Bun.build({
  entrypoints: ["./src/main.ts"],
  outdir: "./dist",
  naming: "app.js",
  target: "browser",
  minify: true,
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
console.log("built dist/app.js");
