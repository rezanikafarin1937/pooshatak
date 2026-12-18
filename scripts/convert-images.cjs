
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const PUBLIC_DIR = path.join(__dirname, "public");

const EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".bmp",
  ".tif",
  ".tiff",
  ".avif",
  ".heic",
  ".heif",
  ".gif",
  ".jfif",
]);

const STATS = {
  converted: 0,
  skipped: 0,
  failed: 0,
};

async function convertImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".webp") {
    STATS.skipped++;
    return;
  }

  const dir = path.dirname(filePath);
  const name = path.basename(filePath, ext);

  let outputPath = path.join(dir, `${name}.webp`);

  // جلوگیری از بازنویسی تصاویر موجود
  try {
    await fs.access(outputPath);

    let index = 1;

    do {
      outputPath = path.join(
        dir,
        `${name}-${index}.webp`
      );

      index++;
    } while (await fileExists(outputPath));

  } catch {
    // مسیر خروجی آزاد است
  }

  try {
    await sharp(filePath, { animated: true })
      .webp({
        quality: 95,
        effort: 6,
        smartSubsample: true,
      })
      .toFile(outputPath);

    // حذف فایل اصلی فقط پس از تبدیل موفق
    await fs.unlink(filePath);

    STATS.converted++;

    console.log(
      "Converted:",
      path.relative(PUBLIC_DIR, filePath)
    );

  } catch (error) {
    await fs.rm(outputPath, { force: true });

    STATS.failed++;

    console.error(
      "Failed:",
      filePath,
      error.message
    );
  }
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function scanDirectory(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await scanDirectory(fullPath);
      continue;
    }

    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();

    if (ext === ".webp") {
      STATS.skipped++;
      continue;
    }

    if (EXTENSIONS.has(ext)) {
      await convertImage(fullPath);
    }
  }
}

async function main() {
  console.log("WebP conversion started...\n");

  try {
    await fs.access(PUBLIC_DIR);

    await scanDirectory(PUBLIC_DIR);

    console.log("\n========== RESULT ==========");
    console.log("Converted:", STATS.converted);
    console.log("Skipped:", STATS.skipped);
    console.log("Failed:", STATS.failed);
    console.log("============================");

  } catch (error) {
    console.error("Script error:", error.message);
    process.exitCode = 1;
  }
}

main();
