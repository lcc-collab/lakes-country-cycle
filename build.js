const fs = require("node:fs");
const path = require("node:path");

const sourceFiles = [
  "index.html",
  "assets",
  "instructors",
  "about",
  "founders",
  "contact",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "sitemap.xml",
];
const outputDirectory = path.join(__dirname, "dist");

fs.rmSync(outputDirectory, { force: true, recursive: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const source of sourceFiles) {
  fs.cpSync(
    path.join(__dirname, source),
    path.join(outputDirectory, source),
    { recursive: true },
  );
}
