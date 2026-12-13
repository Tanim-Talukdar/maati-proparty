
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SOURCE = path.join(
  process.cwd(),
  "public",
  "Maati Buildings"
);

const OUTPUT = path.join(
  process.cwd(),
  "public",
  "Maati Buildings Optimized"
);

const EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".tif",
  ".tiff",
  ".avif"
];

async function optimizeImages() {
  if (!fs.existsSync(SOURCE)) {
    console.error("Source folder not found:", SOURCE);
    return;
  }

  fs.mkdirSync(OUTPUT, { recursive: true });

  let total = 0;
  let success = 0;
  let skipped = 0;

  const folders = fs.readdirSync(SOURCE, {
    withFileTypes: true
  });

  for (const folder of folders) {
    if (!folder.isDirectory()) continue;

    const inputFolder = path.join(SOURCE, folder.name);
    const outputFolder = path.join(OUTPUT, folder.name);

    fs.mkdirSync(outputFolder, { recursive: true });

    const files = fs.readdirSync(inputFolder)
      .filter(file =>
        EXTENSIONS.includes(path.extname(file).toLowerCase())
      )
      .sort();

    let count = 1;

    for (const file of files) {
      total++;

      const inputPath = path.join(inputFolder, file);
      const outputPath = path.join(
        outputFolder,
        `${count}.webp`
      );

      try {
        const originalSize = fs.statSync(inputPath).size;

        await sharp(inputPath)
          .rotate()
          .webp({
            quality: 80,
            effort: 6
          })
          .toFile(outputPath);

        const optimizedSize = fs.statSync(outputPath).size;

        console.log(
          `OK: ${folder.name}/${file} -> ${count}.webp | ` +
          `${(originalSize / 1024).toFixed(1)} KB -> ` +
          `${(optimizedSize / 1024).toFixed(1)} KB`
        );

        success++;
        count++;

      } catch (error) {
        skipped++;
        console.log(`SKIPPED: ${file} | ${error.message}`);
      }
    }
  }

  console.log("\n========== COMPLETE ==========");
  console.log("Total:", total);
  console.log("Optimized:", success);
  console.log("Skipped:", skipped);
  console.log("Output:", OUTPUT);
}

optimizeImages();
