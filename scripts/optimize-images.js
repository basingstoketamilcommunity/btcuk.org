const path = require("node:path");
const sharp = require("sharp");

const root = path.join(__dirname, "..");

async function optimizeImages() {
  await Promise.all([
    sharp(path.join(root, "assets/images/tamil-heritage-banner.png"))
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(root, "assets/images/tamil-heritage-banner.webp")),
    sharp(path.join(root, "assets/images/BTC.jpg"))
      .rotate()
      .resize({ width: 512, height: 512, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(root, "assets/images/btc-logo.webp")),
    sharp(path.join(root, "assets/images/gallery/20261107_214616.jpg"))
      .rotate()
      .resize({ width: 1600, height: 1200, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(root, "assets/images/gallery/deepavali-2026.jpg"))
  ]);
}

optimizeImages().catch(error => {
  console.error("Image optimization failed.", error);
  process.exitCode = 1;
});
