// Builds "Gridiron 56.exe" from the game in the folder above.   npm install, then: npm run exe
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), stage = path.join(__dirname, "stage"), out = path.join(__dirname, "out");
const copyGame = (to) => {
  fs.rmSync(to, { recursive: true, force: true }); fs.mkdirSync(to, { recursive: true });
  for (const f of ["index.html", "favicon.png", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "manifest.webmanifest"]) fs.copyFileSync(path.join(root, f), path.join(to, f));
};
(async () => {
  if (process.argv.includes("--copy")) return copyGame(path.join(__dirname, "game"));
  const pkg = require("./package.json");
  fs.rmSync(stage, { recursive: true, force: true }); copyGame(path.join(stage, "game"));
  fs.copyFileSync(path.join(__dirname, "main.js"), path.join(stage, "main.js"));
  fs.writeFileSync(path.join(stage, "package.json"), JSON.stringify({ name: pkg.name, productName: pkg.productName, version: pkg.version, description: pkg.description, author: pkg.author, main: "main.js" }));
  const ico = path.join(__dirname, "icon.ico");
  const { packager } = require("@electron/packager");
  const [dir] = await packager({ dir: stage, out, overwrite: true, platform: "win32", arch: "x64", name: "Gridiron 56", icon: ico, asar: true, prune: false,
    electronVersion: require("electron/package.json").version, win32metadata: { CompanyName: "Logan Traylor", FileDescription: "Gridiron '56", ProductName: "Gridiron '56" } });
  // Chromium ships about 50 languages; the game only needs English
  for (const f of fs.readdirSync(path.join(dir, "locales"))) if (f !== "en-US.pak") fs.unlinkSync(path.join(dir, "locales", f));
  const { build, Platform, Arch } = require("electron-builder");
  const r = await build({ prepackaged: dir, targets: Platform.WINDOWS.createTarget("portable", Arch.x64), publish: "never",
    config: { appId: "com.logantraylor.gridiron56", productName: "Gridiron 56", electronVersion: require("electron/package.json").version, compression: "maximum", directories: { output: path.join(out, "exe") }, win: { signAndEditExecutable: false, icon: ico }, portable: { artifactName: "Gridiron-56.exe" } } });
  console.log("Done:", r.join("\n"));
})().catch((e) => { console.error(e); process.exit(1); });
