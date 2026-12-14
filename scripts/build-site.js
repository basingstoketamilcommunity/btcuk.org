const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const output = path.join(root, "dist");
const files = [
  "index.html",
  "events.html",
  "gallery.html",
  "trustees.html",
  "forum.html",
  "CNAME",
  "robots.txt",
  "sitemap.xml",
  "css/style.css",
  "assets",
  "data/content.json",
  "data/testimonials.json"
];

fs.rmSync(output, { recursive: true, force: true });

for (const file of files) {
  const source = path.join(root, file);
  const destination = path.join(output, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Required site file is missing: ${file}`);
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true });
}
